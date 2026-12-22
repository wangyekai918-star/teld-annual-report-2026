function sparkle(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+.1*r,y-.1*r,x+.8*r,y);g.quadraticCurveTo(x+.1*r,y+.1*r,x,y+r);g.quadraticCurveTo(x-.1*r,y+.1*r,x-.8*r,y);g.quadraticCurveTo(x-.1*r,y-.1*r,x,y-r);g.fill()
}
function drift(s,t,g){
 const age=reduce?50:t-s.start;
 const moveX=sin(.46*t)*1.9,moveY=cos(.43*t)*1.45;
 const scale=reduce?1:1.041+.004*sin(.52*t)+.047*Math.exp(-2.1*age);
 s.stage.style.transform='translate3d('+(reduce?0:moveX*unit)+'px,'+(reduce?0:moveY*unit)+'px,0) scale('+scale+')';
 g.save();
 // 画布和插画在同一容器内，位移与缩放只做一次。
 const light=(x,y,r,opacity,col='255,250,198')=>{
   let glow=g.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,'rgba('+col+','+opacity+')');glow.addColorStop(.35,'rgba('+col+','+.46*opacity+')');glow.addColorStop(1,'rgba('+col+',0)');g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2)
 };
 if (s.world.complete && s.world.naturalWidth) {
   if (s.tufts.complete && s.tufts.naturalWidth) {
     drawMeadow(s,t);
   }
   flutter(g,s,t);
 }
 if(s.level===0 && s.world.naturalWidth){
  const x=121,y=507;
  let shine=pow(Math.max(0,cos(t*1.94)),6);light(x,y,17,.45*shine);sparkle(g,x,y,shine*7,'#fff')
 }
 // 浮尘独立飘动。
 for(let i=0;i<17;i++){
  const p=pieces[i],v=(p.s+t*(.042+p.z*.035))%1,x=p.x+12*sin(t*.91+p.ph),y=364+(1-v)*310;
  g.globalAlpha=Math.max(0,sin(v*PI))*(.42+.39*sin(t*1.56+i));
  let radius=.34+p.z*1.59;
  if(i%7===0)sparkle(g,x,y,radius*2.38,'#fffde8');
  else{g.fillStyle=i%3?'#fffceb':'#fff';g.beginPath();g.arc(x,y,radius,0,tau);g.fill()}
 }
 g.globalAlpha=1;
 g.restore();
}
function draw(s,t){
 const g=s.g;if(!g)return;g.clearRect(0,0,390,844);g.save();drift(s,t,g);g.restore();
}
