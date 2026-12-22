// 出纸时纸面本身已在上移，文字只需要一小段独立的位移。
const totalReveal=[
  ['.ticket-lead', 105,16,480],['.energy-line',175,18,520],
  ...Array.from({length:4},(_,i)=>['.visits p:nth-child('+(i+1)+')',245+i*43,13,440]),
  ['.expenses p:first-child',417,13,440],['.expenses p:last-child',460,13,440],
  ['.ticket-end p',530,14,505]
];
function feedReceipt(page) {
  // 同一帧启动、共用位移。纸槽与机器高度不同，位移统一按页面单位计算。
  const lift=[{transform:'translate3d(0,142rem,0)'},{transform:'translate3d(0,0,0)'}];
  for (const layer of page.querySelectorAll('.stage, .paper-tray')) {
    revealForeground(layer,560,20);
    layer.animate(lift,{duration:960,easing:'cubic-bezier(.22,.74,.24,1)',fill:'backwards'});
  }
  // 先露出打印机，再单独走纸，不缩放票面和文字。
  page.querySelector('.slip').animate(
    [{transform:'translate3d(0,101%,0)'},{transform:'translate3d(0,0,0)'}],
    {delay:165,duration:970,easing:'cubic-bezier(.22,.72,.20,1)',fill:'backwards'}
  );
}

// 票顶的 32 个锯齿单独绘制，正文与两侧缺口保持静止。
function receiptShape() {
  const points=[];
  const point=(x,y)=>points.push(x.toFixed(3)+'% '+y.toFixed(3)+'%');
  point(0,1.92);point(100,1.92);
  function notch(x,y,side){
    // 横纵半径使用相同单位，短屏和宽屏下的切口仍是半圆。
    for(let i=0;i<=24;i++){
      const a=PI*i/24;
      const dx=(-side*7.8*sin(a)).toFixed(3),dy=(-side*7.8*cos(a)).toFixed(3);
      points.push('calc('+x+'% + '+dx+'rem) calc('+y+'% + '+dy+'rem)');
    }
  }
  notch(100,28,1);notch(100,63,1);
  point(100,100);point(0,100);
  notch(0,63,-1);notch(0,28,-1);
  return 'polygon('+points.join(',')+')';
}
const ticketShape=receiptShape();
function createTotal(data,view) {
  if(view)return updateTotalNumbers(view,data);
  const page=document.importNode($('#total').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img[data-src]')){
    img.src=assets[img.dataset.src];img.draggable=false;
  }
  el('.slip').style.setProperty('--ticket-shape',ticketShape);
  el('.slip').style.setProperty('--stock','url("'+assets.stock+'")');
  paperBreeze(el('.paper-rim'));
  return updateTotalNumbers({kind:'total',page,num:el('.energy-line .value'),
    stage:el('.stage'),world:el('.world'),image:'printer',tufts:el('.tufts'),grassLayer:el('.grass-layer')},data);
}
function updateTotalNumbers(s,data) {
  s.fields=[...s.page.querySelectorAll('[data-field]')].map(node=>{
    const key=node.dataset.field;
    // 时长沿用传入精度（最多两位），计数为整数。金额和电量统一使用公共规则。
    const target=data[key];
    const counter=['kwh','cost','saved'].includes(key)
      ? billAmountCounter(node,target)
      : billCounter(node,target,key==='hours'?Math.min(2,String(target).split('.')[1]?.length || 0):0);
    const row=node.closest('p');
    const labelChars=row ? row.firstElementChild.textContent.length+node.nextSibling.textContent.length : 0;
    return {node,em:counter.em,labelChars,counter};
  });
  s.counters=s.fields.map(f=>f.counter);
  return s;
}
function sizeTotal(s) {
  // 原图出纸口前沿距底 626 / 1254 图宽；短屏仍紧贴插画，避免纸面浮在机器上。
  s.page.style.setProperty('--feed',W*626/1254+'px');
  s.page.style.setProperty('--max-slip',W*1.95+'px');
  // 纸宽 77%，两侧各留纸宽的 9%。按最终值适配，单位和中文标签始终在同一行。
  const width=W*.77*.82;
  for(const {node,em,labelChars} of s.fields){
    const normal=(labelChars?24.96:67.6)*unit;
    let reserve=(labelChars*17.68+13)*unit;
    if(!labelChars) {
      // 长电量优先保证数字的视觉层级，单位最小与正文等大。
      const gap=6.24*unit;
      const unitSize=clamp((width-gap)/(em+1.1)*.55,17.68*unit,24.96*unit);
      s.page.querySelector('.energy-unit').style.fontSize=unitSize+'px';
      reserve=2*unitSize+gap+1;
    }
    node.style.fontSize=(Math.floor(10*Math.min(normal,(width-reserve)/em))/10)+'px';
  }
}

