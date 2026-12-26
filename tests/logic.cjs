// node tests/logic.cjs。使用工程内的实际业务逻辑，不依赖 DOM。
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const report=read('report.js');

// 每组测试只执行相关页面的代码段，独立注入示例值和渲染替身。
function section(title){
  const start=report.indexOf('// #region '+title);
  const end=report.indexOf('// #endregion',start);
  assert(start>=0&&end>start,title);
  return report.slice(start,end);
}
const numbers=section('数字格式与滚动');
function scene(ctx,title){
  vm.runInContext(numbers+'\n'+section(title),ctx);
}

{
  const images=vm.runInNewContext(report.slice(0,report.indexOf('export function'))+'\nreportImages');
  assert.equal(new Set(images.map(([key])=>key)).size,images.length);
  const files=new Set(images.map(([,file])=>file));
  assert.equal(files.size,images.length);
  for(const [,file,bytes] of images){
    assert.equal(fs.statSync(path.join(dir,'assets',file)).size,bytes,file+' 文件大小已变更，请同步 reportImages');
  }
  for(const folder of fs.readdirSync(path.join(dir,'assets'))){
    if(folder.startsWith('.')||['cover','loading','fonts'].includes(folder))continue;
    for(const file of fs.readdirSync(path.join(dir,'assets',folder))){
      if(!file.startsWith('.'))assert(files.has(folder+'/'+file),file);
    }
  }
  console.log('通过内页图片引用、文件大小及重复项检查');
}

// 数字格式
{
  const digits={};
  vm.runInNewContext(numbers,digits);
  const cases = [
    [0,'0'],['0.00','0'],[20,'20'],['20.00','20'],['20.10','20.1'],[20.23,'20.23'],
    [20.234,'20.23'],['20.235','20.24'],[20.095,'20.1'],[1.005,'1.01'],[0.004,'0'],
    [0.005,'0.01'],['999.999','1000'],['1,234,567.80','1234567.8'],[2017421.52,'2017421.52']
  ];
  for (const [input,expected] of cases) {
    assert.equal(digits.formatBillAmount(input),expected);
    const counter = digits.billAmountCounter(null,input);
    assert.equal(counter.value,expected);
    const frames = digits.counterFrames(counter);
    assert.equal(frames.at(-1),expected);
    assert(frames.every(v => (v.split('.')[1]?.length || 0) === counter.precision));
    assert(frames.every((v,i) => !i || Number(v) >= Number(frames[i-1])));
  }
  assert.equal(digits.billCounter(null,1323).value,'1323');
  assert.equal(digits.billCounter(null,10,1).value,'10.0');
  console.log('金额、电量格式和计数动画检查通过');
}

// P4 月度充电
{
  const totalData={kwh:2486,cost:1864.2};
  const large={kwh:2017421.52,cost:1462211.96};
  const ctx=vm.createContext({totalData,annualPreviewData:long=>long?large:totalData});
  scene(ctx,'P4 月度充电');
  vm.runInContext('createMonthly=(rows,joinMonth)=>({rows,joinMonth})',ctx);
  const [monthlyPeak,monthlySeason]=vm.runInContext('[monthlyPeak,monthlySeason]',ctx);
  // 电量与花费峰值不在同一个月时，按花费选择，排除注册前月份，并列取较晚月份。
  const mixed=[{month:1,cost:500},{month:3,kwh:600,cost:99},{month:8,kwh:300,cost:'120.30'}];
  assert.equal(monthlyPeak(mixed,3).month,8);
  assert.equal(monthlyPeak([...mixed,{month:11,cost:120.3}],3).month,11);
  // 375 宽时文案区约 176px，正文 17px，最多容纳 10 个全角字。
  for(const {note} of vm.runInContext('monthlySeasons',ctx)){
    assert(typeof note==='string'&&note.length>0&&[...note].length<=10&&!/[\r\n。]/.test(note));
  }
  const create=s=>ctx.makeMonthlyPreview(new URLSearchParams(s));
  for(const key of ['','0','-1','3.5','13','abc'])assert.equal(create('joinMonth='+key).joinMonth,0);
  const sum=(rows,key)=>rows.reduce((s,r)=>s+Math.round(r[key]*100),0);
  const warm=create('season=summer&joinMonth=12');
  assert.equal(warm.selected,3);
  warm.register(3);
  assert.equal(warm.selected,1);
  for(let month=0;month<=12;month++){
    const preview=create('joinMonth='+month);
    assert.equal(preview.joinMonth,month);
    assert(preview.available[preview.selected]);
    assert.equal(preview.scenes.length,4);
    for(const [i,season] of ['spring','summer','autumn','winter'].entries()){
      const options=create('joinMonth='+month+'&season='+season);
      if(!preview.available[i]){assert.notEqual(options.selected,i);continue;}
      assert.equal(options.selected,i);
      for(const long of [true,false]){
        const {rows,joinMonth}=options.create(i,long);
        assert.equal(joinMonth,month);
        assert.equal(rows.length,12);
        for(const key of ['cost','kwh'])assert.equal(sum(rows,key),Math.round((long?large:totalData)[key]*100));
        for(const [j,r] of rows.entries()){
          assert.equal(r.month,j+1);
          if(r.month<month)assert(r.cost===null&&r.kwh===null);
          else if(month>0&&r.month===10)assert(r.cost===0&&r.kwh===0);
          else assert(r.cost>0&&r.kwh>0);
        }
        const peak=monthlyPeak(rows,month);
        assert.equal(peak.cost,Math.max(...rows.map(r=>r.cost)));
        assert.equal(monthlySeason(peak.month).id,season);
        assert(peak.month>=month);
      }
    }
  }
  console.log('通过月度注册满一年、1～12 月注册、0 元、峰值季节及长数字检查');
}

