// node tests/personality.cjs 只需要 Node.js。校验素材、预览选择、统计格式与不同高度的排版。
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
const totalData={cost:1864.2,kwh:2486,count:126,saved:328.6};
const longData={cost:1462211.96,kwh:2017421.52,count:1524,saved:257742.11};
const ctx=vm.createContext({annualPreviewData:long=>long?longData:totalData,
  clamp:(n,a,b)=>Math.min(b,Math.max(a,n))});
for(const name of ['shared/digits','personality/data','personality/page']){
  vm.runInContext(read('src/'+name+'.js'),ctx);
}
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
