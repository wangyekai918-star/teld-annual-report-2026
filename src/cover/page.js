// 授权只属于本次打开的预览。重新加载时始终由用户重新选择。
let coverAccepted=false;

// 初次打开只挂载封面。内页的脚本、数据和素材由用户确认后触发。
function startCover(){
  state=createCover();
  mount.append(state.page);
  size();
  if(!reduce)enterCover(state);
}

function createCover() {
  const page=document.importNode($('#cover').content.firstElementChild,true);
  const q=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img[data-src]')){
    img.decoding='sync';
    img.src=assets[img.dataset.src];
    img.draggable=false;
  }
  const start=q('.cover-start'),checkbox=q('.cover-consent input');
  const dialog=q('.cover-dialog'),sheet=q('.cover-sheet'),scrim=q('.cover-scrim');
  const s={kind:'cover',page,reveal:[],heading:q('.cover-heading')};
  let closing=false;
  function select(value){
    checkbox.checked=value;
    start.setAttribute('aria-haspopup',value?'false':'dialog');
  }
  select(coverAccepted);
  checkbox.onchange=()=>select(checkbox.checked);

  function slide(opening){
    if(reduce||!sheet.animate)return;
    const duration=opening?360:240;
    const timing={duration,fill:opening?'backwards':'both',easing:opening?'cubic-bezier(.18,.8,.25,1)':'cubic-bezier(.35,0,.65,1)'};
    // 关闭时从当前位置继续，快速点遮罩或同意也不会跳到展开的末帧。
    const motion=sheet.animate([{transform:opening?'translate3d(0,100%,0)':getComputedStyle(sheet).transform},
      {transform:opening?'translate3d(0,0,0)':'translate3d(0,100%,0)'}],timing);
    scrim.animate([{opacity:opening?0:getComputedStyle(scrim).opacity},{opacity:opening?1:0}],timing);
    return motion;
  }
  function openDialog(){
    if(dialog.open||closing)return;
    page.classList.add('authorizing');
    s.current?.pause();
    dialog.showModal();
    slide(true);
  }
  function dismiss(accept=false){
    if(!dialog.open||closing)return;
    closing=true;
    const finish=()=>{
      dialog.close();
      for(const el of [sheet,scrim])for(const a of el.getAnimations())a.cancel();
      closing=false;
      page.classList.remove('authorizing');
      s.current?.play();
      if(accept){select(true);begin();}
      else start.focus({preventScroll:true});
    };
    const motion=slide(false);
    if(motion)motion.onfinish=finish;
    else finish();
  }
  function begin(){
    if(state!==s||!checkbox.checked||page.inert)return;
    // 宿主可同步取消事件并接管授权。取消时不发起任何内页请求。
    const proceed=page.dispatchEvent(new CustomEvent('bill-action',{
      bubbles:true,cancelable:true,detail:{action:'start',year:2026}
    }));
    if(!proceed)return;
    coverAccepted=true;
    billLoader.open();
  }
  start.onclick=()=>checkbox.checked?begin():openDialog();
  q('.cover-accept').onclick=()=>dismiss(true);
  q('.cover-close').onclick=()=>dismiss();
  scrim.onclick=()=>dismiss();
  dialog.oncancel=e=>{e.preventDefault();dismiss();};
  return s;
}

function sizeCover(s){
  const u=W/375,h=H/u;
  const compact=clamp((812-h)/145,0,1.4);
  const prop=(name,value)=>s.page.style.setProperty('--'+name,value*u+'px');
  // 短屏先收紧上下留白，再适量下移站棚。标题和品牌标分开定宽，按原比例显示。
  const top=Math.max(12,61-compact*44)+clamp((h-812)*.12,0,15);
  const brand=84-compact*18;
  // 设计稿标题宽 300。留黑时适当放大，短屏上收紧放大上限给下方的充电线留出位置。
  const width=Math.min(310-compact*6,(300-compact*20)*window.innerWidth/W);
  prop('button-height',56-compact*7);
  prop('action-gap',16-compact*4);
  prop('foot-space',Math.max(13,40-compact*23));
  prop('heading-top',top);
  prop('brand-width',brand);
  prop('heading-width',width);
  const titleTop=parseFloat(getComputedStyle(s.heading).top)/u+brand*48/84;
  // 取原图可见内容的下沿。标题向右延伸时，按雨棚斜边的坡度给「告」字多留一点天空。
  const titleBottom=titleTop+width*978/1776;
  const canopyLimit=277-Math.max(0,width-280)*.15;
  const rise=clamp(canopyLimit-titleBottom,0,compact*82);
  prop('scene-top',-rise);
  s.canopyOffset=(320-rise-titleTop)*u;
}

function enterCover(s){
  const q=selector=>s.page.querySelector(selector);
  const ease='cubic-bezier(.17,.78,.19,1)';
  const reveal=(selector,transform,delay,duration,opacity=0)=>{
    q(selector).animate([{opacity,transform},{opacity:1,transform:'none'}],
      {delay,duration,easing:ease,fill:'backwards'});
  };
  reveal('.cover-sky','scale(1.055)',0,1500,.72);
  // 前景在标题浮出棚沿前显形，保留雨棚对文字的遮挡。
  q('.cover-foreground').animate([
    {opacity:0,transform:'translateY(4.2%)'},
    {opacity:1,offset:.7},
    {opacity:1,transform:'none'}
  ],{delay:35,duration:940,easing:ease,fill:'backwards'});
  // 让两行字从同一片雨棚后往上升，第二行在第一行离开棚沿后跟上。
  const captionTop=q('.cover-caption').offsetTop;
  for(const [selector,distance,delay,duration] of [
    ['.cover-year',s.canopyOffset,165,930],
    ['.cover-caption',s.canopyOffset-captionTop+18*W/375,370,825]
  ]){
    q(selector).animate([
      {transform:'translateY('+distance+'px)',opacity:0},
      {opacity:1,offset:.38},
      {transform:'translateY(0)',opacity:1}
    ],{delay,duration,easing:'cubic-bezier(.25,.72,.22,1)',fill:'backwards'});
  }
  reveal('.cover-actions','translateY(22%)',520,620);
  q('.cover-brand').animate([{opacity:0},{opacity:1}],{
    delay:900,duration:510,easing:'ease-in-out',fill:'backwards'
  });

  // 按原图从车端向桩端描一条中线，反向移动描边，让亮头和渐短的尾光一起贴着弯道走。
  const current=q('.cover-current');
  const [wire,...highlights]=current.querySelectorAll('path');
  for(const path of highlights)path.setAttribute('d',wire.getAttribute('d'));
  const length=wire.getTotalLength();
  const tail=parseFloat(wire.getAttribute('stroke-dasharray'));
  const pulse=(progress,opacity)=>({
    strokeDashoffset:(progress*(length+tail)-length)+'px', opacity, offset:progress*.49
  });
  s.current=current.animate([
    pulse(0,0),pulse(.1,.95),pulse(.9,.95),pulse(1,0),{...pulse(1,0),offset:1}
  ],{delay:1120,duration:3920,iterations:Infinity});
}
function exitCover(page){
  const timing={duration:400,easing:'cubic-bezier(.35,0,.5,1)',fill:'forwards'};
  page.querySelector('.cover-scene').animate([{transform:'none'},{transform:'scale(1.065)'}],timing);
  for(const [selector,distance] of [['.cover-heading','-12%'],['.cover-actions','25%']]){
    const el=page.querySelector(selector);
    el.animate([{opacity:getComputedStyle(el).opacity,translate:'0 0'},{opacity:0,translate:'0 '+distance}],
      {...timing,duration:245});
  }
}
