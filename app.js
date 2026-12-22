'use strict';

// 封面与报告共享视口、当前页和已解码的图片地址。
const assets=Object.create(null);

const $ = selector => document.querySelector(selector);
const root = $('#app'), mount = $('#mount');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v,a,b) => Math.min(b, Math.max(a,v));
let W, H, unit, state, pointer = null;

function size() {
  W = root.clientWidth;
  H = root.clientHeight;
  root.classList.toggle('compact', W/H >= .5);
  root.classList.toggle('dense', W/H > (state?.kind==='journey' ? .535 : .515));
  root.classList.toggle('tall', H > W*2218/1024);
  root.classList.toggle('short-window', H > window.innerHeight + 1);
  unit = Math.min(W/390,H/793);
  document.documentElement.style.fontSize = unit+'px';
  if (!state) return;
  if (state.kind==='cover') sizeCover(state);
  else billLoader.resize();
}
// iOS 在 dialog 关闭并恢复焦点时也可能匹配 :focus-visible，按实际操作方式控制。
document.addEventListener('pointerdown',()=>root.classList.remove('keyboard-nav'),true);
document.addEventListener('keydown',e=>{
  if(e.key==='Tab'||e.key.startsWith('Arrow'))root.classList.add('keyboard-nav');
},true);

window.addEventListener('resize',size);

// 封面阶段只准备固定的加载页画面。百分比与上下浮动互不驱动。
function createLoadingView(panel){
  const label=panel.querySelector('p'),message=label.textContent;
  const retry=panel.querySelector('button'),meter=panel.querySelector('[role=progressbar]');
  const number=meter.querySelector('span');
  let shown=0,target=0,frame=0,last=0;
  // 首屏只预热通用加载插画与三份字体，资源异常沿用系统字体回退。
  async function prepareGrain(){
    const response=await fetch('assets/loading/grain.webp');
    if(!response.ok)throw new Error('无法加载天空纹理');
    const grain=new Image();
    grain.src=URL.createObjectURL(await response.blob());
    panel.style.setProperty('--sky-grain','url("'+grain.src+'")');
    await grain.decode?.();
  }
  // WebKit 首帧前可能还未登记外部样式表里的字体，尤其是隐藏进度条上的数字。
  async function prepareFonts(){
    await new Promise(resolve=>requestAnimationFrame(resolve));
    await Promise.allSettled([
      document.fonts.load('400 24px num','0123456789'),
      document.fonts.load('400 14px MiSans','授权'),
      document.fonts.load('600 18px MiSans','开启报告')
    ]);
  }
  const ready=Promise.allSettled([
    ...Array.from(panel.querySelectorAll('img'),img=>img.decode?.()),
    prepareGrain(),
    prepareFonts()
  ]);

  function paint(value){
    const n=Math.floor(value);
    if(n!==Math.floor(shown)){
      number.textContent=String(n);
      meter.setAttribute('aria-valuenow',String(n));
    }
    shown=value;
  }
  function tick(now){
    frame=0;
    // 只追随已经完成的进度，不提前报数。停在同一整数时不写 DOM。
    const elapsed=Math.max(0,Math.min(50,now-last));
    last=now;
    const gap=target-shown;
    if(gap<=.05){paint(target);return;}
    paint(shown+Math.min(gap,elapsed*.085,gap*(1-Math.exp(-elapsed/110))));
    frame=requestAnimationFrame(tick);
  }
  function advance(value){
    target=Math.min(99,Math.max(target,value));
    if(reduce)paint(target);
    else if(!frame&&shown<target){last=performance.now();frame=requestAnimationFrame(tick);}
  }
  function start(){
    label.textContent=message;
    retry.hidden=true;
    meter.hidden=false;
    panel.hidden=false;
    advance(target);
  }
  async function finish(){
    cancelAnimationFrame(frame);
    frame=0;
    if(!reduce){
      const start=performance.now(),from=shown;
      const duration=Math.min(460,170+(100-from)*4.5);
      await new Promise(resolve=>{
        function settle(now){
          const t=clamp((now-start)/duration,0,1);
          paint(t===1?100:Math.min(99.999,from+(100-from)*t*(2-t)));
          if(t===1)resolve();
          else requestAnimationFrame(settle);
        }
        requestAnimationFrame(settle);
      });
    }else paint(100);
    await new Promise(resolve=>setTimeout(resolve,reduce?0:140));
  }
  async function leave(){
    if(!reduce&&panel.animate){
      const fade=panel.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-in-out',fill:'forwards'});
      await fade.finished.catch(()=>{});
      panel.hidden=true;
      fade.cancel();
    }else panel.hidden=true;
  }
  function fail(){
    cancelAnimationFrame(frame);
    frame=0;
    label.textContent='报告加载失败，请重试';
    meter.hidden=true;
    retry.hidden=false;
  }
  return {ready,advance,start,finish,leave,fail,retry};
}

