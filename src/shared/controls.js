// 场景与数量逐页保留，超长适配跨页共用。兼容原有数字和站名预览链接。
const query = new URLSearchParams(location.search);
let longPreview = query.get('digits')==='long' || query.get('scene')==='long' || query.get('stations')==='long';
// 示例数据由授权后的数据请求提供，其余场景示例也随内页代码延迟加载。
const journeyData=companionData(billLoader.data.companion);
const totalData=billLoader.data.annual;
const longTotalData=billLoader.data.longAnnual;
const totalSamples=[
  {label:'全年有充电订单',data:totalData},
  {label:'全年无充电订单',empty:true,data:stationData}
];
// 保留之前的单项电量预览链接，并让常规场景始终可以还原。
const kWhOverride=query.get('kwh');
if (/^\d{1,10}(?:\.\d{1,10})?$/.test(kWhOverride)) {
  totalSamples.push({label:'指定电量',custom:true,data:{...totalData,kwh:formatBillAmount(kWhOverride)}});
}
const customSample=totalSamples.findIndex(item=>item.custom);
function annualPreviewData(long,index=totalPreview.selected) {
  return long ? longTotalData : totalSamples[index].data;
}
const totalPreview={
  create(i,long,view) {
    const sample=totalSamples[i];
    if(sample.empty)return createStation(long?{usersWan:123456,terminalsWan:12345,cities:1234}:sample.data,view);
    return createTotal(annualPreviewData(long,i),view);
  },
  scenes:totalSamples.map(sample=>sample.label),
  // 旧的构图对比链接也直接打开已选定的无订单页。
  selected:['empty','planet'].includes(query.get('scene')) ? totalSamples.findIndex(s=>s.empty) :
    Math.max(0,customSample)
};
const carbonPreview = {
  create:(i,long,view)=>createCarbon(i,long?longTotalData.kwh:carbonBands[i].sampleKWh,view),
  scenes: carbonBands.map(band => band.label),
  selected: clamp(parseInt(query.get('level'),10) || 2,1,carbonBands.length)-1
};
const monthlyPreview=makeMonthlyPreview(query);
const rhythmPreview=makeRhythmPreview(query);
const highlightPreview=makeHighlightPreview(query);
const memberPreview=makeMemberPreview(query);
const personalityPreview=makePersonalityPreview(query);
const coverPreview={create:createCover};
const pages = [
  coverPreview,
  ...(journeyData ? [{create:(_,long,view)=>createJourney(long?{...journeyData,days:123456}:journeyData,view)}] : []),
  totalPreview,
  monthlyPreview,
  rhythmPreview,
  highlightPreview,
  carbonPreview,
  memberPreview,
  personalityPreview
];
// 首次进入需要用户主动开启。已打开报告后，重播仍从第一张数据页开始。
const firstReport=pages.indexOf(coverPreview)+1;
const requestedPage=query.get('page');
let active=requestedPage==='journey' ? firstReport :
  requestedPage==='personality' ? pages.indexOf(personalityPreview) :
  requestedPage==='member' ? pages.indexOf(memberPreview) :
  requestedPage==='total' ? pages.indexOf(totalPreview) :
  requestedPage==='highlight' ? pages.indexOf(highlightPreview) :
  requestedPage==='rhythm' ? pages.indexOf(rhythmPreview) :
  requestedPage==='monthly' ? pages.indexOf(monthlyPreview) :
  query.has('level')||requestedPage==='carbon' ? pages.indexOf(carbonPreview) : firstReport;
// 无订单用户直接访问后续页时也停留在年度无订单场景。
if (totalSamples[totalPreview.selected].empty && active>pages.indexOf(totalPreview)) active=pages.indexOf(totalPreview);
const pageInfo={
  cover:['封面','#69b5fb'],
  personality:['充电人格','#5cd59d'],
  member:['黑钻会员','#111434'],
  highlight:['特来电高光','#101438'],
  rhythm:['习惯节奏','#ffe0d5'],
  monthly:['月度充电','#ffabb9'],
  station:['这一站，为你留盏灯','#1e128e'],
  journey:['陪伴起点','#daf7f2'],total:['年度总量','#d6f3f3'],carbon:['节能减排','#cef4d8']
};
const debugPanel=$('.scene-debug'), toggle=$('.debug-toggle'), options=$('#scene-options');

