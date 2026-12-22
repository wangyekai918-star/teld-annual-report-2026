// 和减排页共享草丛图集和渲染器。只在箱底以下播种，行李牌和几簇虚焦花朵周围留空。
function plantJourney(s) {
  const tmp=document.createElement('canvas');
  tmp.width=195; tmp.height=54;
  const ctx=tmp.getContext('2d',{willReadFrequently:true});
  const strip=tmp.height*2*1024/390;
  ctx.drawImage(s.world,0,s.world.naturalHeight-strip,1024,strip,0,0,tmp.width,tmp.height);
  const pixels=ctx.getImageData(0,0,tmp.width,tmp.height).data;
  const grass=[];
  let seed=261218;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const blooms=[[66,774,21,14],[18,786,12,12],[88,786,18,12],
    [319,800,28,21],[377,803,29,26],[361,762,19,10],[144,812,23,15],[70,830,25,17]];
  for(let i=0;i<680;i++){
    const x=random()*404-7;
    const tag=x>250&&x<303;
    const edge=tag?777:761+sin(x*.061)*1.6;
    const depth=random(),y=lerp(edge,859,depth);
    const size=(11+depth*24)*(.75+random()*.69);
    const focus=clamp((y-762+random()*9)/63,0,1);
    const blur=focus<.23?0:focus<.59?1:2;
    const avoid=blooms.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-size*.28-cy)/ry)**2<1);
    if(avoid&&random()<.84) continue;
    const k=4*(clamp(Math.floor(x/2),0,194)+195*clamp(Math.floor((y-736-size*.21)/2),0,53));
    const lum=.46*pixels[k]+.54*pixels[k+1]+random()*18-9;
    const tone=lum<122?0:lum<154?5:lum<183?1:lum<205?2:lum<222?3:4;
    grass.push({x,y,size,depth,tx:96*(random()*8|0),ty:96*(tone+6*blur),
      windOffset:-x*.0061-depth*.4+.105*sin(x*.061+y*.018),wave:x*.09+y*.135,
      lean:.02+random()*.34,flex:.83+random()*.47,phase:random()*tau,
      alpha:(.58+.25*random())*(1-.43*focus)*(avoid ? .33 : 1)});
  }
  grass.sort((a,b)=>a.y-b.y);
  return grass;
}