// 点击确认前不请求示例数据、内页脚本或任何内页插画。
const billLoader=(()=>{
  const panel=$('#bill-loading');
  const view=createLoadingView(panel);
  const images=new Map();
  let data,report,loading=false,complete=false,attempt=0;

  async function requestData(){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch('data.json',{
        cache:'no-store',credentials:'omit',signal:controller.signal
      });
      if(!response.ok)throw new Error('报告数据请求失败');
      const sample=await response.json();
      if(typeof sample?.companion?.met!=='string'||!sample.annual||!sample.longAnnual)
        throw new Error('报告数据不完整');
      return sample;
    }finally{clearTimeout(timeout);}
  }

  async function withinLimit(task){
    let timeout;
    try{
      return await Promise.race([task,new Promise((_,reject)=>{
        timeout=setTimeout(()=>reject(new Error('资源准备超时')),20000);
      })]);
    }finally{clearTimeout(timeout);}
  }

  // 首次下载使用相对路径，支持 App 和 GitHub Pages 的子目录部署。
  // 同一张图只取一次。保留 Blob URL 和离屏图片供页面、CSS 纹理及画布共享。
  const received=new Map();
  let totalBytes=0,loadedBytes=0;
  function update(){
    view.advance(8+76*loadedBytes/totalBytes+15*images.size/report.images.length);
  }
  function download([key,path,size]){
    function record(n){
      const previous=received.get(key)||0;
      const current=Math.max(previous,Math.min(n,size));
      received.set(key,current);
      loadedBytes+=current-previous;
      update();
    }
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest();
      let timer;
      function monitor(){
        clearTimeout(timer);
        timer=setTimeout(()=>xhr.abort(),20000);
      }
      // 以实际传输进度换算源文件字节，兼容服务器对 SVG 开启压缩。
      xhr.onprogress=e=>{
        monitor();
        record(e.lengthComputable&&e.total?size*e.loaded/e.total:e.loaded);
      };
      xhr.onloadend=()=>clearTimeout(timer);
      const fail=()=>reject(new Error('无法加载 '+path));
      xhr.onerror=xhr.onabort=fail;
      xhr.onload=()=>{
        if(xhr.status<200||xhr.status>=300||!xhr.response?.size)return fail();
        record(size);
        resolve(xhr.response);
      };
      xhr.open('GET','assets/'+path);
      xhr.responseType='blob';
      xhr.send();
      monitor();
    });
  }
  async function prepare(item){
    const [key,path]=item;
    const blob=await download(item);
    const url=URL.createObjectURL(blob);
    const img=new Image();
    try{
      if(img.decode&&!path.endsWith('.svg')){
        img.src=url;
        await withinLimit(img.decode());
      }else{
        await withinLimit(new Promise((resolve,reject)=>{
          img.onload=resolve;img.onerror=reject;img.src=url;
        }));
      }
      if(!img.naturalWidth&&!path.endsWith('.svg'))throw new Error(path);
      images.set(key,img);
      assets[key]=url;
    }catch(error){
      URL.revokeObjectURL(url);
      throw error;
    }finally{img.onload=img.onerror=null;}
  }

  async function load(){
    if(!coverAccepted||loading||complete)return;
    loading=true;
    view.start();
    root.setAttribute('aria-busy','true');
    try{
      // 先让加载页呈现。真实授权和数据校验由宿主与服务端完成。
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      if(!data)data=await requestData();
      view.advance(4);
      if(!report){
        // 模块加载失败会被浏览器缓存，重试时使用新地址。迟到的模块不启动页面。
        const url=attempt===0?'./report.js':'./report.js?retry='+attempt;
        attempt++;
        const {createReport}=await withinLimit(import(url));
        report=createReport();
        totalBytes=report.images.reduce((sum,item)=>sum+item[2],0);
      }
      update();
      const queue=report.images.filter(([key])=>!images.has(key));
      // 维持三路并发，重试时只补未成功解码的图片。
      let error;
      async function worker(){
        while(queue.length&&!error){
          try{
            await prepare(queue.shift());
            update();
          }catch(e){error=e;}
        }
      }
      await Promise.all([worker(),worker(),worker()]);
      if(error)throw error;
      if(images.size!==report.images.length)throw new Error('资源清单不完整');
      await withinLimit(document.fonts.ready);
      await view.finish();
      await report.start();
      complete=true;
      await view.leave();
    }catch(e){
      console.error(e);
      view.fail();
    }finally{
      root.removeAttribute('aria-busy');
      loading=false;
    }
  }
  function open(){
    if(!coverAccepted||state?.kind!=='cover'||loading)return;
    if(complete){report.replay();return;}
    state.page.inert=true;
    state=null;
    pointer=null;
    mount.replaceChildren();
    root.dataset.page='loading';
    document.title='正在准备 · 2026 年度充电报告';
    $('meta[name=theme-color]').content='#65bcf3';
    load();
  }
  view.retry.onclick=load;
  return {open,ready:view.ready,resize:()=>report?.resize(),bitmap:key=>images.get(key),get data(){return data;}};
})();

// 授权只属于本次打开的预览。重新加载时始终由用户重新选择。
let coverAccepted=false;

// 初次打开只挂载封面。内页的脚本、数据和素材由用户确认后触发。
async function startCover(){
  const cover=createCover();
  // 首次使用独立图片时，主画面与字体就绪后再启动原来的入场时间线。
  await Promise.allSettled([billLoader.ready,
    ...Array.from(cover.page.querySelectorAll('img'),img=>img.decode?.())
  ]);
  state=cover;
  mount.append(state.page);
  size();
  if(!reduce)enterCover(state);
}

function createCover() {
  const page=document.importNode($('#cover').content.firstElementChild,true);
  const q=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img')){
    img.decoding='sync';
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

startCover();
