// P9 只读展示数据，复用全局预览开关。
const p9Image=key=>assets['p9-'+key];
function p9Button(label,action) {
  const button=document.createElement('button');
  button.type='button';button.textContent=label;button.onclick=action;
  return button;
}
function makePersonalityPreview(params) {
  const selected=clamp(parseInt(params.get('type'),10)||1,1,16)-1;
  const all=personalityBadges.map((_,i)=>i+1);
  const requested=params.get('badges');
  // 旧链接指定的勋章优先展示。增减数量只在队尾操作，不打乱已显示的勋章。
  const seed=requested===null?personalityTypes[selected].badges:all.filter(n=>requested.split(',').includes(String(n)));
  const order=[...seed,...all.filter(id=>!seed.includes(id))];
  const count=Number.parseInt(params.get('badgeCount'),10);
  const defaultCount=requested===null?4:seed.length;
  const preview={
    scenes:personalityTypes.map(p=>p.name),selected,
    badgeCount:Number.isNaN(count)?defaultCount:clamp(count,0,all.length),
    get medals(){return order.slice(0,this.badgeCount)},
    create(index=this.selected,long=false,view){
      const data=annualPreviewData(long);
      // 人格卡额外覆盖八位次数的极限排版，不修改年度小票的样例。
      return createPersonality(index,this.medals,long?{...data,count:12345678}:data,view);
    },
    countControl(){
      return debugStepper('勋章',this.badgeCount,0,all.length,count=>{
        this.badgeCount=count;
        setPersonalityMedals(state,this.medals);
        sizePersonality(state);
        const card=state,buttons=card.badgeButtons,grid=card.q('.p9-badges');
        const ready=preparePageImages(grid);
        card.onOptionsClosed=async()=>{
          card.onOptionsClosed=null;
          if(!buttons.length||reduce)return;
          grid.style.opacity='0';
          grid.inert=true;
          await ready;
          if(state===card && card.badgeButtons===buttons)stampMedals(card,60);
        };
      });
    },
    renderOptions(panel,select){
      const menu=document.createElement('div');menu.className='p9-choices';
      let group=Math.floor(this.selected/4);
      function groupBox(label){
        const el=document.createElement('div');el.className='p9-choice-grid';
        el.setAttribute('role','group');el.setAttribute('aria-label',label);menu.append(el);return el;
      }
      const tabs=groupBox('人格分组'),types=groupBox('选择充电人格');
      const sync=()=>{
        Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===group));
        Array.from(types.children).forEach((b,i)=>{
          b.textContent=this.scenes[group*4+i];b.setAttribute('aria-pressed',group*4+i===this.selected);
        });
      };
      ['第一组','第二组','第三组','第四组'].forEach((label,i)=>{
        tabs.append(p9Button(label,()=>{group=i;sync()}));
        types.append(p9Button('',()=>{this.selected=group*4+i;select()}));
      });
      sync();panel.append(menu);
    }
  };
  return preview;
}
function createPersonality(index,ids,data,view) {
  if(view)return setPersonalityNumbers(view,data);
  const page=document.importNode($('#personality').content.firstElementChild,true);
  const q=selector=>page.querySelector(selector);
  const person=personalityTypes[index],tone=index%4,theme=personalityThemes[tone];
  const s={kind:'personality',page,q,theme,index,person,
    title:person.name,themeColor:theme.bg[0][1],reveal:[],layout:q('.p9-layout'),card:q('.p9-card'),scroller:q('.p9-scroll')};
  page.dataset.type=String(index+1);
  page.style.setProperty('--p9-bg','linear-gradient(180deg,'+theme.bg.map(([p,c])=>c+' '+p*100+'%').join(',')+')');
  for(const k of ['ink','accent','divider','label','number','unit','hi','lo','tail']) page.style.setProperty('--p9-'+k,theme[k]);
  q('.p9-body').style.background='linear-gradient('+theme.body[0]+','+theme.body[1]+' 43.4%,'+theme.body[2]+')';
  function picture(selector,key){
    for(const img of page.querySelectorAll(selector)){img.src=p9Image(key);img.draggable=false;img.dataset.key=key}
  }
  picture('.p9-roads','roads');picture('.p9-top','top'+tone);picture('.p9-cut','cut'+tone);
  picture('.p9-kicker','kicker'+tone);picture('.p9-title img','title'+(index+1));picture('.p9-hero','hero'+(index+1));
  picture('.p9-heading','awards'+tone);picture('.p9-brand','brand');
  picture('.p9-share img','share');picture('.p9-replay img','replay');
  picture('.p9-close img','close');picture('.p9-beams','spotlights');
  q('.p9-title img').alt=person.name;
  page.querySelectorAll('.p9-copy span').forEach((el,i)=>el.textContent=person.lines[i]);
  for(const [sel,key] of [['.p9-share','grain-pill'],['.p9-replay','grain-disc']]){
    q(sel).style.setProperty('--grain','url("'+p9Image(key)+'")');
  }
  setPersonalityNumbers(s,data);
  setPersonalityMedals(s,ids);
  enableCardScroll(s);
  const act=action=>page.dispatchEvent(new CustomEvent('bill-action',{bubbles:true,cancelable:true,detail:{action}}));
  q('.p9-replay').onclick=()=>{if(act('replay'))show(firstReport,-1)};
  return s;
}