// 用现有的风场和草丛图集，在机脚下方种草，避开两侧失焦的雏菊。
function plantTotal(s) {
  const tmp=document.createElement('canvas');
  tmp.width=195;tmp.height=45;
  const ctx=tmp.getContext('2d',{willReadFrequently:true});
  const img=s.world,h=90*img.naturalWidth/390;
  ctx.drawImage(img,0,img.naturalHeight-h,img.naturalWidth,h,0,0,195,45);
  const rgb=ctx.getImageData(0,0,195,45).data;
  let seed=261203;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const grass=[];
  for(let i=0;i<460;i++){
    const depth=random(),x=random()*390,y=777+depth*73;
    const fade=clamp(Math.min(x-69,309-x)/45,0,1);
    if(!fade)continue;
    const size=(12+depth*20)*(.78+.52*random());
    const k=4*(Math.floor(x/2)+195*clamp(Math.floor((y-754-.2*size)/2),0,44));
    const lum=.46*rgb[k]+.54*rgb[k+1]+random()*15-7;
    const tone=lum<129?0:lum<159?5:lum<183?1:lum<207?2:lum<222?3:4;
    const blur=depth<.27?0:depth<.76?1:2;
    grass.push({x,y,size,depth,tx:96*(random()*8|0),ty:96*(tone+blur*6),
      windOffset:-x*.0055-depth*.31,wave:x*.09+y*.135,
      lean:-.08+random()*.29,flex:.62+random()*.42,phase:random()*tau,
      alpha:fade*(.54+.23*random())*(1-depth*.48)});
  }
  return grass.sort((a,b)=>a.y-b.y);
}

// 只有纸张上沿 2.5% 的薄条参与动画。预先计算两阵风的轮廓，文字和票槽不参与。
function rimShape(center,amplitude) {
  const pts=[];
  for(let i=0;i<=64;i++){
    const x=i/64;
    const lift=amplitude*Math.exp(-(((x-center)/.325)**2))*(.78+.22*(2*x-1)**2);
    const y=(i%2 ? .72 : 0) + lift;
    pts.push((100*x)+'% '+(40*y).toFixed(3)+'%');
  }
  return 'polygon('+pts.join(',')+',100% 100%,0 100%)';
}
function paperBreeze(rim){
  rim.style.clipPath=rimShape(-1,0);
  if(reduce)return;
  const wave=[],shade=[];
  function gust(start,length,depth) {
    for(let k=0;k<=24;k++){
      const f=k/24, offset=start+length*f, x=-.65+2.3*f;
      const a=depth*Math.min(1,6*f,6*(1-f));
      wave.push({offset,clipPath:rimShape(x,a)});
      shade.push({offset,transform:'translate3d('+((x-.5)*100)+'%,0,0)',opacity:a});
    }
  }
  gust(0,.29,1);
  gust(.345,.365,.53);
  const timing={delay:1550,duration:7500,iterations:Infinity,fill:'backwards'};
  wave.push({...wave[wave.length-1],offset:1});
  shade.push({...shade[shade.length-1],offset:1});
  rim.animate(wave,timing);
  rim.firstElementChild.animate(shade,timing);
}
