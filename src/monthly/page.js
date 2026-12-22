// P4 常规示例。月电量与月花费是两个独立指标，合计对应 P3-B 的 2486 度和 1864.2 元。
const monthlySample=[
  [142,102.8],[90,63.6],[212,146],[165,121.8],[196,147.3],[234,162.5],
  [306,217.2],[480,432],[218,157.5],[193,129.4],[135,99.3],[115,84.8]
].map(([kwh,cost],i)=>({month:i+1,kwh,cost}));

// 预览时只把全年总数分给已注册、有充电的月份。注册前为空，零花费示例月保留数值 0。
function monthlyPreviewData(total,joinMonth=1,zeroMonth=null) {
  if(total===totalData&&joinMonth===1&&zeroMonth===null)return monthlySample;
  const basis={kwh:0,cost:0};
  for(const row of monthlySample) {
    if(row.month<joinMonth||row.month===zeroMonth)continue;
    basis.kwh+=Math.round(row.kwh*100);
    basis.cost+=Math.round(row.cost*100);
  }
  const weights={kwh:0,cost:0},last={kwh:0,cost:0};
  return monthlySample.map(({month,kwh,cost})=>{
    if(month<joinMonth)return {month,kwh:null,cost:null};
    if(month===zeroMonth)return {month,kwh:0,cost:0};
    function share(field,value) {
      weights[field]+=Math.round(value*100);
      const cumulative=Math.round(weights[field]*Number(total[field])*100/basis[field]);
      const part=(cumulative-last[field])/100;
      last[field]=cumulative;
      return part;
    }
    return {month,kwh:share('kwh',kwh),cost:share('cost',cost)};
  });
}

// 季节取决于充电量峰值月份。月份分组同时用于样例入口和正式页的配图选择。
const monthlySeasons=[
  {id:'spring',label:'春季 · 3～5月',months:[3,4,5],sample:4,sky:'#99e0d2',yarn:['bud','jade','coral'],
    note:'春风引路，繁花相送'},
  {id:'summer',label:'夏季 · 6～8月',months:[6,7,8],sample:8,sky:'#ffabb9',yarn:['leaf','iris','coral'],
    note:'沿着海岸线，遇见夏天'},
  {id:'autumn',label:'秋季 · 9～11月',months:[9,10,11],sample:10,sky:'#ffb46e',yarn:['butter','spice','maple'],
    note:'载着满窗秋色回家'},
  {id:'winter',label:'冬季 · 12、1、2月',months:[12,1,2],sample:12,sky:'#91b5f2',yarn:['ice','frost','coral'],
    note:'一路有雪，归途有灯'}
];
// 接口可能返回数字字符串。峰值和条长按原始数值计算，显示时才舍入。
const monthlyValue=(row,key)=>Number(formatBillNumber(row[key]));
const monthlyMax=(rows,key)=>rows.reduce((a,b)=>monthlyValue(a,key)>monthlyValue(b,key)?a:b);
const monthlySeason=month=>monthlySeasons.find(s=>s.months.includes(month));

// 只有已经注册且有消费的月份参与峰值调试，注册前的空值和 0 元示例始终留在原月。
function seasonSample(rows,theme) {
  const activeRows=rows.filter(row=>row.cost>0);
  if(!activeRows.length)return rows;
  const peak=monthlyMax(activeRows,'kwh');
  if(theme.months.includes(peak.month))return rows;
  const target=activeRows.find(row=>row.month===theme.sample) ||
               activeRows.find(row=>theme.months.includes(row.month));
  if(!target)return rows;
  const offset=activeRows.indexOf(peak)-activeRows.indexOf(target);
  let i=offset+activeRows.length;
  return rows.map(row=>row.cost>0
    ? {...activeRows[i++ % activeRows.length],month:row.month}
    : row);
}