function setPersonalityNumbers(s,data){
  const {page}=s;
  // 与 P3 复用格式化规则、计时和预估字宽。长值只改变两栏分配与字号。
  const values=[data.cost,data.kwh,data.count,data.saved];
  s.counters=Array.from(page.querySelectorAll('.p9-stats .value'),(el,i)=>
    i===2?billCounter(el,values[i]):billAmountCounter(el,values[i]));
  const maxEm=Math.max(...s.counters.slice(1).map(f=>f.em));
  const extra=clamp(Math.ceil(maxEm*14-53),0,38);
  page.style.setProperty('--p9-extra',extra+'px');
  page.style.setProperty('--p9-lead',Math.min(31,(123-extra*.52)/s.counters[0].em)+'px');
  page.style.setProperty('--p9-detail-size',Math.min(15,(53+extra)/maxEm)+'px');
  return s;
}
function setPersonalityMedals(s,ids){
  const {q,scroller}=s;
  if(s.checkMedalVisibility){
    scroller.removeEventListener('scroll',s.checkMedalVisibility);
    s.checkMedalVisibility=null;
  }
  s.ids=[...ids];
  s.rows=Math.ceil(ids.length/4);
  s.page.dataset.rows=s.rows;
  // 勋章详情按当前数量建立索引。调节数量时重置缩略图与详情，不打断卡片和数字动画。
  q('.p9-deck').querySelectorAll('img').forEach(img=>img.remove());
  q('.p9-dots').replaceChildren();
  q('.p9-awards').hidden=!ids.length;
  // 调试切换到零枚时，不再等待上一批勋章。
  if(!ids.length)q('.p9-actions').hidden=false;
  const grid=q('.p9-badges');
  grid.style.opacity='';
  grid.inert=false;
  grid.replaceChildren();
  s.badgeButtons=ids.map((id,i)=>{
    const label=personalityBadges[id-1].name;
    const b=p9Button('',()=>s.dialog.open(i));b.setAttribute('aria-haspopup','dialog');
    const img=new Image();img.alt='';img.draggable=false;img.dataset.key='medal'+id;img.src=p9Image(img.dataset.key);
    const text=document.createElement('span');text.textContent=label;
    b.append(img,text);grid.append(b);return b;
  });
  s.dialog=personalityDialog(s);
}