function closeScenes({restoreFocus=true,replacingPage=false}={}) {
  if (options.hidden) return;
  options.hidden=true;
  debugPanel.classList.remove('open');
  if (!replacingPage) state?.onOptionsClosed?.();
  toggle.setAttribute('aria-expanded','false');
  if (restoreFocus) toggle.focus({preventScroll:true});
}
// 数量调节只更新对应区域，保留当前菜单和页面动画。
function debugStepper(name,count,min,max,onChange) {
  const row=document.createElement('div');
  row.className='debug-count-row';
  row.textContent=name+'数量';
  const group=document.createElement('div');
  group.className='debug-stepper';
  group.setAttribute('role','group');
  group.setAttribute('aria-label',name+'数量');
  const value=document.createElement('output');
  value.setAttribute('aria-label','展示'+name+'数');
  function button(delta){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=delta<0?'−':'+';
    b.setAttribute('aria-label',(delta<0?'减少':'增加')+name);
    b.onclick=()=>{
      const next=clamp(count+delta,min,max);
      if(next===count)return;
      count=next;
      sync();
      onChange(count);
    };
    return b;
  }
  const minus=button(-1),plus=button(1);
  function sync(){
    value.value=String(count);
    minus.disabled=count<=min;
    plus.disabled=count>=max;
  }
  sync();
  group.append(minus,value,plus);
  row.append(group);
  return row;
}
function openScenes() {
  if(pending)return;
  const current=pages[active];
  pointer=null;
  options.replaceChildren();
  // 选择场景立即收起并播放入场。分组导航、计数器和开关不触发切场。
  const select=()=>show(active);
  current.renderOptions?.(options,select);
  if(!current.renderOptions) current.scenes?.forEach((label,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.setAttribute('aria-pressed',String(current.selected===i));
    button.onclick=()=>{
      current.selected=i;
      select();
    };
    options.append(button);
  });
  if(current.countControl)options.append(current.countControl());
  // 数值、站名共用一个开关。选项和背景保留在原位。
  const longSwitch=document.createElement('button');
  longSwitch.type='button';
  longSwitch.className='debug-long';
  longSwitch.setAttribute('role','switch');
  longSwitch.setAttribute('aria-checked',String(longPreview));
  longSwitch.textContent='超长适配';
  const track=document.createElement('i');
  track.setAttribute('aria-hidden','true');
  longSwitch.append(track);
  longSwitch.onclick=()=>{
    longPreview=!longPreview;
    longSwitch.setAttribute('aria-checked',String(longPreview));
    // 复用当前视图，只更新示例数据与排版。背景、滚动位置和菜单均不重建。
    state.stopCounters?.();
    current.create(current.selected,longPreview,state);
    for(const {element,value} of state.counters||[])setDigits(element,value);
    state.counters=null;
    size();
  };
  options.append(longSwitch);
  toggle.setAttribute('aria-expanded','true');
  debugPanel.classList.add('open');
  options.hidden=false;
  (options.querySelector('[aria-pressed=true]') || longSwitch).focus({preventScroll:true});
}
toggle.onclick=()=>options.hidden?openScenes():closeScenes();
debugPanel.addEventListener('click',e=>{
  // 点气泡外空白处也重播当前页，保留本次预览选择。
  if (e.target===debugPanel && !options.hidden) show(active);
});
debugPanel.addEventListener('focusout',e=>{
  if(e.relatedTarget && !debugPanel.contains(e.relatedTarget)) closeScenes({restoreFocus:false});
});

// 新图准备期间保留当前页。快速连续滑动只提交最后一次选择，避免过期页面回闪。
let pending=null;
async function show(index,direction=0) {
  closeScenes({replacingPage:true});
  const item=pages[index];
  const next=item.create(item.selected,longPreview);
  const request={index,kind:next.kind};
  pending=request;
  await preparePageImages(next.page);
  if(pending!==request)return;
  pending=null;
  const old=state?.page;
  active=index;
  debugPanel.hidden=next.kind==='cover';
  const journey=next.kind==='journey';
  root.dataset.page=next.kind;
  $('.next').hidden=next.kind==='cover'||next.kind==='station'||next.kind==='personality';
  const [name,color]=pageInfo[next.kind];
  document.title=(next.title||name)+' · 2026 年度充电报告';
  $('meta[name=theme-color]').content=next.themeColor||color;
  if(next.page.dataset.season) root.dataset.season=next.page.dataset.season;
  else delete root.dataset.season;
  if(next.kind==='rhythm')root.dataset.period=next.page.dataset.period;
  else delete root.dataset.period;
  state=next;
  state.start=clock;
  mount.append(next.page);
  size();
  if(journey) journeyMotion(next.stage,reduce);
  startCounters(next);
  enterPage(next.page,old,direction);
  startLoop();
}
function change(direction) {
  const current=pending||state;
  if (!current || current.kind==='cover' || document.querySelector('.p9-dialog[open]') ||
      (direction>0 && (current.kind==='personality'||current.kind==='station'))) return;
  show((pending?.index??active)+direction,direction);
}

$('.next').onclick = () => change(1);
root.addEventListener('pointerdown',e=>{
  if (!state || state.kind==='cover' || document.querySelector('.p9-dialog[open]') || !options.hidden || e.target.closest('button, a, .scene-debug') || !e.isPrimary) return;
  // 长卡片交给浏览器原生滚动，触屏返回手势由卡片判断起点。
  if(state.kind==='personality'&&(e.pointerType==='touch'||state.scroller.scrollTop>0))return;
  pointer = {x:e.clientX,y:e.clientY};
  root.setPointerCapture?.(e.pointerId);
});
root.addEventListener('pointercancel',()=>pointer=null);
root.addEventListener('pointerup',e=>{
  if (!pointer || !e.isPrimary) return;
  const x = e.clientX-pointer.x, y = e.clientY-pointer.y;
  pointer = null;
  if (abs(y)>34 && abs(y)>abs(x)) change(y<0?1:-1);
});
document.addEventListener('keydown',e=>{
  if (!state||state.kind==='cover'||document.querySelector('.p9-dialog[open]')) return;
  if (!options.hidden) {
    if (e.key==='Escape') closeScenes();
    if (pages[active].renderOptions) return;
    if (e.key==='ArrowUp' || e.key==='ArrowDown') {
      e.preventDefault();
      const items=Array.from(options.querySelectorAll('button:enabled'));
      const offset=e.key==='ArrowUp'?-1:1;
      items[(items.indexOf(document.activeElement)+offset+items.length)%items.length].focus();
    }
    return;
  }
  if(state?.kind==='personality'&&state.scroller.contains(e.target)&&
     state.scroller.scrollHeight>state.scroller.clientHeight)return;
  if (e.key==='ArrowUp') change(1);
  if (e.key==='ArrowDown') change(-1);
});

