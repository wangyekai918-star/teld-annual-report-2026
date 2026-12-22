const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const ctx=vm.createContext({
  annualPreviewData:long=>long?{count:1524,kwh:2017421.52}:{count:126,kwh:2486},
  monthlyPreview:{joinMonth:0}
});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/rhythm/page.js'),'utf8'),ctx);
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