// P5 习惯节奏
{
  const ctx=vm.createContext({
    annualPreviewData:long=>long?{count:1524,kwh:2017421.52}:{count:126,kwh:2486},
    monthlyPreview:{joinMonth:0}
  });
  scene(ctx,'P5 习惯节奏');
  vm.runInContext('createRhythm=data=>data',ctx);
  const period=h=>vm.runInContext('rhythmTheme('+h+').id',ctx);
  for(let i=0;i<24;i++)assert.equal(period(i),i<6||i>=21?'night':i<9?'dawn':i<16?'day':'dusk');
  assert.equal(ctx.rhythmRange(23,6),'23:00–06:00');
  const p=ctx.makeRhythmPreview(new URLSearchParams(''));
  assert.equal(p.selected,2);
  assert.equal(p.scenes[3],'21:00–06:00');
  const data=p.create(p.selected);
  assert.equal(data.percent,42);
  assert.equal(data.kwh,2486/126);
  assert.equal(data.every,3);
  assert.equal(data.times,1);
  assert.equal(p.create(3).from,23);
  assert.equal(p.scenes.length,4);
  assert.equal(p.stationCount,3);
  for(const [arg,count] of [['one',1],['two',2],['long',3],['1',1],['2',2],['3',3],['-1',3],['',3]]){
    const preview=ctx.makeRhythmPreview(new URLSearchParams('period=night&stations='+arg));
    assert.equal(preview.stationCount,count);
    assert.equal(preview.selected,3);
    for(let i=0;i<preview.scenes.length;i++){
      const normal=preview.create(i,false),large=preview.create(i,true);
      assert.equal(large.times,4);
      assert.equal(large.every,1);
      assert.equal(large.kwh,2017421.52/1524);
      assert.equal(normal.from,large.from);
      assert.deepEqual(normal.stations,data.stations.slice(0,count));
      assert.equal(large.stations.length,count);
      assert(large.stations.every(name=>[...name].length>=25&&!/[\r\n]/.test(name)));
      assert.deepEqual(preview.create(i,false),normal);
    }
  }
  ctx.monthlyPreview.joinMonth=12;
  assert.equal(p.create(2,false).times,4);
  assert.equal(p.create(2,true).times,49);
  ctx.monthlyPreview.joinMonth=1;
  assert.equal(p.create(2,false).every,3);
  console.log('通过时段边界、跨日时间、均次电量、频率、电站数量及超长适配检查');
}

// P6 特来电高光
{
  const ctx=vm.createContext({});
  scene(ctx,'P6 特来电高光');
  vm.runInContext('createHighlight=data=>data',ctx);
  const preview=search=>ctx.makeHighlightPreview(new URLSearchParams(search));
  for(const [query,expected] of [
    ['',32],['record=none',0],['contribution=0.00',0],
    ['contribution=0.004',0],['contribution=20.10',20.1],
    ['contribution=20.235',20.24],['contribution=2017421.52',2017421.52],
    ['contribution=abc',32],['contribution=32&record=none',0]
  ]) {
    const sample=preview(query);
    const data=sample.create(sample.selected);
    assert.equal(data.date,'2026-11-19');
    assert.equal(data.recordYi,1);
    assert.equal(data.personalKwh,expected);
    assert.equal(sample.selected,expected>0?0:1);
    assert(sample.create(0).personalKwh>0);
    assert.equal(sample.create(1).personalKwh,0);
    assert.equal(sample.create(1,true).personalKwh,0);
    assert.equal(sample.create(0,true).personalKwh,1234567.89);
    assert.equal(sample.create(sample.selected,false).personalKwh,expected);
  }
  console.log('通过纪录日有无充电、场景切换、零值、长数字和小数精度检查');
}

