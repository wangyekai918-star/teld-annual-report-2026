// 全部账单数值共用此入口。小数精度由业务指定，整数部分一律不分组。
function formatBillNumber(input, precision) {
  const raw=String(input).replace(/[,，\u202f\u00a0]/g,'');
  return precision===undefined ? raw : Number(raw).toFixed(precision);
}
// 所有金额（元）和电量（度）统一按十进制四舍五入，最多两位，不补零。
// 保留原始数据用于统计，格式化仅发生在展示前，不在动画逐帧调用 Intl。
const billAmountFormat=new Intl.NumberFormat('en-US',{
  useGrouping:false, minimumFractionDigits:0, maximumFractionDigits:2
});
function formatBillAmount(input) {
  const value=billAmountFormat.format(formatBillNumber(input));
  return value==='-0'?'0':value;
}
// 从左侧第一格填入。只有当数值位数变化时才增减格子，单位跟随当前宽度。
function setDigits(tag, input, precision) {
  const value=formatBillNumber(input, precision);
  if (value===tag.displayedNumber) return;
  tag.displayedNumber=value;
  while (tag.childElementCount>value.length) tag.lastElementChild.remove();
  for(let i=0;i<value.length;i++) {
    let cell=tag.children[i];
    if (!cell) { cell=document.createElement('span'); tag.append(cell); }
    const ch=value[i];
    const cls=ch>='0'&&ch<='9'?'digit':'mark';
    if(cell.className!==cls) cell.className=cls;
    if(cell.textContent!==ch) cell.textContent=ch;
  }
}

// 所有页面复用同一计时规则。文字淡入后起数，按真实时间运行，避免低帧率拉长时长。
const COUNT_DELAY_MS = 300;
const COUNT_DURATION_MS = 1000;
function billCounter(element, target, precision=0) {
  return counterFromValue(element,formatBillNumber(target,precision));
}
function billAmountCounter(element, target) {
  return counterFromValue(element,formatBillAmount(target));
}
// 排版、读屏和动画共用终值。按终值锁定小数位数，避免滚动结束时小数点和单位跳动。
function counterFromValue(element, value) {
  const precision=value.split('.')[1]?.length || 0;
  const scale=10**precision;
  const units=Number(value.replace('.',''));
  const em=[...value].reduce((w,ch)=>w+(ch==='.' ? .255 : .605),0);
  return {element,value,em,units,scale,precision};
}
// 每一列只绘制一次 0～9。动画由浏览器的 transform 时间轴播放，
// 不依赖草地/溪流的 requestAnimationFrame，也不需要每帧改文字或重排。
const COUNT_STEPS = 60;
function counterFrames({units,scale,precision}) {
  const frames=[];
  for(let k=0;k<=COUNT_STEPS;k++){
    const t=k/COUNT_STEPS;
    const n=k===COUNT_STEPS ? units : Math.trunc(units*(1-(1-t)**2));
    frames.push(formatBillNumber(n/scale,precision));
  }
  return frames;
}

function counterTrack(node,positions,animations,delay=COUNT_DELAY_MS) {
  const keys=[{offset:0,transform:positions[0]}];
  for(let i=1;i<positions.length;i++){
    if(positions[i]===positions[i-1]) continue;
    // 相邻两值间直接换字，不滚过中间的数字。使用线性 transform，
    // 避免部分 WebKit 版本把 steps() 留在主线程。
    const offset=i/COUNT_STEPS;
    keys.push({offset:offset-.000001,transform:positions[i-1]},
              {offset,transform:positions[i]});
  }
  if(keys.length===1) return;
  if(keys[keys.length-1].offset<1) keys.push({offset:1,transform:positions[COUNT_STEPS]});
  animations.push(node.animate(keys,{
    delay,duration:COUNT_DURATION_MS,easing:'linear',fill:'backwards'
  }));
}

function startCounters(s) {
  if(!s.counters?.length)return;
  const fields=s.counters;
  // 真实文字只写一次；读屏、静态预览和动画结束时都直接使用准确数值。
  for(const {element,value} of fields) {
    setDigits(element,value);
  }
  if(reduce||!Element.prototype.animate) { s.counters=null; return; }

  // 左对齐的天数、树木和 kg 与居中的电量，在位数增加时才推开单位。
  // 右对齐的明细保持单位和小数点位置不动。
  const plans=fields.map(field=>{
    const el=field.element, unitEl=el.nextElementSibling;
    const align=!unitEl || el.closest('[data-right-count]') ? 0 : el.parentElement.matches('.energy-line,[data-center-count]') ? .5 : 1;
    const box=el.firstElementChild.getBoundingClientRect();
    // 计数带在卡片的本地坐标内移动，去掉 getBoundingClientRect 含有的整卡缩放。
    const factor=s.counterScale||1;
    return {field,unitEl,shift:align*box.width/factor,pitch:Math.ceil(box.height/factor)+2};
  });
  const animations=[], strips=[], centerOffsets=new Map();
  const track=(el,frames)=>counterTrack(el,frames,animations,s.counterDelayMs);
  for(const {field,unitEl,shift,pitch} of plans) {
    const el=field.element,frames=counterFrames(field),len=el.childElementCount;
    if(shift && frames[0].length<len) {
      const move=frames.map(v=>'translate3d('+((v.length-len)*shift)+'px,0,0)');
      track(el,move);
      track(unitEl,move);
      // 一句话里有多个计数时，将实际减少的总宽度平分到左右两侧。
      const group=el.closest('[data-center-line]');
      if(group) {
        if(!centerOffsets.has(group))centerOffsets.set(group,frames.map(()=>0));
        const offsets=centerOffsets.get(group);
        frames.forEach((value,i)=>{ offsets[i]+=(len-value.length)*shift/2; });
      }
    }
    for(let col=0;col<len;col++) {
      const cell=el.children[col];
      if(!cell.classList.contains('digit'))continue;
      const values=frames.map(v=>v[col+v.length-len]??'');
      if(values.every(x=>x===values[0]))continue;
      // 第 0 行就是静态终值。其他字形按整像素单独定位，不累加多行排版的取整误差。
      const strip=document.createElement('span');
      strip.className='digit-strip';
      strip.append(cell.firstChild);
      const offsets=new Map([[strip.textContent,0],['',pitch]]);
      for(const digit of new Set(values)) {
        if(offsets.has(digit))continue;
        const row=document.createElement('span');
        row.setAttribute('aria-hidden','true');
        row.dataset.digit=digit;
        const y=(offsets.size-1)*pitch;
        row.style.top=y+'px';
        strip.append(row);
        offsets.set(digit,-y);
      }
      cell.append(strip);
      strips.push(strip);
      track(strip,values.map(v=>'translate3d(0,'+offsets.get(v)+'px,0)'));
    }
  }
  for(const [group,offsets] of centerOffsets) {
    track(group,offsets.map(x=>'translate3d('+x+'px,0,0)'));
  }
  if(!animations.length) { s.counters=null; return; }
  // 末帧位移为 0，结束后样式自动复原。即使回调延迟，也只清理屏外字形，保留可见文字。
  // 在计数尚未结束时调试数字长度，先结束这组位移，保留场景本身的动画。
  s.stopCounters=()=>{
    animations[0].onfinish=null;
    for(const a of animations)a.cancel();
    cleanup();
  };
  const cleanup=()=>{
    s.stopCounters=null;
    for(const strip of strips) {
      while(strip.lastElementChild)strip.lastElementChild.remove();
    }
    s.counters=null;
  };
  animations[0].onfinish=cleanup;
}
