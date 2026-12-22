const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({});
for(const file of ['shared/digits','highlight/page']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/'+file+'.js'),'utf8'),ctx);
}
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