// P8 会员权益
{
  const ctx=vm.createContext({});
  scene(ctx,'P8 会员权益');
  vm.runInContext('createMember=({estimate,price})=>[formatBillAmount(estimate),formatBillAmount(price)]',ctx);
  for (const [raw,expected] of [['','78'],['20.00','20'],['20.1','20.1'],['20.235','20.24'],
      ['12345678.234','12345678.23'],['-1','78'],['bad','78'],['0.004','78']]) {
    const preview=ctx.makeMemberPreview(new URLSearchParams('estimate='+raw));
    assert.deepEqual([...preview.create()],[expected,'9.6']);
  }
  console.log('通过 P8-A 预估金额、开通价和预览参数检查');
  vm.runInContext('createMemberEarned=data=>data',ctx);
  const saved=ctx.makeMemberPreview(new URLSearchParams('scene=saved'));
  assert.equal(saved.selected,0);
  assert.deepEqual([...saved.scenes],['节省较多','未开通会员']);
  assert.deepEqual({...saved.create()},{saved:186.8,rank:82,stations:6,count:68,topStation:'青岛乐客城充电站'});
  for(const query of ['','page=member','scene=long','scene=saved&estimate=89']){
    const preview=ctx.makeMemberPreview(new URLSearchParams(query));
    assert.equal(preview.selected,0);
    assert.equal(preview.create().saved,186.8);
  }
  const join=ctx.makeMemberPreview(new URLSearchParams('page=member&scene=join'));
  assert.equal(join.selected,1);
  assert.deepEqual([...join.create()],['78','9.6']);
  assert.deepEqual([...saved.create(1,true)],['123456.78','9.6']);
  const large=saved.create(0,true);
  assert(large.saved>saved.create().saved&&large.count>saved.create().count);
  assert(large.topStation.length>22&&!/[\r\n]/.test(large.topStation));
  assert.equal(saved.create(0,false).topStation,'青岛乐客城充电站');
  assert.equal(saved.create(0,false).saved,186.8);
  for(const [days,plusFen,diamondFen,expected] of [
    [0,0,300,null],[10,299,0,null],[10,200,100,null],[10,300,1,3.01],
    [31,2010,0,20.1],[31,0,2000,20],[365,14367,12430,267.97],[30,0,0,null],
    [10,500.5,0,null],[-1,500,500,null],[1,0,210000123,2100001.23]
  ]) {
    const data=ctx.memberSavings({days,plusFen,diamondFen});
    assert.equal(data?.saved??null,expected);
  }
  const topStation='青岛城阳北岸壹中心中联运动公园充电站';
  assert.equal(ctx.memberSavings({days:1,diamondFen:100,topStation}).topStation,topStation);
  assert.equal(ctx.memberSavings({days:1,diamondFen:100}).saved,1);
  assert.equal(ctx.memberSavings({days:1,plusFen:200}).saved,2);
  console.log('通过会员节省门槛、PLUS 与黑钻合计、单一会员及调试场景检查');
}

// P9 分享环境。小程序优先于设备系统，显式参数用于调试及宿主接入。
{
  const detect=(ua,override)=>{
    const ctx={window:{navigator:{userAgent:ua}}};
    vm.runInNewContext(section('P9 分享海报'),ctx);
    return ctx.detectSharePlatform(override);
  };
  for(const system of ['OpenHarmony','HarmonyOS','Phone; OHOS 5.0']){
    assert.equal(detect(system),'harmony');
    assert.equal(detect(system+' MicroMessenger miniProgram'),'wechat');
    assert.equal(detect(system+' AlipayClient MiniProgram'),'alipay');
    assert.equal(detect(system,'app'),'app');
  }
  assert.equal(detect('Android 14'),'app');
  assert.equal(detect('iPhone'),'app');
  assert.equal(detect('Android','harmony'),'harmony');
}

