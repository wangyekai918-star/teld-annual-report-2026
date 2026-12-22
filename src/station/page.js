// P3-A 沿用原型的年度平台口径，个人无订单时不展示个人充电量或减排量。
const stationData={usersWan:7290,terminalsWan:100,cities:366};
const stationReveal=[
  ['h1',35,64,760],['.intro',115,56,730],['.network',190,64,760],
  ['.number',275,80,800],['.coverage',365,68,775],['.station-actions',490,30,680]
];

function createStation(data,view) {
  if(view)return updateStationNumbers(view,data);
  const page=document.importNode($('#station').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img[data-src]')) {
    img.src=assets[img.dataset.src];
    img.draggable=false;
  }
  const s={kind:'station',page,stage:el('.stage'),world:el('.world'),num:el('.number .value'),
    copy:el('.station-copy'),actions:el('.station-actions')};
  s.stars=createStationSky(el('.station-stars'));
  s.coverage=el('.coverage');
  // 宿主可同步接管这两个动作。浏览器预览不启动充电，也不申请定位权限。
  function takeAction(action) {
    return page.dispatchEvent(new CustomEvent('bill-action',{bubbles:true,cancelable:true,detail:{action}}));
  }
  el('.charge').onclick=e=>{ if(!takeAction('charge'))e.preventDefault(); };
  el('.finish').onclick=()=>{ if(takeAction('finish'))show(0,-1); };
  return updateStationNumbers(s,data);
}
function updateStationNumbers(s,data){
  const el=selector=>s.page.querySelector(selector);
  s.counters=[billCounter(s.num,data.usersWan),billCounter(el('.terminals'),data.terminalsWan),
    billCounter(el('.cities'),data.cities)];
  // 用终值预留两处数字的宽度，计数过程中不再测量。
  s.coverageEm=s.counters[1].em+s.counters[2].em;
  for(const field of s.counters)setDigits(field.element,field.value);
  return s;
}

// 站棚和车位以 1024 × 2218 的原画定位。只在进入和视口变化时调整两层的高度位置。
function sizeStation(s) {
  const px=W/1024;
  const row=s.coverage;
  row.style.removeProperty('--coverage-size');
  const extra=row.scrollWidth-row.clientWidth;
  if(extra>0){
    const size=parseFloat(getComputedStyle(row.querySelector('.value')).fontSize);
    row.style.setProperty('--coverage-size',(size-(extra+2)/s.coverageEm)+'px');
  }
  const copyBottom=s.copy.offsetTop+s.copy.offsetHeight;
  // 车位下缘 y=1744，按按钮实际位置保留空隙。短屏优先裁掉近景空路面。
  const gap=clamp((H-1.62*W)*.12+.032*W,.032*W,.095*W);
  const top=Math.max(H-2218*px,s.actions.offsetTop-gap-1744*px);
  // 楼顶 y=828。必要时让天际线下移到站棚后面，不缩放图层。
  const shift=Math.max(0,copyBottom+.042*W-(top+828*px));
  sizeStationSky(s,copyBottom,top+1136*px);
  s.stage.style.top=top+'px';
  s.stage.style.setProperty('--city-y',shift+'px');
}

// 每片留白只复用两颗星。选位时避开上一处位置和同一片中的另一颗星。
// 坐标都相对所在的留白区，屏幕改变时仍能避开文案、调试入口、楼顶和站棚。
function createStationSky(container) {
  const zones=[
    // 左、右、上、下（%），区域高度相对画面宽度的近似值
    [6,83,24,76,.14],
    [64,93,46,80,.54],
    [38,68,13,76,.26]
  ];
  return zones.map(([left,right,top,bottom,aspect],i)=>{
    const layer=document.createElement('div');
    const positions=[];
    function scatter(star,j) {
      let x,y;
      for(let n=0;n<16;n++) {
        x=rand(left,right);
        y=rand(top,bottom);
        if(positions.every(p=>Math.hypot(x-p.x,(y-p.y)*aspect)>10))break;
      }
      positions[j]={x,y};
      star.style.left=x+'%';
      star.style.top=y+'%';
    }
    // 只有一轮完全熄灭后才换位。浏览器负责插值，无需定时器或逐帧绘制。
    function shine(star,j,first=false) {
      scatter(star,j);
      const pin=star.classList.contains('pin');
      const size=pin ? rand(1.45,2.1) : rand(7.4,11.5);
      star.style.setProperty('--size',size+'px');
      if(reduce)return;
      if(!star.animate) { star.style.opacity=pin ? 1 : .74; return; }

      // 淡入和淡出各自抽取快慢，清晰星点和柔光星点都可以缓亮、快灭或反过来。
      // 首轮从全暗开始慢慢亮起，之后继续随机快慢闪烁。
      const rise=first ? rand(1100,1450) : (Math.random()<.45 ? rand(320,610) : rand(940,1650));
      const fall=Math.random()<.38 ? rand(430,740) : rand(1050,1840);
      const hold=rand(360,860);
      const rest=rand(740,1380);
      const duration=rise+hold+fall;
      const peak=pin ? 1 : rand(.77,.95);
      const delay=first ? (j===0 ? rand(140,360) : rand(540,1720)) : rest;
      const glow=star.animate([
        {opacity:0,easing:'ease-in-out'},
        {opacity:peak,offset:rise/duration,easing:'ease-in-out'},
        {opacity:peak*.91,offset:(rise+hold)/duration,easing:'ease-in-out'},
        {opacity:0}
      ],{id:'station-twinkle',duration,delay,fill:'backwards'});
      glow.onfinish=()=>{
        if(star.isConnected && state?.stars?.[i]===layer)shine(star,j);
      };
    }
    for(let j=0;j<2;j++) {
      const star=document.createElement('i');
      if(j===i%2)star.className='pin';
      layer.append(star);
      shine(star,j,true);
    }
    if(i<2) {
      const meteor=document.createElement('span');
      meteor.className='meteor';
      meteor.append(document.createElement('b'));
      layer.append(meteor);
    }
    container.append(layer);
    return layer;
  });
}

// 流星的终点分别在标题上方、主数字右边，尾部始终沿轨迹方向。
function sizeStationSky(s,copyBottom,roofY) {
  const margin=s.copy.offsetTop;
  const height=s.copy.offsetHeight;
  const [above,side,gap]=s.stars;
  above.style.height=margin+'px';
  side.style.top=margin+'px';
  side.style.height=height+'px';
  gap.style.top=copyBottom+'px';
  gap.style.height=Math.max(0,roofY-copyBottom)+'px';
  gap.hidden=roofY-copyBottom<.15*W;
  function path(layer,dx,dy) {
    layer.style.setProperty('--angle',-Math.atan2(dy,dx)+'rad');
    layer.style.setProperty('--travel',Math.hypot(dx,dy)+'px');
  }
  path(above,.28*W,.62*margin);
  path(side,.33*W,.34*height);
}
