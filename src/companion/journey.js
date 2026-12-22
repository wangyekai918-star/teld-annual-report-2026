// 桥面最高点也是停车点。两车轮分别落在桥面上，底盘沿轮轴连线变化。
const bridgeCenter=488;
function roadHeight(x) {
  const u=x-bridgeCenter;
  return 890+.000315*u*u+.000000000118*u**4;
}
function journeyMotion(stage,reduced) {
  const vehicle=stage.querySelector('.vehicle');
  const wheels=stage.querySelectorAll('.wheel img');
  const w=1024*.1565,h=w*168/294, radius=w*.10525;
  const halfAxle=w*.303;
  function pose(x) {
    const back=roadHeight(x-halfAxle), front=roadHeight(x+halfAxle);
    const y=(back+front)*.5+3;
    const angle=Math.atan2(front-back,halfAxle*2);
    return {y,angle,transform:'translate3d('+((x/w-.5)*100)+'%,'+(((y-1536*.46+3)/h-.98)*100)+'%,0) rotate('+angle+'rad)'};
  }
  if(reduced) { vehicle.style.transform=pose(bridgeCenter).transform; return; }
  // 只在桥顶停车。循环两端仍以巡航速度经过松树，首帧位置不变。
  const left=107, right=918, initial=179.34, speed=121.5;
  const brake=1.05, hold=1.2, launch=1.25; // 秒
  const brakeX=bridgeCenter-speed*brake/2, cruiseX=bridgeCenter+speed*launch/2;
  const brakeAt=(brakeX-left)/speed, stopAt=brakeAt+brake;
  const startAt=stopAt+hold, cruiseAt=startAt+launch;
  const duration=cruiseAt+(right-cruiseX)/speed;

  // 对速度曲线 3u²-2u³ 积分得到位移，刹车时倒用同一曲线。
  // 变速两端加速度归零，巡航、停车、起步之间没有速度跳变。
  const travel=u=>u*u*u*(1-u*.5);
  const route=[],spin=[],suspension=[];
  let distance=0, prev;
  function frame(time,x,pitch=0) {
    const p=pose(x),offset=time/duration;
    if(prev) distance+=Math.hypot(x-prev.x,p.y-prev.y);
    route.push({offset,transform:p.transform});
    // 按实际行程滚动，扣除底盘倾角。只让车壳随重心转移轻微俯仰。
    spin.push({offset,transform:'rotate('+(distance/radius-p.angle)+'rad)'});
    suspension.push({offset,transform:'rotate('+pitch+'deg)'});
    prev={x,y:p.y};
  }
  function cruise(t0,t1,x0,x1) {
    const count=Math.ceil((x1-x0)/8);
    for(let i=1;i<=count;i++) frame(lerp(t0,t1,i/count),lerp(x0,x1,i/count));
  }
  function ramp(at,seconds,direction) {
    const count=Math.ceil(seconds*60);
    for(let i=1;i<=count;i++) {
      const u=i/count, progress=direction<0 ? 1-u : u;
      const x=bridgeCenter+direction*speed*seconds*travel(progress);
      const load=16*u*u*(1-u)*(1-u);
      frame(at+seconds*u,x,(direction<0 ? 1.05 : -.78)*load);
    }
  }
  frame(0,left);
  cruise(0,brakeAt,left,brakeX);
  ramp(brakeAt,brake,-1);
  frame(startAt,bridgeCenter);
  ramp(startAt,launch,1);
  cruise(cruiseAt,duration,cruiseX,right);
  const timing={
    duration:duration*1000, delay:-(initial-left)*1000/speed,
    iterations:Infinity, easing:'linear'
  };
  vehicle.animate(route,timing);
  vehicle.querySelector('.bodywork').animate(suspension,timing);
  for(const wheel of wheels) wheel.animate(spin,timing);
  stage.querySelector('.sky').animate([{transform:'translateY(5.5%)'},{transform:'translateY(var(--sky-y,0px))'}],
    {duration:1420,easing:'cubic-bezier(.19,.73,.24,1)',fill:'backwards'});
}