// P9 充电人格
{
  const totalData={cost:1864.2,kwh:2486,count:126,saved:328.6};
  const longData={cost:1462211.96,kwh:2017421.52,count:1524,saved:257742.11};
  const ctx=vm.createContext({annualPreviewData:long=>long?longData:totalData,
    clamp:(n,a,b)=>Math.min(b,Math.max(a,n))});
  scene(ctx,'P9 充电人格');
  const [types,themes,badges]=vm.runInContext('[personalityTypes,personalityThemes,personalityBadges]',ctx);
  vm.runInContext('createPersonality=(index,ids,data)=>({index,ids,data})',ctx);
  const preview=params=>ctx.makePersonalityPreview(new URLSearchParams(params));
  assert.equal(themes.length,4);
  assert.equal(types.length,16);
  assert.equal(new Set(types.map(t=>t.name)).size,16);
  assert.equal(badges.length,8);
  for(const [i,t] of types.entries()){
    assert.equal(t.lines.length,2);
    assert(t.lines.every(line=>line.length<=19&&!line.endsWith('。')));
    assert.equal(preview('type='+(i+1)).selected,i);
    const initial=preview('type='+(i+1));
    assert.equal(initial.badgeCount,4);
    assert.equal(new Set(initial.medals).size,4);
    assert.deepEqual([...initial.medals].slice(0,t.badges.length),[...t.badges].slice(0,4));
    assert(t.badges.every(id=>id>=1&&id<=8));
    assert.equal(new Set(t.badges).size,t.badges.length);
    for(const n of [0,1,2]){
      const base=ctx.p9Geometry(n,i);
      assert.deepEqual([base.strap,base.heading,base.title],[-28,65,95]);
      assert.equal(base.end,[541,651,691][n]);
      assert(Math.abs(base.awardWidth-92.16)<1e-6 && Math.abs(base.awardHeight-23.04)<1e-6);
      assert.equal(base.heroSize,n===2?215:235);
      assert(base.heading+24<=base.title && base.copy>base.heroTop+base.heroSize-14);
      assert.equal(base.stats-base.copy,88);
      if(n)assert(base.badgeY>=base.stats+75);
      // 相同宽度下，短屏保留标准卡片几何，超出部分由滚动区承接。
      for(const [width,height] of [[320,568],[375,667],[375,812],[440,956],[480,720]]){
        const vars={},style={setProperty:(key,value)=>vars[key]=value};
        const state={index:i,rows:n,page:{style},layout:{style},dialog:{resize(){}}};
        ctx.W=width;ctx.H=height;
        ctx.sizePersonality(state);
        assert.deepEqual(state.geometry,base);
        assert.equal(vars['--p9-scale'],width/375);
        assert.equal(parseFloat(vars['--sheet-height']),(base.end+44)*(width/375));
      }
    }
    assert(!read('assets/personality/title'+(i+1)+'.svg').includes('<text'));
    assert(fs.statSync(path.join(dir,'assets/personality/hero'+(i+1)+'.webp')).size>0);
  }
  for(const [i,badge] of badges.entries()){
    assert.equal(badge.rule.length,2);
    assert(fs.statSync(path.join(dir,'assets/personality/medal'+(i+1)+'.webp')).size>0);
  }
  for(const name of ['brand','kicker0','kicker1','kicker2','kicker3']){
    assert(!/<text|<foreignObject|@font-face/.test(read('assets/personality/'+name+'.svg')));
  }
  assert.deepEqual([...preview('').medals],[1,2,3,4]);
  assert.deepEqual([...preview('badges=').medals],[]);
  assert.deepEqual([...preview('type=99&badges=0,8,3,5,3,12').medals],[3,5,8]);
  assert.equal(preview('type=99').selected,15);
  assert.equal(preview('type=-4').selected,0);
  const p=preview('type=4&digits=long&badges=1,3,5');
  p.selected=15;
  assert.deepEqual([...p.medals],[1,3,5]);
  for(const k of Object.keys(totalData)){
    const v=ctx.formatBillAmount(p.create(p.selected,true).data[k]);
    assert(v.length>=8&&!v.includes(','));
  }
  assert.equal(p.create().data,totalData);
  assert.equal(preview('badgeCount=-1').medals.length,0);
  assert.equal(preview('badgeCount=10').medals.length,8);
  assert.equal(preview('type=1&badgeCount=0&digits=long').medals.length,0);
  assert.deepEqual([...preview('type=4&badgeCount=5').medals],[1,2,3,4,5]);
  const combinations=preview('type=2');
  for(let count=0;count<=8;count++){
    combinations.badgeCount=count;
    const ids=[...combinations.medals];
    assert.equal(new Set(ids).size,count);
    for(let i=0;i<types.length;i++){
      combinations.selected=i;
      for(const long of [false,true]){
        const result=combinations.create(i,long);
        assert.equal(result.index,i);
        assert.deepEqual([...result.ids],ids);
        assert.equal(result.data.count,long?12345678:totalData.count);
        assert.equal(result.data.cost,long?longData.cost:totalData.cost);
        assert.equal(longData.count,1524);
      }
    }
  }
  console.log('通过 P9 四组人格、分层素材、勋章、短屏排版及超长适配检查');
}
