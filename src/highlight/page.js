// 单日平台纪录按亿度传入，用户电量按度传入。纪录日未充电与全年无订单分开处理。
function makeHighlightPreview(params) {
  const input=params.get('contribution');
  const value=/^\d{1,8}(?:\.\d+)?$/.test(input) ? Number(formatBillAmount(input)) : 32;
  return {
    scenes:['纪录日有充电','纪录日未充电'],
    selected:params.get('record')==='none'||!value ? 1 : 0,
    create(i,long,view) {
      const contribution=long?1234567.89:value||32;
      return createHighlight({date:'2026-11-19',recordYi:1,personalKwh:i===1?0:contribution},view);
    }
  };
}
// 展开、停留、收拢独立计时。停留期间 8 个 0 和“度”都保持在展开位置。
const recordReadyAt=800,recordHoldMs=200;
const recordFoldAt=recordReadyAt+recordHoldMs,recordDuration=recordFoldAt+900;
function highlightReveal(animateRecord) {
  const follow=animateRecord?recordDuration:255;
  return [
    ['.highlight-date',25,38,580],['h1',75,44,560],['.highlight-record',120,33,460],
    ['.highlight-personal',follow,55,755],['.highlight-thanks',follow+123,42,730]
  ];
}

function createHighlight({date,recordYi,personalKwh},view) {
  if(view)return updateHighlightNumbers(view,personalKwh);
  const page=document.importNode($('#highlight').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  const [year,month,day]=date.split('-').map(Number);
  el('time').dateTime=date;
  el('time').textContent=year+'年'+month+'月'+day+'日';
  // 真实 DOM 和读屏保留终值，只有 1 亿这个里程碑展开八个零。
  const record=el('.highlight-record .value');
  setDigits(record,formatBillAmount(recordYi));
  const isOne=Number(recordYi)===1;
  const animateRecord=isOne&&!reduce;
  // 按「1」的竖笔和汉字下沿做光学校正。375 画板定格时左移 5px、下移 3px，字格不动。
  if(isOne)record.firstElementChild.style.transform='translate(-10.6%,3.7%)';
  const personal=el('.highlight-personal');
  if(!personalKwh) {
    personal.textContent='未来的每一次出发';
    el('.highlight-thanks').textContent='期待继续与你同行';
  }
  for(const image of page.querySelectorAll('img[data-src]'))image.src=assets[image.dataset.src];
  el('.bay-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  const stars=document.createElement('div');
  stars.className='bay-stars';
  for(const [x,y] of [[11,4],[47,6],[76,10],[92,16],[79,21],[90,26],[7,42],[84,41],[56,53],[90,60]]) {
    const star=document.createElement('i');
    // 展开九位数字的区域留给文字，收拢后再点亮右侧星点。
    const delay=rand(.15,2.25)+(animateRecord&&y>=20&&y<=26?recordDuration/1000:0);
    star.style.cssText='left:'+x+'%;top:'+y+'%;--dot:'+rand(1.2,2.1)+'px;--period:'+rand(2.8,5)+'s;animation-delay:'+delay+'s';
    stars.append(star);
  }
  el('.art').append(stars);
  return updateHighlightNumbers({kind:'highlight',page,copy:el('.highlight-copy'),stage:el('.bay-stage'),
    boat:el('.bay-boat'),hull:new Float32Array(3),dark:new Float32Array(12),
    personal,fireworks:createBayFireworks(el('.bay-show')),
    animateRecord,reveal:highlightReveal(animateRecord),counterDelayMs:animateRecord?recordDuration+185:undefined},personalKwh);
}
function updateHighlightNumbers(s,personalKwh) {
  s.counters=[];
  if(personalKwh>0){
    const counter=billAmountCounter(s.page.querySelector('.highlight-kwh .value'),personalKwh);
    setDigits(counter.element,counter.value);
    s.counters.push(counter);
    s.kwhEm=counter.em;
  }
  return s;
}

function sizeHighlight(s) {
  if(s.kwhEm) {
    // 给长电量保留数字与单位的空间，过长时整组自然换行。
    const rest=s.copy.clientWidth-((s.personal.firstChild.length*17.68)+18.72*2+8.32)*unit;
    s.page.style.setProperty('--kwh-size',clamp(rest/s.kwhEm,20.8*unit,29.12*unit)+'px');
  }
  if(!reduce) {
    if(!s.waterReady){initBaySurface(s);s.waterReady=true;}
    baySurface?.resize(W);
  }
  if(!s.fireworks)return;
  const top=Math.ceil(s.copy.offsetTop+s.copy.offsetHeight+W*.022);
  resizeBayFireworks(s.fireworks,W,H,top);
  drawHighlight(s,clock);
}
// 在同一条时间线上展开 100000000，短暂停留后收拢为 1 亿度。
function animateHundredMillion(row) {
  const value=row.querySelector('.value'),one=value.firstElementChild;
  const yi=row.querySelector('.record-yi'),degree=row.querySelector('.record-unit');
  const start=value.getBoundingClientRect(),end=degree.getBoundingClientRect();
  const width=row.getBoundingClientRect().right-start.left;
  // 位移量按自身字格的百分比表示。字号变化时仍以首位数字的左侧为锚点。
  const gap=end.width*.119;
  const scale=Math.min(.64,(width-gap-1)/(9*start.width+end.width));
  const degreeShift=(9*start.width*scale+gap-(end.left-start.left))/end.width;
  const merge=(yi.getBoundingClientRect().left-start.left+end.width/2)/start.width;
  const move=(cells,size,rise=0)=>'translate('+(100*cells)+'%,'+rise+'%) scale('+size+')';
  const frame=(ms,style,easing='linear')=>({offset:ms/recordDuration,...style,easing});
  const play=(el,keys)=>el.animate(keys,{duration:recordDuration,fill:'backwards'});
  const settle='cubic-bezier(.22,.78,.26,1)',gather='cubic-bezier(.48,.08,.22,1)';
  const full={transform:move(0,1),opacity:1};
  const zeros=document.createElement('span'),light=document.createElement('i');
  zeros.className='record-zeros';light.className='record-glow';
  zeros.setAttribute('aria-hidden','true');light.setAttribute('aria-hidden','true');
  value.append(zeros);yi.prepend(light);

  const initial={transform:move(0,scale)};
  const motion=play(one,[
    frame(0,initial),frame(recordFoldAt+70,initial,gather),frame(recordDuration,{transform:one.style.transform})
  ]);
  for(let i=1;i<=8;i++) {
    const zero=document.createElement('span');
    zeros.append(zero);
    const fromRight=8-i;
    const ready=recordReadyAt-fromRight*43,fold=recordFoldAt+fromRight*30;
    const place={transform:move(i*scale,scale),opacity:1,filter:'blur(0px)'};
    const hidden={transform:move((i-1)*scale,scale*.76),opacity:0,filter:'blur(2px)'};
    const vanish={transform:move(merge-.125,.25,-18),opacity:0,filter:'blur(3px)'};
    play(zero,[
      frame(0,hidden),frame(ready-194,hidden,settle),
      ...(ready<fold?[frame(ready,place)]:[]),
      frame(fold,place,gather),frame(recordFoldAt+580+fromRight*9,vanish),frame(recordDuration,vanish)
    ]);
  }
  const far={transform:move(degreeShift,scale),opacity:1};
  const waiting={transform:move(degreeShift-.26,scale*.92),opacity:0};
  play(degree,[
    frame(0,waiting),frame(recordReadyAt-145,waiting,settle),frame(recordReadyAt,far),
    frame(recordFoldAt,far,gather),frame(recordFoldAt+650,full),frame(recordDuration,full)
  ]);
  const seed={opacity:0,transform:'scale(.47)',filter:'blur(4px)'};
  play(yi.lastElementChild,[
    frame(0,seed),frame(recordFoldAt+435,seed,settle),
    frame(recordDuration,{opacity:1,transform:'scale(1)',filter:'blur(0px)'})
  ]);
  const dark={opacity:0,transform:'scale(.42)'};
  play(light,[
    frame(0,dark),frame(recordFoldAt+210,dark,'ease-in'),frame(recordFoldAt+490,{opacity:.83,transform:'scale(1.02)'},'ease-out'),
    frame(recordFoldAt+820,{opacity:0,transform:'scale(1.24)'}),frame(recordDuration,{opacity:0})
  ]);
  motion.onfinish=()=>{zeros.remove();light.remove();};
  return motion;
}

function enterHighlight(s) {
  if(s.animateRecord)s.recordMotion=animateHundredMillion(s.page.querySelector('.highlight-record'));
  riseForeground(s.stage,11,1040);
}
function drawHighlight(s,t) {
  drawBaySky(s,t);
  drawBaySurface(s,t-s.start);
}
function drawBaySky(s,t) {
  const f=s.fireworks;
  if(!f)return;
  if(reduce)return paintBayFireworks(f,1.93);
  if(!s.recordMotion)return paintBayFireworks(f,t-s.start);
  // 第一朵烟花在“亿”落定时绽放。开场与数字共用浏览器动画时间，之后回到可暂停的场景时钟。
  if(s.burstAt===undefined) {
    const remaining=(recordDuration-s.recordMotion.currentTime)/1000;
    if(remaining>0) {
      if(remaining<=f.shots[0].flight)paintBayFireworks(f,f.shots[0].time-remaining);
      return;
    }
    s.burstAt=t;
  }
  paintBayFireworks(f,f.shots[0].time+t-s.burstAt);
}
