// 每档上限不含临界值。调试选项展示分档条件，账单正文展示标题。
const carbonBands = [
  {below:10,       label:'不足10棵树', title:'一抹新绿', image:'sprout', sampleKWh:200},
  {below:50,       label:'10～50棵',   title:'小小树林', image:'grove',  sampleKWh:600},
  {below:Infinity, label:'50棵树以上', title:'茂密森林', image:'forest', sampleKWh:3600}
];
function carbonLevel(trees) {
  return carbonBands.findIndex(band => trees < band.below);
}
function carbonScene(kWh) {
  const trees = kWh * .043;
  const level = carbonLevel(trees);
  const {title,image} = carbonBands[level];
  return {level,kWh,trees,kg:Math.round(kWh * .785),title,image};
}
