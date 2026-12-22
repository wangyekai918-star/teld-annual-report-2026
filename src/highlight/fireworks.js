// 烟花和海面共用页面的时钟。光斑先画到小画布上，播放时只移动粒子，不给整屏做模糊。
function bayLight(rgb,star=false) {
  const sprite=document.createElement('canvas');
  const n=star?48:96;
  sprite.width=sprite.height=n;
  const c=sprite.getContext('2d');
  c.translate(n/2,n/2);
  const gradient=c.createRadialGradient(0,0,0,0,0,n/2);
  for(const [p,a] of [[0,1],[.1,.86],[.24,.54],[.48,.2],[.75,.045],[1,0]])
    gradient.addColorStop(p,'rgba('+rgb+','+a+')');
  c.fillStyle=gradient;
  c.fillRect(-n/2,-n/2,n,n);
  if(star) {
    c.fillStyle='#fffde9';c.beginPath();
    for(let i=0;i<4;i++) {
      c.rotate(PI/2);
      c.moveTo(-4,0);c.quadraticCurveTo(-1,-2,0,-22);
      c.quadraticCurveTo(1,-2,4,0);c.lineTo(0,5);
    }
    c.fill();
  }
  return sprite;
}
function createBayFireworks(canvas) {
  const g=canvas.getContext('2d');
  if(!g)return null;
  const tones=[
    ['255,111,15','#ffb745','#fff2a0'],['255,57,72','#ff7479','#ffe5b8'],
    ['28,175,245','#62eaff','#ebfffc'],['230,102,255','#ffa8ec','#fff0fa']
  ].map(([color,line,tip])=>({line,tip,glow:bayLight(color),star:bayLight(color,true)}));
  // 两轮错峰，一轮金色主花配垂柳，一轮桃粉色主花在海湾另一端绽开。
  // 时间、横纵落点、半径（画宽占比）、色号、形状、升空起点
  const shots=[
    [1.02,.345,.44,.298,0,'peony',.253],
    [1.31,.792,.658,.18,1,'willow',.692],
    [1.62,.535,.857,.081,2,'spark',.55],
    [2.97,.245,.63,.165,2,'peony',.31],
    [3.76,.656,.415,.255,1,'peony',.58],
    [4.32,.376,.769,.126,0,'willow',.314],
    [5.39,.798,.578,.164,3,'peony',.755]
  ].map(([time,x,y,r,tone,form,origin])=>{
    const willow=form==='willow',small=form==='spark';
    const rays=[],layers=small?[14,8]:willow?[20,14,9]:[26,19,13,9];
    layers.forEach((n,k)=>{
      const phase=rand(0,tau);
      for(let i=0;i<n;i++) {
        const a=phase+(i+rand(-.16,.16))*tau/n;
        const reach=rand(.82,1.015)*(1-k*.211);
        const phaseShift=rand(0,tau);
        const glitter=i%3===1;
        const dust=Array.from({length:glitter?9:4},(_,j)=>{
          const i=j+1,d=i*.066+.04*sin(phaseShift+i);
          return {d,ax:sin(i*13+phaseShift),ay:sin(i*17+phaseShift),
            phase:phaseShift+i*4.7,glow:i===2||i===5};
        });
        rays.push({
          dx:cos(a)*reach,dy:sin(a)*reach*(willow?.65:1),turn:rand(-.07,.07),
          heavy:willow?rand(.82,1.34):rand(.65,1.1),
          fast:rand(2.4,3.45),thickness:rand(.97,1.76)*(1-k*.096),
          phase:phaseShift,life:rand(1.81,2.42)-k*.08,
          glitter,dust,star:k===0&&i%5===0,
          ink:k===layers.length-1||i%8===3?tones[tone===0?1:0]:tones[tone]
        });
      }
    });
    return {time,x,y,r,origin,tone,willow,small,rays,ink:tones[tone],
      duration:small?.69:1,flight:small?.39:.63};
  });
  return {canvas,g,shots,tones,lights:new Float32Array(12)};
}
function resizeBayFireworks(f,w,h,top) {
  const dpr=Math.min(2,devicePixelRatio||1),height=Math.max(1,Math.ceil(h-top-.432*w));
  const {canvas,g}=f;
  canvas.style.top=top+'px';canvas.style.height=height+'px';
  const cw=Math.round(w*dpr),ch=Math.round(height*dpr);
  if(canvas.width!==cw)canvas.width=cw;
  if(canvas.height!==ch)canvas.height=ch;
  g.setTransform(cw/w,0,0,ch/height,0,0);
  g.lineCap='round';
  f.w=w;f.h=height;f.water=h-top-w*.432;
  const space=Math.max(0,h-top-w*.595);
  f.sky=space;
  for(const shot of f.shots) {
    shot.cx=shot.x*w;shot.cy=shot.y*space;
    shot.radius=Math.min(w*shot.r,space*(shot.y-.022),space*(1.05-shot.y)*.88);
    shot.base=f.water-w*(shot.origin<.5?.126:.072);
  }
}
function bayStamp(g,sprite,x,y,r,alpha) {
  if(alpha<=.004||r<=0)return;
  g.globalAlpha=Math.min(1,alpha);
  g.drawImage(sprite,x-r,y-r,r*2,r*2);
}
function bayLaunch(f,shot,age) {
  const {g,w}=f,{cx,cy,base,flight}=shot;
  const start=shot.origin*w;
  // 上升时减速，金粉逐粒熄灭，发射线在开花后短暂留在空中。
  const u=(age+flight)/flight;
  const light=Math.min(1,u*5,1-age/.64);
  const gold=f.tones[0];
  for(let j=0;j<=25;j++) {
    const v=u-j*.037;
    if(v<0||v>1)continue;
    const x=lerp(start,cx,v)+Math.sin(j*23)*j*.035;
    const y=lerp(base,cy,v*(1.49-.49*v))+j*.085;
    const intensity=light*(1-j/27);
    const radius=1.35-j*.035;
    bayStamp(g,gold.glow,x,y,j?4:13,intensity*(j?.64:.95));
    g.fillStyle=gold.tip;g.globalAlpha=intensity;
    g.beginPath();g.arc(x,y,radius,0,tau);g.fill();
    if(!j)bayStamp(g,gold.star,x,y,8,intensity);
  }
}
// 只把正在绽放的烟花位置、颜色和亮度送给水面，水纹由波面法线决定。
const bayRadiance=[[1,.56,.17],[1,.25,.28],[.14,.77,1],[.78,.34,1]];
function bayReflection(f,shot,shine,index) {
  const c=bayRadiance[shot.tone],p=index*4;
  f.lights[p]=shot.x;
  f.lights[p+1]=c[0]*shine;
  f.lights[p+2]=c[1]*shine;
  f.lights[p+3]=c[2]*shine;
}
function bayBurst(f,shot,age) {
  const {g,w}=f,{cx,cy,radius:r,ink,willow,small}=shot;
  const t=age/shot.duration;
  const light=clamp((2.14-t)*.91,0,1),flash=Math.exp(-t*6);
  const scale=clamp(r/100,.59,1.28);
  bayStamp(g,ink.glow,cx,cy,r*(.8+.85*(1-flash)),(.32+flash*.29)*light);
  const drop=r*(willow?.295:.074)*t*t;
  const fade=clamp((1.74-t)*1.33,0,1);
  for(const ray of shot.rays) {
    if(t>=ray.life)continue;
    const shine=.79+.21*sin(13*t+ray.phase);
    const spread=1-Math.exp(-ray.fast*t);
    const dx=r*ray.dx,dy=r*ray.dy;
    const drift=ray.turn*r*t,fall=ray.heavy*drop;
    const x=cx+dx*spread+drift,y=cy+dy*spread+fall;
    const ink=ray.ink;
    const room=f.sky-y+((x/w>.126&&x/w<.24)?-.033:.024)*w;
    const alpha=clamp((ray.life-t)*1.46,0,1)*clamp(room/(.055*w),0,1);
    if(alpha<=.005)continue;
    // 火星受阻力逐渐变慢，尾迹从炸点向外消散，末端受重力下落。
    if(fade>0) {
      const trail=clamp(t*(ray.glitter?.69:.425)-.135+ray.turn,0,1);
      const q=trail*trail;
      const sx=cx+dx*spread*trail+drift*q,sy=cy+dy*spread*trail+fall*q;
      // 把尾迹画成由细到粗的弧形。不同长度的明暗两层保留绣线般的颗粒感。
      const mx=(x+sx)*.5-drift*.5;
      const my=(y+sy)*.5-(willow?.21:.028)*r*spread-(1-trail)*fall*.55;
      const width=ray.thickness*scale*(small?1:1.2);
      g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(mx,my,x,y);
      g.lineWidth=width*2.7;g.strokeStyle=ink.line;
      g.globalAlpha=alpha*fade*(ray.glitter?.04:.088);g.stroke();
      if(!ray.glitter) {
        const nx=-ray.dy*width,ny=ray.dx*width;
        g.beginPath();g.moveTo(sx,sy);
        g.quadraticCurveTo(mx+nx*.43,my+ny*.43,x+nx,y+ny);
        g.quadraticCurveTo(mx-nx*.43,my-ny*.43,sx,sy);
        g.fillStyle=ink.line;g.globalAlpha=alpha*fade*.82;g.fill();
      }
    }
    const tip=ray.thickness*scale*(.74+.57*alpha);
    bayStamp(g,ray.star?ink.star:ink.glow,x,y,tip*(ray.star?5.55:4.75),alpha*shine);
    g.fillStyle=ink.tip;g.globalAlpha=alpha*shine;
    g.beginPath();g.arc(x,y,tip*.86,0,tau);g.fill();
    if(t>.09) {
      const fuzz=(ray.glitter?4.3:2.4)*scale*t;
      for(const dust of ray.dust) {
        const k=1-dust.d;
        const px=cx+dx*spread*k+drift*k*k+dust.ax*fuzz;
        const py=cy+dy*spread*k+fall*k*k+(willow?-.72:-.05)*r*spread*k*dust.d+dust.ay*fuzz;
        const twinkle=.55+.45*cos(dust.phase+t*9);
        const s=scale*(.57+twinkle)*(.74+.26*ray.thickness);
        const opacity=twinkle*alpha*k*Math.min(1,(t-.09)*5);
        if(opacity<.08)continue;
        if(dust.glow)bayStamp(g,ink.glow,px,py,s*3.2,opacity*.57);
        g.globalAlpha=opacity;
        g.beginPath();g.arc(px,py,s*.52,0,tau);g.fill();
      }
    }
  }
  bayStamp(g,ink.glow,cx,cy,r*.58,flash*.79);
  bayStamp(g,ink.star,cx,cy,r*(.115+flash*.17),light*(.7+.3*flash));
}
function paintBayFireworks(f,time) {
  const {g,w,h}=f;
  g.clearRect(0,0,w,h);
  g.globalCompositeOperation='lighter';
  f.lights.fill(0);
  let count=0;
  for(const shot of f.shots) {
    const start=shot.time-shot.flight;
    if(time<start||shot.radius<2)continue;
    const age=(time-start)%5.93-shot.flight;
    if(age>2.42*shot.duration)continue;
    if(age<.64)bayLaunch(f,shot,age);
    if(age>=0) {
      bayBurst(f,shot,age);
      const shine=clamp(age*4,0,1)*clamp((1.96-age/shot.duration)*.9,0,1);
      if(shine>0&&count<3)bayReflection(f,shot,shine*(shot.small?.46:1),count++);
    }
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
}
