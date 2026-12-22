// 与是否有订单无关。接入真实数据时，2027 年新注册用户直接跳过这一页。
function companionData({met,days}) {
  const [year,month,day]=met.split('-').map(Number);
  if(year>=2027)return null;
  return {year,month,day,days:Number(formatBillNumber(days))};
}
function createJourney(data,view) {
  if(view)return updateJourneyDays(view,data.days);
  const page=document.importNode($('#journey').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  el('h1').textContent=`${data.year}年${data.month}月${data.day}日`;
  for (const img of page.querySelectorAll('img[data-src]')) {
    img.src=assets[img.dataset.src];
    img.draggable=false;
  }
  const s={...data,kind:'journey',page,stage:el('.stage'),world:el('.world'),image:'suitcase',
    tufts:el('.tufts'),grassLayer:el('.grass-layer'),num:el('.value')};
  s.river=createRiver(el('.river'));
  return updateJourneyDays(s,data.days);
}
function updateJourneyDays(s,days) {
  s.days=days;
  s.page.querySelector('.number').setAttribute('aria-label',formatBillNumber(days)+' 天');
  s.counters=[billCounter(s.num,days)];
  return s;
}
function drawJourney(s,t) {
  if (s.river && s.world.naturalWidth) drawRiver(s.river,t-s.start);
  if (!reduce && s.world.naturalWidth && s.tufts.naturalWidth) drawMeadow(s,t);
}
