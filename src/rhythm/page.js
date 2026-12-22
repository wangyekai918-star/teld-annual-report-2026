// 统计时段沿用原型，四个主题只控制插画、光线与字色。跨日按起始小时选图。
const rhythmPeriods=[
  {id:'dawn', start:6, end:9, sky:'#dbf8e9', sample:[6,9,16]},
  {id:'day', start:9, end:16, sky:'#c0edff', sample:[12,16,12]},
  {id:'dusk', start:16, end:21, sky:'#ffe2d8', sample:[18,21,42]},
  {id:'night', start:21, end:6, sky:'#151b58', sample:[23,6,11]}
];
const rhythmTheme=hour=>rhythmPeriods.find(p=>p.start<=hour && hour<p.end)||rhythmPeriods[3];
const rhythmHour=n=>String(n).padStart(2,'0');
function rhythmRange(start,end) {
  return rhythmHour(start)+':00–'+rhythmHour(end)+':00';
}
function makeRhythmPreview(params) {
  // 青岛公开站名，排名仅作示例。切换时段时沿用同一组常去电站。
  const names=['青岛乐客城充电站','青岛城阳北岸壹中心中联运动公园充电站','青岛凯丰国际B区公共站'];
  // 长站名场景使用公开名录里的完整名称，由文本框按可用宽度自然换行。
  const longNames=[
    '特来电充电站（青岛城阳北岸壹中心中联运动公园充电站）',
    '特来电充电站（青岛中金福机动车检测中心二期充电站）',
    '特来电充电站（青岛中国科学院声学研究所北海研究站）'
  ];
  const requested=rhythmPeriods.find(t=>t.id===params.get('period')) || rhythmPeriods[2];
  const count=params.get('stations');
  return {
    scenes:rhythmPeriods.map(t=>rhythmRange(t.start,t.end)),
    selected:rhythmPeriods.indexOf(requested),
    stationCount:count==='one'||count==='1'?1:count==='two'||count==='2'?2:3,
    stations(long) {
      return (long?longNames:names).slice(0,this.stationCount);
    },
    countControl(){
      return debugStepper('电站',this.stationCount,1,3,count=>{
        this.stationCount=count;
        setRhythmStations(state.page,this.stations(longPreview));
        sizeRhythm(state);
      });
    },
    create(i=this.selected,long=false,view) {
      const [from,to,percent]=rhythmPeriods[i].sample;
      const annual=annualPreviewData(long);
      const previewMonth=monthlyPreview.joinMonth || 1;
      const days=(Date.UTC(2027,0,1)-Date.UTC(2026,previewMonth-1,1))/86400000;
      return createRhythm({
        from,to,percent,
        every:Math.max(1,Math.round(days/annual.count)),
        times:Math.max(1,Math.round(annual.count/days)),
        kwh:annual.kwh/annual.count,
        stations:this.stations(long)
      },view);
    }
  };
}

const rhythmReveal=[
  ['.rhythm-intro',35,54,735],['.rhythm-peak',108,66,760],['.rhythm-average',178,57,755],
  ['.rhythm-places h2',252,49,745],['.rhythm-places li:nth-child(1)',310,44,740],
  ['.rhythm-places li:nth-child(2)',363,44,740],['.rhythm-places li:nth-child(3)',416,44,740]
];

function setRhythmStations(page,stations) {
  const names=stations.filter(Boolean).slice(0,3);
  const section=page.querySelector('.rhythm-places'),list=section.querySelector('ol');
  section.hidden=!names.length;
  while(list.children.length>names.length)list.lastElementChild.remove();
  names.forEach((name,i)=>{
    const item=list.children[i]||document.createElement('li');
    if(!item.parentNode)list.append(item);
    const title=item.querySelector('span')||document.createElement('span');
    if(names.length===1)item.querySelector('b')?.remove();
    else if(!item.querySelector('b')) {
      const rank=document.createElement('b');
      rank.textContent=String(i+1).padStart(2,'0');
      rank.setAttribute('aria-hidden','true');
      item.prepend(rank);
    }
    // 保留已有行及其入场动画，切换长短时只替换站名。
    if(title.getAttribute('aria-label')===name)return;
    title.replaceChildren();
    // 城市、地标和场地词组尽量整词换行。未命中的片段允许按字断开。
    title.setAttribute('aria-label',name);
    const tokens=name.split(/((?:公共|超级|快速)?(?:充换电站|充电站|快充站|超充站)|地下停车场|停车场|新能源|汽车|产业园|服务区|会展中心|检测中心|运动公园|文化艺术中心|中联|研究所|研究站|北海|[一二三四]期|[东西南北]广场|广场|[东西南北]区|[东西南北]门)/u);
    tokens.forEach((part,j)=>{
      if(j%2===0){title.append(part);return;}
      const word=document.createElement('span');
      word.className='station-word';
      word.textContent=part;
      title.append(word);
    });
    if(!title.parentNode)item.append(title);
  });
}

