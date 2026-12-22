// 共用同一张高清章图。开合以勋章图本身的可视边界为准，不使用整格或固定行列坐标。
function personalityDialog(s) {
  const {q,ids,badgeButtons}=s;
  const dialog=q('.p9-detail'), deck=q('.p9-deck'), dots=q('.p9-dots');
  const left=q('.p9-prev'),right=q('.p9-next'),close=q('.p9-detail .p9-close');
  const info=q('.p9-details'),back=q('.p9-back');
  const count=ids.length,mod=x=>(x%count+count)%count;
  const items=[],pages=[];
  let selected=0,unit=1,step=0,offset=0,raf=0,drag=null,flight=null,phase='closed';
  const can=d=>count>1&&(count>2||(selected+d>=0&&selected+d<count));
  const model=i=>personalityBadges[ids[i]-1];
  const source=i=>badgeButtons[i].querySelector('img');
  const shade=q('.p9-shade'),light=q('.p9-beams');
  function init(){
    if(items.length)return;
    ids.forEach((id,i)=>{
      const img=new Image();img.alt='';img.src=p9Image('medal'+id);img.draggable=false;
      deck.append(img);items.push(img);
      if(count>1){
        const b=p9Button('',()=>go(i));b.setAttribute('aria-label','第'+(i+1)+'枚，'+model(i).name);
        dots.append(b);pages.push(b);
      }
    });
    dots.hidden=count<2;
  }
  function describe(){
    const badge=model(selected);q('#p9-badge-name').textContent=badge.name;
    const text=q('#p9-rule');text.replaceChildren();
    badge.rule.forEach((line,k)=>{
      if(k)text.append(document.createElement('br'));
      line.split('*').forEach((piece,i)=>{
        if(i%2){const strong=document.createElement('b');strong.textContent=piece;text.append(strong)}
        else text.append(piece);
      });
    });
    pages.forEach((button,i)=>button.setAttribute('aria-current',i===selected));
    left.hidden=!can(-1);right.hidden=!can(1);
  }
  function paint(delta=0){
    offset=delta;
    items.forEach((node,i)=>{
      let p=i-selected+delta;
      if(count>2)p=mod(p+count/2)-count/2;
      const n=Math.abs(p),t=Math.min(1,n);
      node.hidden=n>=1.45;
      if(node.hidden)return;
      node.style.opacity=(1-t*.64)*Math.max(0,1-Math.max(0,n-1)*2.4);
      node.style.transform='translate3d('+(p*step)+'px,0,0) scale('+(1-.36*t)+')';
    });
  }
  function resize(){
    unit=Math.min(W/375,H/752);
    step=W*.5+14*unit;
    s.page.style.setProperty('--d',unit+'px');
    s.page.style.setProperty('--dy',(H-812*unit)/2+'px');
    if(!dialog.open)return;
    if(flight)flight.finish();
    cancelAnimationFrame(raf);drag=null;paint();
  }
  function go(index,dir){
    if(phase!=='open'||count<2)return;
    cancelAnimationFrame(raf);
    const next=mod(index),changed=next!==selected;
    let gap=dir??next-selected;
    if(count>2&&Math.abs(gap)>count/2)gap-=Math.sign(gap)*count;
    const start=gap+offset;
    if(changed){
      source(selected).style.visibility='';
      selected=next;source(selected).style.visibility='hidden';describe();
      if(!reduce){
        info.getAnimations().forEach(a=>a.cancel());
        info.animate([{opacity:.08,transform:'translateX('+Math.sign(gap)*13+'px)'},{opacity:1,transform:'none'}],
          {duration:240,easing:'ease-out'});
      }
    }
    if(reduce||Math.abs(start)<.001){paint();return}
    const begin=performance.now(),ms=180+Math.min(Math.abs(start),1.8)*155;
    function frame(t){
      const f=clamp((t-begin)/ms,0,1);
      paint(start*(1-f)**3);
      if(f<1)raf=requestAnimationFrame(frame);else raf=0;
    }
    paint(start);raf=requestAnimationFrame(frame);
  }
  // 弹窗开合及配套元素共用 1.2 倍速，左右滑动保持原有节奏。
  const transitionSpeed=1.2;
  function transitionTiming(duration,delay=0,easing='ease-out'){
    return {duration:duration/transitionSpeed,delay:delay/transitionSpeed,easing,fill:'both'};
  }
  function animateSurround(opening){
    const fade=(el,delay,duration,move=0)=>{
      if(el.hidden)return;
      const from={opacity:0},to={opacity:1};
      if(move){from.translate='0 '+move+'px';to.translate='0 0'}
      const ms=opening?duration:el===shade?390:Math.min(duration,220);
      el.animate(opening?[from,to]:[to,from],transitionTiming(ms,opening?delay:0));
    };
    fade(shade,0,340);fade(light,65,420);fade(info,190,330,14);fade(dots,250,250,8);fade(back,270,290,11);fade(close,110,200);
    items.forEach((el,i)=>{
      if(i===selected||el.hidden)return;
      const a={opacity:0},b={opacity:+el.style.opacity};
      el.animate(opening?[a,b]:[b,a],transitionTiming(opening?350:170,opening?155:0));
    });
  }
  function settle(){
    const returning=phase==='closing',finished=flight;
    flight=null;
    if(returning){
      source(selected).style.visibility='';
      dialog.close();phase='closed';
      badgeButtons[selected].focus({preventScroll:true});
      dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    }else{
      phase='open';
      dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    }
    finished?.cancel();
  }
  function fly(opening){
    // 换到另一排后，先把实际回落的勋章带入可见区域。
    if(!opening){
      const box=s.scroller.getBoundingClientRect(),dest=badgeButtons[selected].getBoundingClientRect();
      const bottom=box.top+p9VisibleHeight(s.scroller);
      if(dest.bottom>bottom)s.scroller.scrollTop+=dest.bottom-bottom+12;
      else if(dest.top<box.top)s.scroller.scrollTop+=dest.top-box.top-12;
    }
    if(reduce||!Element.prototype.animate){settle();return}
    const img=items[selected],a=source(selected).getBoundingClientRect(),b=img.getBoundingClientRect();
    // 滑动吸附未结束也能从当前位置收回。偏移量以未变换的轮播中心为原点。
    const anchor=deck.getBoundingClientRect(),cx=anchor.left+anchor.width/2,cy=anchor.top+anchor.height/2;
    const base=parseFloat(getComputedStyle(img).width);
    const x=a.left+a.width/2-cx,y=a.top+a.height/2-cy;
    const startX=b.left+b.width/2-cx,startY=b.top+b.height/2-cy;
    const ratio=a.width/base,large=b.width/base,sign=x>0?1:-1;
    const frames=Array.from({length:37},(_,k)=>{
      // 轻微转身后正面落定。位置与缩放共用连续曲线，端点直接使用两端 DOM 的位置。
      const t=k/36,p=opening?1-(1-t)**3:1-(t*t*(3-2*t));
      const arc=Math.sin(Math.PI*p);
      return {transform:'translate3d('+(x*(1-p)+startX*p-sign*arc*11)+'px,'+(y*(1-p)+startY*p-arc*14)+'px,0) perspective(820px) rotateY('+(sign*arc*47)+'deg) rotateZ('+(-sign*arc*8)+'deg) scale('+(ratio+(large-ratio)*p)+')'};
    });
    animateSurround(opening);
    flight=img.animate(frames,transitionTiming(opening?625:420,0,'linear'));
    const current=flight;
    // WebKit 在切到后台时可以推迟派发 finish 事件，完成态也通过 Promise 同步。
    const complete=()=>{if(flight===current && current.playState==='finished')settle()};
    current.onfinish=complete;
    current.finished.then(complete,()=>{});
  }
  function open(i){
    if(phase!=='closed')return;
    pointer=null;selected=i;phase='opening';init();describe();
    // 快速点击时先让入场的卡片和勋章落定，再读取真实起点。
    s.card.getAnimations({subtree:true}).forEach(a=>{if(a.effect.getTiming().iterations!==Infinity)a.finish()});
    dialog.showModal();paint();
    source(i).style.visibility='hidden';fly(true);
  }
  function exit(){
    if(phase==='closed'||phase==='closing')return;
    cancelAnimationFrame(raf);drag=null;
    if(flight&&phase==='opening'){
      phase='closing';
      for(const a of dialog.getAnimations({subtree:true}))a.reverse();
      return;
    }
    phase='closing';
    if(items[selected].hidden)paint();
    dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    fly(false);
  }
  close.onclick=back.onclick=exit;
  dialog.oncancel=e=>{e.preventDefault();exit()};
  left.onclick=()=>{if(can(-1))go(selected-1,-1)};
  right.onclick=()=>{if(can(1))go(selected+1,1)};
  dialog.onkeydown=e=>{
    const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
    if(d){e.preventDefault();if(can(d))go(selected+d,d)}
  };
  dialog.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||count<2||phase!=='open'||e.target.closest('.p9-close,.p9-back,.p9-dots'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,started:false};
  };
  dialog.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.started){
      if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
      if(Math.abs(dx)<Math.abs(dy)){drag=null;return}
      dialog.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);drag.started=true;drag.base=offset;
    }
    paint(clamp(drag.base+dx/step*(can(dx>0?-1:1)?1:.14),-1,1));
  };
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    const d=drag;drag=null;if(!d.started)return;
    const dx=e.clientX-d.x,dir=dx>0?-1:1,len=Math.abs(dx);
    const pass=e.type==='pointerup'&&can(dir)&&(len>step*.22||len>14&&len/Math.max(1,e.timeStamp-d.start)>.37);
    go(selected+(pass?dir:0),pass?dir:0);
  }
  dialog.onpointerup=release;dialog.onpointercancel=release;
  dialog.onlostpointercapture=e=>{if(e.target===dialog)release(e)};
  return {open,resize};
}
