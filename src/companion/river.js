// P2 的溪流只用一块 268 × 128 的透明画布。坐标与行李箱 1024 × 1536 的原画一致。
// 河岸、桥墩、石块和下沿包边由同一条裁剪路径挡住。
const creekClip = 'M425 948 Q427 941 432 940 Q439 947 446 944 Q460 955 484 954 '+
  'L504 960 Q516 965 525 966 L524 978 Q498 978 489 1000 '+
  'Q499 1006 514 1005 L512 1013 Q528 1020 558 1021 L558 1024 '+
  'Q578 1029 598 1031 L590 1049 L594 1056 L455 1056 '+
  'Q450 1045 424 1047 Q410 1024 367 1027 L354 1007 '+
  'Q371 1007 382 997 L411 994 Q420 990 419 983 '+
  'Q452 981 454 974 Q451 957 425 952 Z';

// 各断面从左到右的水流位置。桥下收拢，绕过两侧石块，在前景逐渐铺开。
const creekSections = [
  [940,426,430,434], [949,434,443,453], [959,453,470,496],
  [971,461,491,518], [981,436,476,504], [994,414,450,487],
  [1005,379,432,479], [1015,381,444,500], [1027,407,479,540],
  [1037,432,511,572], [1048,465,528,580], [1064,481,511,554]
];
function creekLane(k) {
  // 预采样三次样条，记录位置和法线。后续每帧直接查表，中心流速稍高。
  const n=256, lane=new Float32Array((n+1)*4);
  const cubic=(a,b,c,d,t)=>b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)));
  const path=creekSections.map(([y,l,m,r])=>[k<0?lerp(m,l,-k):lerp(m,r,k),y]);
  for(let i=0;i<=n;i++) {
    const p=i/n*(path.length-1), j=Math.min(path.length-2,Math.floor(p));
    const a=path[Math.max(0,j-1)],b=path[j],c=path[j+1],d=path[Math.min(path.length-1,j+2)];
    for(let q=0;q<2;q++) lane[4*i+q]=cubic(a[q],b[q],c[q],d[q],p-j);
  }
  for(let i=0;i<=n;i++) {
    const a=Math.max(0,i-1)*4,b=Math.min(n,i+1)*4;
    const dx=lane[b]-lane[a],dy=lane[b+1]-lane[a+1],len=Math.hypot(dx,dy)||1;
    lane[i*4+2]=-dy/len;
    lane[i*4+3]=dx/len;
  }
  return lane;
}
const rockRipples=[[439,975,12,0],[506,999,13,.46],[536,1009,16,.81],[390,1030,16,.29]];
function createRiver(canvas) {
  if (reduce) return null;
  const ctx=canvas.getContext('2d');
  if(!ctx) return null;
  ctx.translate(-342,-932);
  const outline=new Path2D(creekClip);
  const lanes=[];
  for(let i=0;i<14;i++){
    const k=(i-6.5)/7,phase=(i*.618034+.12)%1;
    lanes.push({line:creekLane(k),phase,speed:.34-.08*k*k+.022*sin(i*2.4),size:1.5+1.5*cos(i*1.8)**2});
  }
  // 中间的水面略微压低静止白纹，给移动中的波峰留出明暗差。
  const tint=ctx.createRadialGradient(473,1008,4,473,1008,97);
  tint.addColorStop(0,'rgba(5,171,185,.22)');
  tint.addColorStop(1,'rgba(5,171,185,0)');
  return {ctx,lanes,tint,outline};
}

// 以水面的切线和法线构造两端渐细的波纹。水纹向近处变宽，避免整层纹理平移。
function currentRibbon(g,line,q,span,width,phase){
  g.beginPath();
  for(let j=0;j<2;j++){
    for(let i=0;i<=12;i++){
      const u=j?1-i/12:i/12;
      const p=clamp(q+span*(u-.5),0,.99999)*256, idx=Math.floor(p)*4, f=p%1;
      const x=lerp(line[idx],line[idx+4],f),y=lerp(line[idx+1],line[idx+5],f);
      const shape=4*u*(1-u);
      const h=(j?1:-1)*width*shape*(.68+.45*u+.16*sin(phase+u*9))+.95*sin(phase+u*4);
      g.lineTo(x+h*line[idx+2],y+h*line[idx+3]);
    }
  }
  g.closePath();
  g.fill();
}
// 只缩放溪水自己的时间，流线、浮沫和回波保持同步。
const creekTimeScale=.8;
function drawRiver(river,elapsed) {
  if(!river)return;
  const t=elapsed*creekTimeScale;
  const {ctx:g,lanes}=river;
  g.clearRect(342,932,268,128);
  g.save();
  g.clip(river.outline);
  g.fillStyle=river.tint;
  g.fillRect(342,932,268,128);
  for(let i=0;i<lanes.length;i++){
    const {line,phase,speed,size}=lanes[i];
    const travel=t*speed+phase;
    for(let j=0;j<3;j++){
      const u=(travel+j/3)%1, q=u*1.22-.11;
      const fade=clamp(Math.min(u,1-u)*7,0,1);
      const p=t*2.3+i*3.7+j*2, w=size*(.62+.56*u);
      const span=.119+.064*(.5+.5*sin(p*.74));
      g.fillStyle=(i+j)%3===0?'#006c83':'#dcffff';
      g.globalAlpha=fade*(.155+.135*(.5+.5*cos(p)));
      currentRibbon(g,line,q,span,w*1.70,p);
      if ((i+j)%3!==0) {
        g.fillStyle='#fffdf0';
        g.globalAlpha=fade*(.25+.27*(.5+.5*sin(p)));
        currentRibbon(g,line,q+.013,span*.67,w*.59,p);
      }
    }
    // 细碎浮沫沿流线穿过桥洞，随水面起伏出现和消失。
    g.fillStyle='#fffef0';
    for(let j=0;j<2;j++){
      const u=(travel+.21+j*.5)%1;
      const a=clamp(Math.min(u,1-u)*10,0,1)*(.5+.5*sin(4.1*t+i*3.3+j*5.1))**2;
      if(a<.04) continue;
      const n=u*256,k=Math.floor(n)*4,f=n%1;
      const x=lerp(line[k],line[k+4],f),y=lerp(line[k+1],line[k+5],f);
      const radius=(.92+1.3*u)*(.63+.52*a);
      g.globalAlpha=a*.93;
      g.beginPath();g.ellipse(x,y,radius*1.34,radius*.83,.17,0,tau);g.fill();
    }
  }
  // 绕石形成的短回波，固定在石块下游。每一圈向外扩散后淡出。
  g.strokeStyle='#e9fffb';
  for (const [x,y,r,phase] of rockRipples) {
    const u=(t*.73+phase)%1;
    g.globalAlpha=.61*sin(u*PI);
    g.lineWidth=1.7-u*.95;
    g.beginPath();g.ellipse(x,y,r+9*u,5+6*u,.08,.54,2.55);g.stroke();
  }
  g.restore();
}
