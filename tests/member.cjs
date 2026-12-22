const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ctx=vm.createContext({});
for(const file of ['shared/digits','member/page']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/'+file+'.js'),'utf8'),ctx);
}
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
