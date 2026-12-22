const easeWind=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
// 同一张插画只取样一次，重返场景时复用排序好的草丛。
const hillsides = new Map();
function plant(s){
 if(hillsides.has(s.image))return hillsides.get(s.image);
 if(s.kind!=='carbon'){
  const grass=s.kind==='total'?plantTotal(s):plantJourney(s);
  hillsides.set(s.image,grass);
  return grass;
 }
 // Root positions follow each hillside. Keep the flowers, trunk bases and horizon free.
 const line=[
 [732,724,724,719,730,717,726,727,725,725,725,727,733],
 [752,753,750,732,727,736,731,732,730,742,742,748,748],
 [719,715,719,720,712,706,707,707,700,705,714,716,721]
 ][s.level];
 let seed=11088+s.level;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const img=s.stage.querySelector('.world'),tmp=document.createElement('canvas');
 tmp.width=130;tmp.height=282;
 const ctx=tmp.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0,130,282);
 const rgb=ctx.getImageData(0,0,130,282).data;
 const grass=[];
 for(let i=0;i<1040;i++){
  const x=rnd()*410-10,k=clamp(x/32.5,0,11.999),h=lerp(line[k|0],line[(k|0)+1],k%1);
  const depth=rnd(),y=lerp(h,862,depth);
  const size=(12+depth*34)*(rnd()*.67+.68),v=clamp((x/3)|0,0,129)+130*clamp((y/3-size*.086)|0,0,281);
  const lum=rgb[4*v]*.46+rgb[4*v+1]*.54+rnd()*16-8;
  let tone=lum<129?0:lum<159?5:lum<182?1:lum<203?2:lum<223?3:4;
  let focal=clamp((y-[731,754,745][s.level]+rnd()*21-10)/60,0,1);
  let blur=focal<.25?0:focal<.8?1:2;
  grass.push({x,y,size,depth,windOffset:-x*.0049-depth*.36+.12*sin(x*.047+y*.021),wave:x*.09+y*.14,tx:96*(rnd()*8|0),ty:96*(tone+blur*6),lean:.06+rnd()*.43,flex:.78+rnd()*.5,phase:rnd()*tau,alpha:(.57+.35*rnd())*(1-.19*focal)});
 }
 grass.sort((a,b)=>a.y-b.y);
 hillsides.set(s.image,grass);
 return grass;
}
function meadow2D(g,s,t){
 const tex=s.tufts;
 g.clearRect(0,0,390,844);
 g.save();
 const m=g.getTransform();
 for(const r of s.grass){
  const {x,y,depth,size}=r;
  const time=t+r.windOffset;
  const front=pow(.5+.5*cos(1.51*time-.67+.35*sin(.83*time)),3);
  const flow=.1*sin(2.54*time)+.12*sin(3.47*time+depth*1.8)+.56*front+.08*sin(r.wave-5.2*t)+.052*sin(6.9*t+r.phase);
  const bend=clamp(r.lean+flow*r.flex,-.59,1.27),h=size*(1-.21*bend*bend);
  // Local tangent, length and lighting change, but the base of each tuft remains planted.
  g.setTransform(m.a,0,-bend*m.a,m.d,m.e+x*m.a,m.f+y*m.d);
  g.globalAlpha=r.alpha*(.8+.2*front);
  g.drawImage(tex,r.tx,r.ty,96,96,-.5*size,-h*.867,size,h);
 }
 g.restore();
}
