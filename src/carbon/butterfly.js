// A pitched thorax and four separate wing surfaces, projected onto a tilted camera.
function flutter(g,s,t){
 const p=t-s.start, a=(p+.43)%15.8;
 const [px,py]=[[304,449],[155,453],[124,424]][s.level];
 const path=[
 [0,-38,485,1.3,.66],[1.13,58,408,.89,.82],[1.84,107,391,1.68,.91],
 [2.68,186,427,1.15,1.02],[3.6,283,382,.96,.89],[4.4,316,374,-.41,.8],
 [5.53,px+18,py-39,-1.37,.91],[6.25,px-5,py-22,-.51,.94],
 [6.98,px,py,1.08,.87],[9.54,px,py,1.08,.87],
 [10.06,px+22,py-31,.74,.91],[10.93,251,374,-1.26,1.02],
 [11.86,154,420,-1.77,1.06],[12.55,94,408,-.63,.94],[13.2,127,373,1.11,.81],
 [14.34,288,406,1.71,.72],[15.8,435,356,1.02,.58]];
 let j=0;while(j<path.length-2&&a>path[j+1][0])j++;
 let b=path[j],c=path[j+1],q=(a-b[0])/(c[0]-b[0]);
 function coord(i){
  const before=path[Math.max(0,j-1)],after=path[Math.min(j+2,path.length-1)];
  const v0=j===8||j===9?0:(c[i]-before[i])/(c[0]-before[0])*(c[0]-b[0]);
  const v1=j===7||j===8?0:(after[i]-b[i])/(after[0]-b[0])*(c[0]-b[0]);
  return lerp(b[i],c[i],easeWind(q))+q*(1-q)*((1-q)*v0-q*v1);
 }
 const still=reduce?1:easeWind((a-6.58)/.46)*(1-easeWind((a-9.32)/.3));
 const x=reduce?px:coord(1)+(1-still)*2.6*sin(5.2*p);
 const y=reduce?py:coord(2)+(1-still)*(2.96*sin(6.6*p)+1.12*sin(12.2*p));
 const yaw=reduce?1.08:coord(3)+.126*sin(4*p)*(1-still);
 const zoom=reduce?.87:coord(4);
 const rest=1.14+.19*cos(4.8*p);
 const glide=easeWind((sin(2.85*p-.7)-.55)/.41)*.94;
 const cycle=34.4*p+1.14*sin(3.32*p)+.45*cos(6.37*p);
 const pitch=.29+.13*sin(4.8*p)*(1-still);
 const bank=.16*sin(3.14*p)*(1-still)+.05;
 const sy=sin(yaw),cy=cos(yaw),cp=cos(pitch),sp=sin(pitch),tilt=.54,z=.842;
 const F=[sy*cp,-cy*cp*tilt-sp*z],S=[cy,sy*tilt],U=[-sp*sy,sp*cy*tilt-cp*z];
 g.save();g.translate(x,y);g.scale(zoom,zoom);
 if(still>0){
  g.save();g.translate(2,3.6);g.scale(1,.33);
  let shade=g.createRadialGradient(0,0,0,0,0,11);shade.addColorStop(0,'rgba(63,38,3,'+.31*still+')');shade.addColorStop(1,'rgba(63,38,3,0)');
  g.fillStyle=shade;g.fillRect(-11,-11,22,22);g.restore()
 }
 function wing(side,hind){
  const phase=cycle-(hind?.46:0);
  let flap=lerp(.43+.89*sin(phase)+.068*sin(2*phase),.22+.046*sin(phase),glide);
  const theta=lerp(flap,rest,still)+side*bank-(hind?.09:0);
  const xw=side*S[0]*cos(theta)+U[0]*sin(theta), yw=side*S[1]*cos(theta)+U[1]*sin(theta);
  const back=side*sy<0,bright=(cos(theta)*.54-side*sin(theta)*sy*.84);
  g.save();g.transform(xw,yw,F[0],F[1],side*S[0]*.54,side*S[1]*.54);
  g.beginPath();
  if(hind){g.moveTo(0,.6);g.bezierCurveTo(8.8,4.1,14,1,11.1,-5.5);g.bezierCurveTo(8,-11.5,2.2,-9,0,-2.3)}
  else{g.moveTo(.02,-1.5);g.bezierCurveTo(8,-4,16,-1.2,14.8,9.1);g.bezierCurveTo(13.8,15.9,4.4,9.1,.02,1.28)}
  g.closePath();
  let color=g.createLinearGradient(0,0,14,4);
  color.addColorStop(0,hind?'#af4a0d':'#aa350a');color.addColorStop(.48,hind?'#ffa81b':'#fa7313');color.addColorStop(.86,hind?'#ffdf61':'#ffb225');color.addColorStop(1,'#fff297');
  g.fillStyle=color;g.fill();g.lineWidth=.49;g.strokeStyle='rgba(176,87,10,.58)';g.stroke();
  g.clip();g.fillStyle=bright>0?'rgba(255,254,187,'+(.19*bright)+')':'rgba(133,50,9,'+(-.45*bright)+')';g.fillRect(-1,-12,19,27);
  if(back){g.fillStyle='rgba(156,75,18,.2)';g.fillRect(-1,-12,19,27)}
  for(let i=0;i<31;i++){
   let k=i*.43;g.beginPath();g.moveTo(.5,i%3-1);g.quadraticCurveTo(6,3*sin(k),14.9,(hind?-4:5)+8*sin(k));
   g.lineWidth=.225;g.strokeStyle=i%4?'#fff6b32e':'#8139082a';g.stroke()
  }
  g.fillStyle='#fff1a9';g.beginPath();g.ellipse(hind?8.75:11.4,hind?-4.4:7.44,hind?1.22:1.86,hind?.91:1.46,.45,0,tau);g.fill();
  g.restore()
 }
 const far=sy>0?-1:1;
 wing(far,true);wing(far,false);
 g.save();g.rotate(Math.atan2(F[1],F[0]));
 g.scale(Math.hypot(...F),1);
 for(let i of [-1,1]){
   g.strokeStyle='#633215';g.lineWidth=.52;g.beginPath();g.moveTo(3.6,0);g.quadraticCurveTo(8,-1+i*2,8.8,-2.9+i*3);g.stroke();
   g.beginPath();g.arc(8.8,-2.9+i*3,.49,0,tau);g.fillStyle='#633215';g.fill()
 }
 g.fillStyle='#77330f';g.beginPath();g.ellipse(-2,0,5.8,1.09,.03,0,tau);g.fill();
 g.fillStyle='#562609';g.beginPath();g.ellipse(1.1,-.2,3.3,1.64,0,0,tau);g.fill();
 g.beginPath();g.arc(4.68,-.62,1.44,0,tau);g.fill();
 g.fillStyle='#fff2ad';g.beginPath();g.arc(5,-1.23,.39,0,tau);g.fill();g.restore();
 wing(-far,true);wing(-far,false);g.restore()
}
