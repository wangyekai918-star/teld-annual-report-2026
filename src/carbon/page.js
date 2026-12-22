function createCarbon(i,kWh=carbonBands[i].sampleKWh,view) {
  // 调试时固定所选的插画和标题，长数字只替换折算用电量。
  const {title,image}=carbonBands[i];
  const model = {...carbonScene(kWh),level:i,title,image};
  if(view)return updateCarbonNumbers(view,model);
  // 模板内容属于独立的惰性文档，先导入当前文档再加载图片。
  const page = document.importNode($('#carbon').content.firstElementChild,true);
  const el = selector => page.querySelector(selector);
  el('.scene span').textContent = model.title;
  const next = {
    kind:'carbon', page, num:el('.value'), carbon:el('.metric b'),
    c:el('.air-layer'), grassLayer:el('.grass-layer'),
    stage:el('.stage'), world:el('.world'), tufts:el('.tufts')
  };
  next.world.src=assets[model.image];
  next.tufts.src=assets.grass;
  return updateCarbonNumbers(next,model);
}
function updateCarbonNumbers(s,model) {
  Object.assign(s,model);
  s.counters=[billCounter(s.num,model.trees,1),billCounter(s.carbon,model.kg)];
  return s;
}
