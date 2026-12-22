// 在项目根目录运行 node tests/digits.cjs，无需安装依赖。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const digits = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../src/shared/digits.js'),'utf8'),digits);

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