// 0 表示注册满一年，1～12 表示本年注册，保留注册月份供调试和习惯节奏使用。
function makeMonthlyPreview(params) {
  const input=Number(params.get('joinMonth'));
  const initial=Number.isInteger(input)&&input>=1&&input<=12?input:0;
  let lastMonth=initial||2;
  let preferred=monthlySeasons.findIndex(theme=>theme.id===params.get('season'));
  const sample=(total,month)=>monthlyPreviewData(total,month||1,month?10:null);
  const preview={
    scenes:monthlySeasons.map(theme=>theme.label),
    register(month) {
      this.joinMonth=month;
      if(month)lastMonth=month;
      const rows=sample(totalData,month);
      this.available=monthlySeasons.map(theme=>rows.some(r=>r.cost>0&&theme.months.includes(r.month)));
      const natural=monthlySeason(monthlyMax(rows,'kwh').month);
      this.selected=this.available[preferred]?preferred:monthlySeasons.indexOf(natural);
    },
    create(i,long,view) {
      const rows=sample(annualPreviewData(long),this.joinMonth);
      return createMonthly(seasonSample(rows,monthlySeasons[i]),this.joinMonth,view);
    },
    renderOptions(panel,select) {
      const menu=document.createElement('div');
      menu.className='monthly-options';
      function group(name,labels,choose) {
        const box=document.createElement('div');
        box.setAttribute('role','group');
        box.setAttribute('aria-label',name);
        labels.forEach((label,i)=>{
          const button=document.createElement('button');
          button.type='button';button.textContent=label;
          button.onclick=()=>{choose(i);select()};
          box.append(button);
        });
        menu.append(box);
        return box;
      }
      const mode=group('注册时间',['注册满一年','本年内注册'],i=>this.register(i?lastMonth:0));
      const months=group('注册月份',Array.from({length:12},(_,i)=>(i+1)+'月'),i=>this.register(i+1));
      months.className='monthly-months';
      const seasons=group('充电峰值季节',this.scenes,i=>{
        this.selected=i;
        preferred=i;
      });
      const mark=(group,index)=>{
        Array.from(group.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      };
      mark(mode,this.joinMonth?1:0);
      months.hidden=!this.joinMonth;
      mark(months,this.joinMonth-1);
      mark(seasons,this.selected);
      Array.from(seasons.children).forEach((b,i)=>b.disabled=!this.available[i]);
      panel.append(menu);
    }
  };
  preview.register(initial);
  return preview;
}

function seasonArt(page,theme) {
  const sky=page.querySelector('.monthly-sky'),land=page.querySelector('.coast');
  const winter=theme.id==='winter';
  page.dataset.season=theme.id;
  page.style.setProperty('--paper',theme.sky);
  const prop=(parent,cls,name)=>{
    const img=document.createElement('img');
    img.className=cls;img.alt='';img.draggable=false;
    img.src=assets[name];parent.append(img);
    return img;
  };
  const world=land.querySelector('.world');
  world.src=assets[theme.id==='summer'?'summer-shore':theme.id+'-land'];
  world.draggable=false;
  if(theme.id==='summer') {
    prop(land,'monthly-tide','summer-tide');
    prop(land,'monthly-sail','summer-sail');
  }
  // 所有小物件都在金额图层之后，移动时不遮住金额和月份。
  // 云朵使用当季原生透明素材，春夏的太阳与云也是各自一体生成。
  if(theme.id==='summer'||theme.id==='spring') prop(sky,'monthly-sun',theme.id+'-sun');
  prop(sky,'monthly-wisp',theme.id+'-wisp');
  prop(sky,'monthly-cloud',theme.id+'-cloud');
  const particles=document.createElement('div');
  particles.className='sky-particles';
  if(theme.id!=='summer')land.append(particles);
  const flight=(name,x,y,w,period,offset,angle)=>{
    const obj=prop(sky,'monthly-float',name);
    obj.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;--tilt:'+angle+'deg;animation-duration:'+period+'s;animation-delay:-'+offset+'s';
  };
  if(theme.id==='spring') {
    flight('spring-bloom',79,40,10,8.8,3.1,-15);
    flight('spring-petal',71,17,3.4,7,1.4,42);
    flight('spring-petal',68,54,3.6,7.6,4.3,-18);
    flight('spring-petal',86,76,5,8.3,5,-10);
    for(let i=0;i<3;i++) prop(particles,'petal-fall petal-'+i,'spring-petal');
  } else if(theme.id==='autumn') {
    flight('autumn-maple',77,10,13,9.2,3,-28);
    flight('autumn-maple',69,45,6.7,8.3,4.5,31);
    flight('autumn-maple',92,41,5.7,7.8,1.9,63);
    for(let i=0;i<2;i++) prop(particles,'leaf-fall leaf-'+i,'autumn-maple');
    const glow=document.createElement('i');
    glow.className='lantern-glow';land.append(glow);
  } else if(winter) {
    flight('winter-flake',75,14,12.8,11,3.4,12);
    flight('winter-flake',91,45,5.8,9.4,2.6,0);
    flight('winter-flake',72,64,7,12,6.5,-21);
    for(let i=0;i<3;i++) prop(particles,'chimney-puff puff-'+i,'winter-wisp');
    const snowfall=document.createElement('div');snowfall.className='snowfall';
    sky.append(snowfall);
    for(let i=0;i<15;i++) {
      const flake=document.createElement('i');
      flake.style.cssText='left:'+((i*43+7*(i%4))%94)+'%;top:'+((i*53+2*(i%3))%93)+'%;--d:'+(2+i%4*.84)+'rem;animation-duration:'+(5.3+i%6*.95)+'s;animation-delay:-'+(i*.91+.5)+'s';
      snowfall.append(flake);
    }
  }
}

const monthlyReveal=[
  ['.monthly-title',45,38,700],['.monthly-lead',185,48,725],
  ['.monthly-peak',260,62,760],['.monthly-note',395,54,800]
];
function createMonthly(rows,joinMonth=0,view) {
  const page=view?.page??document.importNode($('#monthly').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  el('.monthly-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  // 条长和条内高亮看金额，左下文案单独求电量峰值。并列时取较晚的月份。
  const registered=rows.filter(row=>row.month>=joinMonth);
  const paid=monthlyMax(registered,'cost'),peak=monthlyMax(registered,'kwh');
  const theme=monthlySeason(peak.month);
  if(!view)seasonArt(page,theme);
  el('.monthly-note').textContent=theme.note;
  const chart=el('.monthly-bars');
  const num=el('.monthly-peak .value');
  const peakCounter=billAmountCounter(num,peak.kwh);
  const counters=[peakCounter];
  const highestCost=monthlyValue(paid,'cost');
  el('.monthly-lead b').textContent=peak.month;
  const bars=rows.map((entry,index)=>{
    const item=view?.bars[index].item??document.createElement('li');
    // 注册前没有金额字段、计数器和单位。注册后即使花费为 0 也显示金额。
    const prior=entry.month<joinMonth;
    const max=entry===paid && highestCost>0;
    item.className='monthly-row'+(prior?' before-join':max?' high':'');
    const texture=prior?'ice':theme.yarn[max?2:index%2];
    const price=prior?'':'<span class="monthly-price"><span class="value"></span>元</span>';
    if(!view)item.innerHTML='<div class="monthly-strip" aria-hidden="true"><canvas class="monthly-felt"></canvas>'+price+'</div>'+
      '<span class="monthly-name" aria-hidden="true"></span>';
    const strip=view?.bars[index].strip??item.firstElementChild;
    const felt=billLoader.bitmap('felt-'+texture);
    const label=item.lastElementChild;
    label.textContent=entry.month+'月';
    const value=strip.querySelector('.value');
    const cost=prior?null:billAmountCounter(value,entry.cost);
    if(cost)counters.push(cost);
    item.setAttribute('aria-label',entry.month+'月'+(prior?'尚未注册':'充电花费'+cost.value+'元'));
    if(!view)chart.append(item);
    const ratio=!prior&&highestCost>0?monthlyValue(entry,'cost')/highestCost:0;
    return {item,strip,label,value,felt,prior,ratio,em:cost?.em??0};
  });
  // 只在灰条结束处标注。1 月没有灰条，注册当月即使为 0 元也不后移。
  const startIndex=bars.findIndex(bar=>!bar.prior);
  let meet=view?.meet??null;
  if(startIndex>0) {
    const start=bars[startIndex].item;
    if(!meet){
      meet=document.importNode($('#monthly-meet').content.firstElementChild,true);
      start.prepend(meet);
    }
    start.setAttribute('aria-label',start.getAttribute('aria-label')+'，初次相遇');
  }
  const s=view??{kind:'monthly',page,themeColor:theme.sky,world:el('.world'),num,meet,startIndex,
    peakUnit:num.nextElementSibling,copy:el('.monthly-copy')};
  return Object.assign(s,{bars,counters,peakWidth:peakCounter.em});
}

// Safari 在新建的多张相同图片上可能延迟首次绘制。用已解码的原图在
// 入场前一次性画好圆条，仅保留屏幕内的部分。动画期间只移动外层，不逐帧重绘。
function paintMonthlyFelt(bar,width,height) {
  const source=bar.felt,canvas=bar.strip.firstElementChild;
  const h=source.naturalHeight,w=Math.ceil((width+3)*h/height);
  if(canvas.dataset.painted===String(w))return;
  canvas.height=h;
  canvas.width=w;
  const ctx=canvas.getContext('2d');
  if(!ctx) {
    // 极低内存下仍可使用已预载的原图。
    const img=source.cloneNode();
    img.className='monthly-felt';img.alt='';img.decoding='sync';
    canvas.replaceWith(img);
    return;
  }
  const x=w-source.naturalWidth;
  if(x>0)ctx.drawImage(source,0,0,2,h,0,0,x,h);
  ctx.drawImage(source,x,0);
  canvas.dataset.painted=String(w);
}

function sizeMonthly(s) {
  // 375 稿的字号按账单实际宽度换算，短屏由 12 行的可用高度限制。
  const scale=W/375;
  const h=s.bars[0].item.parentElement.clientHeight/12;
  const stripHeight=s.bars[0].strip.getBoundingClientRect().height;
  // 可视区域偏矮时，把新增的行高留给文字上下的毛毡边缘。
  const priceSize=Math.min(20*scale,h*.555);
  const labelSize=Math.min(17*scale,h*.49);
  const unitSize=Math.min(14*scale,h*.43);
  const widest=Math.max(...s.bars.map(b=>b.em));
  // 统一给月份、金额和单位留出最小宽度，整组的剩余宽度仅由金额占比决定。
  const base=clamp((86*scale+unitSize+widest*priceSize)/W,.34,.54);
  const digitSize=Math.min(priceSize,(base*W-82*scale-unitSize)/widest);
  s.page.style.setProperty('--month-size',labelSize+'px');
  s.page.style.setProperty('--price-size',digitSize+'px');
  s.page.style.setProperty('--yuan-size',unitSize+'px');
  for(const b of s.bars) {
    // 0 元仅留月份和「0 元」的宽度，避免无花费的圆条看起来也有半屏长。
    const fraction=b.prior?82/375:b.ratio===0?120/375:base+(.933-base)*b.ratio;
    b.item.style.width=(100*fraction)+'%';
    if(b.strip.firstElementChild.tagName==='CANVAS' && stripHeight>0)
      paintMonthlyFelt(b,W*fraction,stripHeight);
  }
  // 375 宽时从左侧 20px 起排，数字和单位一并收在右侧花篮之前。
  const maxLine=W*.47;
  const u=clamp(maxLine/(s.peakWidth*2.4+2.4),16*unit,23*unit);
  s.peakUnit.style.fontSize=u+'px';
  s.num.style.setProperty('--fit',(maxLine-u*2-6*scale)/s.peakWidth+'px');
}

function enterMonthly(s) {
  // 只平移照片，圆头和羊毛纹理不伸缩。每行的金额与条端一同移动。
  const slide='cubic-bezier(.19,.72,.21,1)';
  s.bars.forEach(({strip,label},i)=>{
    const delay=85+i*37;
    strip.animate([{transform:'translate3d(calc(-100% - 24rem),0,0)'},{transform:'translate3d(0,0,0)'}],
      {duration:840,delay,easing:slide,fill:'backwards'});
    label.animate([{opacity:0,transform:'translate3d(-12px,0,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],
      {duration:300,delay:delay+120,easing:'ease-out',fill:'backwards'});
    strip.querySelector('.monthly-price')?.animate([{opacity:0},{opacity:1}],
      {duration:255,delay:delay+235,easing:'ease-in-out',fill:'backwards'});
    if(s.meet&&i===s.startIndex)enterMonthlyMeet(s.meet,delay+180);
  });
  riseForeground(s.page.querySelector('.coast'),13,1050);
}

// 笔画均为静态矢量。只对 HTML 外层做合成动画，避免 WebKit 每帧重绘 SVG。
// 遮罩和墨线以相同曲线反向平移，从右往左露出原位的箭头。
function enterMonthlyMeet(meet,begin) {
  const fade=[{opacity:0},{opacity:1}];
  meet.querySelectorAll('.meet-writing > span').forEach((letter,i)=>{
    letter.animate(fade,{duration:245,delay:begin+i*54,easing:'ease-out',fill:'backwards'});
  });
  const reveal={duration:320,delay:begin+140,easing:'cubic-bezier(.35,0,.58,1)',fill:'backwards'};
  for(const [name,x] of [['.meet-clip',100],['.meet-ink',-100]]){
    meet.querySelector(name).animate([
      {transform:'translate3d('+x+'%,0,0)'},{transform:'translate3d(0,0,0)'}
    ],reveal);
  }
  meet.querySelector('.meet-tip').animate(fade,{duration:125,delay:begin+415,easing:'ease-out',fill:'backwards'});
}
