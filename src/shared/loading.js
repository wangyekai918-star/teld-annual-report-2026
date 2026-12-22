// 封面阶段只准备固定的加载页画面。百分比与上下浮动互不驱动。
function createLoadingView(panel){
  const label=panel.querySelector('p'),message=label.textContent;
  const retry=panel.querySelector('button'),meter=panel.querySelector('[role=progressbar]');
  const number=meter.querySelector('span');
  let shown=0,target=0,frame=0,last=0;
  function warmup(packet){
    // 隐藏时提前解码，动画仅在加载页可见时启动。字体失败时保留系统回退。
    const images=Array.from(panel.querySelectorAll('[data-art]'),img=>{
      img.src=packet[img.dataset.art];
      return img.decode?.();
    });
    const grain=new Image();
    grain.src=packet.grain;
    panel.style.setProperty('--sky-grain','url("'+packet.grain+'")');
    Promise.allSettled([...images,grain.decode?.()]);
    // WebKit 在解析内联样式时可能还找不到隐藏元素的字库，等第一帧直接加载对应字形文件。
    requestAnimationFrame(()=>{
      const faces=Array.from(document.fonts).filter(face=>face.family==='num'||face.family==='LoadingMiSans');
      Promise.allSettled(faces.map(face=>face.load()));
    });
  }
  warmup(/* LOADING ART */);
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
  return {advance,start,finish,leave,fail,retry};
}
