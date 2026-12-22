const { sin, cos, PI, abs, pow } = Math, tau = 2 * PI;
const rand = (a,b) => a + Math.random() * (b - a);
const lerp = (a,b,k) => a + (b-a)*k;
const pieces = Array.from({length:17}, () => ({
  x:rand(0,390), z:rand(.25,1), ph:rand(0,tau), s:Math.random()
}));

let raf = 0, clock = 0, last = 0;

// 设计画板为 375 × 812。沿用原动画的 390 × 844 内部坐标，保持落点与插画同步。
// 草和前景分别只绘制各自所在的范围，仍然使用同一套插画坐标。
function fitCanvas(canvas,top,bottom,ratio) {
  const height = bottom-top;
  canvas.style.top = (100*top/844)+'%';
  canvas.style.height = (100*height/844)+'%';
  const w = Math.round(W*ratio), h = Math.round(W*ratio*height/390);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
}
function context2D(canvas,top,bottom) {
  const ctx = canvas.getContext('2d');
  const sy = canvas.height/(bottom-top);
  ctx.setTransform(canvas.width/390,0,0,sy,0,-top*sy);
  ctx.imageSmoothingQuality = 'medium';
  return ctx;
}
function sizeReport() {
  // 只使用局部合成动画的页面不创建草地画布。
  if (state.kind==='personality') return sizePersonality(state);
  if (state.kind==='member') return sizeMember(state);
  if (state.kind==='highlight') return sizeHighlight(state);
  if (state.kind==='rhythm') return sizeRhythm(state);
  if (state.kind==='monthly') return sizeMonthly(state);
  if (state.kind==='station') return sizeStation(state);
  const ratio = Math.min(devicePixelRatio || 1,2.4);
  if (state.kind==='journey') {
    const crop=clamp((1.955*W-H)*.29,0,.09*W);
    state.page.style.setProperty('--crop',-crop+'px');
    state.page.style.setProperty('--sky-y',clamp((1.99*W-H)*.17,0,.032*W)+'px');
  } else if (state.kind==='total') {
    sizeTotal(state);
  } else if (state.kind==='carbon') {
    fitCanvas(state.c,270,700,ratio);
    state.g = context2D(state.c,270,700);
  }
  resizeMeadow(state,Math.min(2,ratio));
  paint(state,clock);
}
function paint(s,t) {
  if (s.kind==='highlight') drawHighlight(s,t);
  else if (s.kind==='journey') drawJourney(s,t);
  else if (s.kind==='total') {
    if (!reduce && s.world.naturalWidth && s.tufts.naturalWidth) drawMeadow(s,t);
  } else draw(s,t);
}
function needsFrame() {
  if (!state || document.hidden) return false;
  if (state.kind==='highlight') return !reduce && !!(state.fireworks||baySurface);
  return !['cover','station','monthly','rhythm','member','personality'].includes(state.kind);
}
function loop(now) {
  if (!needsFrame()) { raf = 0; return; }
  if (!last) last = now;
  const dt = Math.min(.04,(now-last)*.001);
  last = now;
  clock += dt;
  paint(state,clock);
  raf = reduce ? 0 : requestAnimationFrame(loop);
}
function startLoop() {
  if (!raf && needsFrame()) {
    last = 0;
    raf = requestAnimationFrame(loop);
  }
}
// 加载页缓存的是离屏图片。每次翻页只等新页面实际使用的节点，不再请求资源包。
// 旧 WebView 没有 decode 或不支持部分格式时，退回到图片本身的加载事件。
function preparePageImages(scope) {
  const images=Array.from(scope.querySelectorAll('img[src]')).filter(img=>!img.closest('dialog'));
  return Promise.all(images.map(async img=>{
    img.decoding='sync';
    if(img.decode && !img.getAttribute('src').startsWith('data:image/svg')){
      try { await img.decode(); return; } catch { /* 按节点状态继续 */ }
    }
    if(img.complete)return;
    await new Promise(resolve=>{
      img.addEventListener('load',resolve,{once:true});
      img.addEventListener('error',resolve,{once:true});
    });
  }));
}
function retirePage(page) {
  if(!page)return;
  page.remove();
  // 水面画布跨场景复用，解除它对退场整页的引用。
  page.querySelector('.bay-water')?.remove();
  // 避免 WebKit 在连续切换主题时等待垃圾回收才释放旧画布的像素缓冲。
  for(const canvas of page.querySelectorAll('canvas.monthly-felt, canvas.bay-show'))canvas.width=0;
}
// 天空装饰单独淡入。自带明暗循环的落叶、雪点和炊烟只淡入父层，保留循环相位。
function revealSky(page) {
  const layers=page.querySelectorAll('.sky > .prop, .bill-sky > .mist, .monthly-sky > *, .rhythm-sky > :not(.rhythm-star), .air-layer');
  function fadeIn(layer,delay) {
    layer.animate([{opacity:0},{opacity:1}],{
      id:'sky-reveal',delay,duration:1200,easing:'cubic-bezier(.42,0,.36,1)',fill:'backwards'
    });
  }
  // 错开少许，避免多朵云和树叶在同一时刻变亮。
  layers.forEach((layer,i)=>fadeIn(layer,140+Math.min(i,5)*55));
  page.querySelectorAll('.sky-particles').forEach(layer=>fadeIn(layer,300));
}
// 底图与贴在上面的动效共用透明度，避免翻页前几帧整幅插画就已经完全显现。
function revealForeground(layer,duration=720,delay=40) {
  layer.animate([{opacity:0},{opacity:1}],{
    id:'foreground-reveal',duration,delay,easing:'cubic-bezier(.36,.04,.32,1)',fill:'backwards'
  });
}
function riseForeground(layer,percent,duration) {
  revealForeground(layer);
  layer.animate([{transform:'translate3d(0,'+percent+'%,0)'},{transform:'translate3d(0,0,0)'}],
    {duration,delay:40,easing:'cubic-bezier(.28,.4,.24,1)',fill:'backwards'});
}
function enterPage(page,old,direction) {
  if (reduce) { retirePage(old); return; }
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  const from = direction ? 'translateY(' + direction*6 + '%)' : 'scale(1.025)';
  // 翻页时只淡入新页。旧页保留到底，避免两页同时变透明时透出浅色底。
  const turning = old && (direction !== 0 ||
    (page.classList.contains('monthly') && old.classList.contains('monthly')) ||
    (page.classList.contains('rhythm') && old.classList.contains('rhythm')) ||
    (page.classList.contains('highlight') && old.classList.contains('highlight')) ||
    (page.classList.contains('member') && old.classList.contains('member')) ||
    (page.classList.contains('personality') && old.classList.contains('personality')));
  const fade = page.animate([{opacity:0},{opacity:1}],{duration:510,easing:ease});
  revealSky(page);
  // 逐行上移时同步淡入、对焦。只在入场期间启用滤镜，结束后还原正常文字渲染。
  const revealEase = 'cubic-bezier(.22,1,.36,1)';
  // 元素、延迟(ms)、上移距离(rem)、总时长(ms)
  const journey=page.classList.contains('journey');
  const total=page.classList.contains('total');
  const station=page.classList.contains('station');
  const monthly=page.classList.contains('monthly');
  const rhythm=page.classList.contains('rhythm');
  const highlight=page.classList.contains('highlight');
  const lines = state.reveal || (rhythm ? rhythmReveal : monthly ? monthlyReveal : station ? stationReveal : total ? totalReveal : journey ? [
    ['h1',35,64,760],['.intro',115,56,730],['.since',190,64,760],
    ['.number',275,80,800],['.wish',365,68,775]
  ] : [
    ['.scene',    35, 64, 760],
    ['.intro',   115, 56, 730],
    ['.number',  190, 80, 800],
    ['.caption', 275, 72, 770],
    ['.facts',   355, 64, 760]
  ]);
  for (const [selector, delay, rise, duration] of lines) {
    const line = page.querySelector(selector);
    if (!line) continue;
    line.animate([
      { transform:`translateY(${rise}rem)`, filter:'blur(5px)' },
      { transform:'translateY(0)', filter:'blur(0px)' }
    ], {duration, delay, easing:revealEase, fill:'backwards'});
    // 淡入与上移同步起步，单独放缓起始阶段，避免文字一出现就很实。
    line.animate([{opacity:0}, {opacity:1}], {
      duration:duration*.72, delay, easing:'cubic-bezier(.29,.08,.36,1)', fill:'backwards'
    });
  }
  if (state.kind==='cover') enterCover(state);
  else if (state.kind==='personality') enterPersonality(state);
  else if (state.kind==='member') enterMember(state);
  else if (highlight) enterHighlight(state);
  else if (rhythm) enterRhythm(state);
  else if (monthly) enterMonthly(state);
  else if (total) feedReceipt(page);
  else if (journey||station) {
    riseForeground(page.querySelector('.stage'),2.8,1070);
  } else {
    const art=page.querySelector('.art');
    revealForeground(art);
    art.animate([{transform:from},{transform:'none'}],{duration:900,easing:ease});
  }
  if (old) {
    old.inert = true;
    if (old.classList.contains('cover')) exitCover(old);
    else if (turning) {
      // 旧文案先淡出，避免与新页的文字重叠。
      for (const block of old.querySelectorAll(':scope > :not(.art), .ticket > *')) {
        block.animate([{opacity:0}],{duration:155,easing:'ease-out',fill:'forwards'});
      }
    } else old.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'});
    fade.onfinish=()=>retirePage(old);
  }
}
document.addEventListener('visibilitychange',startLoop);