function createRhythm(data,view) {
  if(view)return updateRhythmData(view,data);
  const page=document.importNode($('#rhythm').content.firstElementChild,true);
  const el=sel=>page.querySelector(sel);
  const theme=rhythmTheme(data.from);
  page.dataset.period=theme.id;
  const key='rhythm-'+theme.id;
  const world=el('.world');
  world.src=assets[key];
  el('.rhythm-orbit').src=assets[key+'-orbit'];
  el('.rhythm-haze').src=assets[key+'-haze'];
  el('.rhythm-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  const times=page.querySelectorAll('time');
  [data.from,data.to].forEach((h,i)=>{
    const time=times[i];
    time.dateTime=rhythmHour(h)+':00';
    time.append(rhythmHour(h),document.createElement('i'),'00');
    time.setAttribute('aria-label',time.dateTime);
  });
  const peak=el('.rhythm-peak');
  peak.setAttribute('aria-label',rhythmRange(data.from,data.to)+' 充电');
  const sky=el('.rhythm-sky');
  if(theme.id==='night')addRhythmStars(sky);
  if(!reduce && (theme.id==='dawn'||theme.id==='dusk')) {
    const birds=document.createElement('div');
    birds.className='rhythm-flock';
    for(let n=0;n<3;n++) {
      const bird=document.createElement('i');
      bird.className='rhythm-bird';
      birds.append(bird);
    }
    sky.append(birds);
  }
  // 与场景底图共用 1000 × 1000 坐标，灯口、充电口和水纹按原图位置落点。
  const lamps=el('.rhythm-lights');
  if(['night','dusk'].includes(theme.id)) {
    for(const [i,[x,y]] of [[474.4,485.8],[694.6,494]].entries()) {
      const lamp=document.createElement('i');
      lamp.style.left=x/10+'%';
      lamp.style.top=y/10+'%';
      lamp.style.animationDelay=(.67+i*.15)+'s';
      lamps.append(lamp);
    }
  }
  // 倒影只在左侧水面和两个桩之间移动。
  for(const [i,[x,y]] of [[222,597],[249,583],[280,601],[481,587],[516,603],[538,583]].entries()) {
    const glint=document.createElement('i');
    glint.style.left=x/10+'%';
    glint.style.top=y/10+'%';
    glint.style.animationDelay=(-1.37*i)+'s';
    el('.rhythm-river').append(glint);
  }
  return updateRhythmData({kind:'rhythm',themeColor:theme.sky,page,world,peak,copy:el('.rhythm-copy'),
    average:el('.rhythm-average'),sky},data);
}
function updateRhythmData(s,data) {
  setRhythmStations(s.page,data.stations);
  const el=selector=>s.page.querySelector(selector);
  const counters=[billCounter(el('.ratio'),data.percent),billAmountCounter(el('.energy'),data.kwh)];
  const freq=el('.frequency');
  freq.replaceChildren();
  function addFigure(n,unitText) {
    const field=document.createElement('span'),value=document.createElement('b'),unitTag=document.createElement('span');
    field.className='rhythm-figure';value.className='value';unitTag.textContent=unitText;
    field.append(value,unitTag);freq.append(field);
    setDigits(value,n,0);
  }
  if(data.every>1){freq.append('每');addFigure(data.every,'天');}
  else freq.append('每天');
  addFigure(data.times,'次');
  for(const {element,value} of counters)setDigits(element,value);

  s.counters=counters;
  return s;
}

function addRhythmStars(sky) {
  for(let i=0;i<5;i++) {
    const star=document.createElement('i');
    star.className='rhythm-star';
    if(i%2)star.classList.add('soft');
    sky.append(star);
    function light(first) {
      star.style.left=rand(4+i*18,18+i*18)+'%';
      star.style.top=rand(4,i>2?39:89)+'%';
      if(reduce)return;
      const t=rand(.23,.58);
      const animation=star.animate([{opacity:0},{opacity:1,offset:t},{opacity:0}],{
        duration:rand(1350,3300),delay:first?rand(400,1800):rand(550,2300),fill:'backwards',easing:'ease-in-out'
      });
      animation.onfinish=()=>{if(star.isConnected && state?.sky===sky)light(false);};
    }
    light(true);
  }
}

function sizeRhythm(s) {
  const {page,copy,peak,average,sky}=s;
  page.style.removeProperty('--time-size');
  page.style.removeProperty('--average-size');
  page.classList.remove('tight-stations','limited-stations');
  page.style.removeProperty('--station-lines');
  // 使用终值测量，短屏及跨日只有整行超宽时才缩小字号。
  for(const [row,prop] of [[peak,'--time-size'],[average,'--average-size']]) {
    if(row.scrollWidth>row.clientWidth) {
      const size=parseFloat(getComputedStyle(row).fontSize);
      page.style.setProperty(prop,size*(row.clientWidth-4)/row.scrollWidth+'px');
    }
  }
  const end=()=>copy.offsetTop+copy.offsetHeight;
  if(end()>H-W*.91)page.classList.add('tight-stations');
  // 仅在三个长名称挤到插画时限制行数，先试三行，再收至两行。
  for(const cap of [3,2]) {
    if(end()<=H-W*.63)break;
    page.classList.add('limited-stations');
    page.style.setProperty('--station-lines',cap);
  }
  // 只裁近处的路面，车棚、车和充电线始终以同一比例呈现。
  const crop=clamp(end()+W*.95-H,0,W*.16);
  page.style.setProperty('--street-crop',crop+'px');
  const top=end()+W*.032;
  const h=H+crop-W*.69-top;
  sky.style.top=top+'px';
  sky.style.height=Math.max(0,h)+'px';
  sky.style.setProperty('--air',Math.min(1,Math.max(.5,h/(W*.31))));
  sky.hidden=h<.152*W;
  const flock=sky.querySelector('.rhythm-flock');
  if(flock)flock.hidden=h<.33*W;
}

function enterRhythm(s) {
  riseForeground(s.page.querySelector('.rhythm-street'),10,1060);
}
