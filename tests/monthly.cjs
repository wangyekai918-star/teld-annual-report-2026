// node tests/monthly.cjs — 注册时间、季节及长数字的组合检查，不依赖浏览器。
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const totalData={kwh:2486,cost:1864.2};
const large={kwh:2017421.52,cost:1462211.96};
const ctx=vm.createContext({totalData,annualPreviewData:long=>long?large:totalData});
for(const file of ['shared/digits','monthly/page']){
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../src/'+file+'.js'),'utf8'),ctx);
}
vm.runInContext('createMonthly=(rows,joinMonth)=>({rows,joinMonth})',ctx);
const [monthlyMax,monthlySeason]=vm.runInContext('[monthlyMax,monthlySeason]',ctx);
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
      const peak=monthlyMax(rows,'kwh');
      assert.equal(monthlySeason(peak.month).id,season);
      assert(peak.month>=month);
    }
  }
}
console.log('通过月度注册满一年、1～12 月注册、0 元、峰值季节及长数字检查');