// 原生滚动会取消 pointer 事件。只有手指从顶部开始下拉，才允许回到会员页。
function enableCardScroll(s){
  let start=null;
  s.scroller.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&s.scroller.scrollTop<=0&&!e.target.closest('button')
      ?e.touches[0]:null;
  },{passive:true});
  s.scroller.addEventListener('touchcancel',()=>{start=null},{passive:true});
  s.scroller.addEventListener('touchend',e=>{
    const from=start;start=null;
    if(!from||state!==s||s.scroller.scrollTop>0||e.touches.length)return;
    const touch=e.changedTouches[0],dy=touch.clientY-from.clientY;
    if(dy>34&&dy>Math.abs(touch.clientX-from.clientX))change(-1);
  },{passive:true});
}

// 人格卡使用 375 宽的标准版式，屏幕高度只决定是否出现滚动。
function p9Geometry(rows,index){
  const full=rows===2;
  // 四套主题、所有勋章数量共用短挂绳和相同的标题位置。
  const strap=-28,heading=65,title=95;
  const copy=full?323:357;
  const heroTop=title+(full?(index===0?26:21):24);
  const heroSize=full?215:235;
  const stats=copy+88,badgeY=stats+75+(full?3:9);
  // 手写标题以原中心等比缩小，保留原来的勋章位置。
  const awardWidth=115.2*.8,awardHeight=28.8*.8;
  const end=rows?badgeY+34+rows*80+8:stats+96;
  return {strap,heading,title,copy,heroTop,heroSize,stats,badgeY,awardWidth,awardHeight,end};
}
function sizePersonality(s) {
  const scale=W/375;
  const g=p9Geometry(s.rows,s.index);
  s.page.style.setProperty('--p9-screen',scale+'px');
  // 票底至胶囊 8px，胶囊 24px，末尾留 12px 给固定操作栏。
  s.page.style.setProperty('--sheet-height',(g.end+8+24+12)*scale+'px');
  s.geometry=g;
  s.counterScale=scale;
  s.page.style.setProperty('--p9-scale',scale);
  s.layout.style.height=g.end+32+'px';
  const prop=(key,value)=>s.layout.style.setProperty('--'+key,value+'px');
  for(const key of ['strap','heading','title','copy','heroTop','heroSize','awardWidth','awardHeight','end'])prop(key,g[key]);
  prop('footGap',s.rows===2?3:9);
  prop('textInset',s.index===2?3:0);
  // 详情弹层独立适配，旋转屏幕时同步更新位置。
  s.dialog.resize();
  s.checkMedalVisibility?.();
}
// 按操作栏落位后的可视高度判断落章和详情回落，避免按钮移入时改变判断结果。
function p9VisibleHeight(scroller){
  return scroller.clientHeight-parseFloat(getComputedStyle(scroller).paddingBottom);
}
// 只变换章图，点击区域和下面的文字始终占据原来的位置。
function stampMedals(s,lead=520){
  const buttons=s.badgeButtons;
  if(!buttons.length||reduce)return;
  const grid=s.q('.p9-badges'),actions=s.q('.p9-actions');
  // 节拍、下落和收稳同步放慢，文字淡入和详情开合独立计时。
  const rate=.7,beat=160/rate,fall=150/rate,settle=110/rate,duration=fall+settle;
  const impact=fall/duration;
  const tilt=[-8,6,-5,8,5,-7,7,-5];
  function play(delay,waitForMedals){
    if(waitForMedals){
      actions.getAnimations().forEach(a=>a.cancel());
      actions.hidden=true;
    }
    grid.style.opacity='';
    grid.inert=false;
    const namesAt=delay+(buttons.length-1)*beat+duration;
    const finished=[];
    buttons.forEach((button,i)=>{
      const img=button.querySelector('img'),label=button.querySelector('span');
      // 等待时只禁用点击，不切换 visibility。让章图在首帧就能参与合成。
      button.inert=true;
      // 投影取自同一张图的透明轮廓，只在章面显现后、接近落点时加深。
      const stamp=img.animate([
        {offset:0,opacity:0,filter:'none',transform:'translateY(-5px) rotate('+tilt[i]+'deg) scale(2.18)'},
        {offset:.22,opacity:1,filter:'none',transform:'translateY(-4px) rotate('+tilt[i]*.88+'deg) scale(2.04)',easing:'cubic-bezier(.36,.06,.74,.4)'},
        {offset:impact,opacity:1,filter:'drop-shadow(0 3px 3px rgba(25,33,64,.22))',transform:'translateY(2px) rotate(0deg) scale(.93)',easing:'cubic-bezier(.12,.65,.25,1)'},
        {offset:.79,opacity:1,filter:'drop-shadow(0 2px 2px rgba(25,33,64,.07))',transform:'translateY(-.5px) rotate(0deg) scale(1.025)',easing:'ease-out'},
        {offset:1,opacity:1,filter:'none',transform:'none'}
      ],{id:'medal-stamp',delay:delay+i*beat,duration,fill:'backwards'});
      stamp.onfinish=()=>{button.inert=false};
      const name=label.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
        {delay:namesAt,duration:225,easing:'cubic-bezier(.18,.78,.28,1)',fill:'backwards'});
      finished.push(stamp.finished,name.finished);
    });
    // 只等当前这批章图和名称，用户切换人格或勋章数量后忽略旧回调。
    Promise.allSettled(finished).then(()=>{
      if(waitForMedals && state===s && s.badgeButtons===buttons)s.showActions();
    });
  }
  // 短屏若连第一枚章都看不到，滚到勋章区时再开始。
  const visible=()=>s.scroller.scrollTop+p9VisibleHeight(s.scroller)>=(s.geometry.badgeY+34+26)*s.counterScale;
  if(visible()){play(lead,true);return}
  // 屏外的勋章不阻塞按钮。调试时上一批可能还未播放完。
  if(actions.hidden)s.showActions();
  grid.style.opacity='0';
  grid.inert=true;
  s.checkMedalVisibility=()=>{
    if(!visible())return;
    s.scroller.removeEventListener('scroll',s.checkMedalVisibility);
    s.checkMedalVisibility=null;
    // 若用户很快滑到勋章区，按钮还未开始显现，则等落章结束。已显示的按钮保持原位。
    const waiting=actions.getAnimations().some(a=>a.currentTime<a.effect.getTiming().delay);
    play(40,waiting);
  };
  s.scroller.addEventListener('scroll',s.checkMedalVisibility,{passive:true});
}
function enterPersonality(s) {
  const ease='cubic-bezier(.18,.79,.22,1)';
  const appear=(el,delay,dy,ms,angle=0)=>{
    if(!el)return;
    el.animate([{opacity:0,transform:'translateY('+dy+'px) rotate('+angle+'deg)'},{opacity:1,transform:'none'}],
      {delay,duration:ms,easing:ease,fill:'backwards'});
  };
  appear(s.card,20,-36,700,-1.9);
  appear(s.q('.p9-kicker'),100,12,480);
  appear(s.q('.p9-title'),140,24,590);
  appear(s.q('.p9-hero'),230,40,720,-6);
  appear(s.q('.p9-copy'),320,16,490);
  appear(s.q('.p9-stats'),390,16,540);
  appear(s.q('.p9-heading'),440,13,480);
  appear(s.q('.p9-brand'),590,10,460);
  s.showActions=(delay=0)=>{
    const actions=s.q('.p9-actions');
    actions.hidden=false;
    // 整栏从屏幕外上移。按钮进入画面时底色已经实显，避免胶囊文字透过按钮。
    actions.animate([
      {transform:'translateY(100%)',opacity:0},
      {offset:.2,opacity:1},
      {transform:'none',opacity:1}
    ],{delay,duration:510,easing:ease,fill:'backwards'});
  };
  stampMedals(s);
  if(!s.q('.p9-actions').hidden)s.showActions(580);
}
