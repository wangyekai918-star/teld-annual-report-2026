// 订单优惠按分汇总，会员生效天数由服务端去重。未达门槛时跳过收益页，不引导会员再开通。
function memberSavings({days,plusFen=0,diamondFen=0,stations,count,rank,topStation}) {
  if(![days,plusFen,diamondFen].every(n=>Number.isSafeInteger(n)&&n>=0))return null;
  const totalFen=plusFen+diamondFen;
  if(!(days>0 && totalFen>days*30))return null;
  return {saved:totalFen/100,stations,count,rank,topStation};
}
function makeMemberPreview(params) {
  const raw=params.get('estimate');
  const scene=params.get('scene');
  const estimate=/^\d{1,8}(?:\.\d+)?$/.test(raw) && Number(formatBillAmount(raw))>0 ? raw : 78;
  const earned=memberSavings({days:280,plusFen:6850,diamondFen:11830,stations:6,count:68,rank:82,topStation:'青岛乐客城充电站'});
  return {
    scenes:['节省较多','未开通会员'],
    // 开通页的预估金额链接仍直达原场景，显式指定 saved 时优先展示节省。
    selected:scene==='join'||(scene!=='saved'&&raw!==null)?1:0,
    create(i=this.selected,long=false,view) {
      if(i===1)return createMember({estimate:long?123456.78:estimate,price:9.6},view);
      return createMemberEarned(long?{...earned,saved:123456.78,stations:218,count:1524,rank:99.98,
        topStation:'特来电充电站（青岛国信体育场地上停车场充电站）'}:earned,view);
    }
  };
}
function memberShell(selector) {
  const page=document.importNode($(selector).content.firstElementChild,true);
  const find=sel=>page.querySelector(sel);
  for (const img of page.querySelectorAll('img[data-src]')) img.src=assets[img.dataset.src];
  const stars=find('.member-stars');
  for (const [x,y,r] of [[10,3,1.4],[57,6,2],[88,8,5],[79,18,1.5],[93,23,2],[82,29,1.6],
                          [69,37,4],[21,42,1.7],[5,53,2],[94,47,1.35],[6,74,2],[91,78,3.7]]) {
    const dot=document.createElement('i');
    dot.className=r>3?'cut-light':'';
    dot.style.cssText='left:'+x+'%;top:'+y+'%;width:'+r+'px;height:'+r+'px;animation-duration:'+rand(3,5.4)+'s;animation-delay:'+rand(.15,2)+'s';
    stars.append(dot);
  }
  return {page,find,kind:'member',copy:find('.member-copy'),stage:find('.member-stage')};
}
function createMemberEarned({saved,stations,count,rank,topStation},view) {
  const shell=view??memberShell('#member-earned');
  const {find,copy}=shell;
  const amount=billAmountCounter(find('.member-saving .value'),saved);
  const counters=[amount];
  const hasDetails=Number.isInteger(stations)&&stations>0&&Number.isInteger(count)&&count>0;
  if(hasDetails)counters.push(billCounter(find('.earned-stations .value'),stations),billCounter(find('.earned-count .value'),count));
  for(const field of counters)setDigits(field.element,field.value);
  // 仅修正等宽数字 1 的左侧留白，单位仍然按实际位数跟随。
  copy.classList.toggle('starts-one',amount.value.startsWith('1'));
  const ranked=Number.isFinite(rank)&&rank>0&&rank<=100;
  find('.earned-usage').hidden=!hasDetails;
  const station=typeof topStation==='string'?topStation.trim():'';
  find('.earned-favorite').hidden=!station;
  find('.earned-name').textContent=station;
  find('.earned-rank').hidden=!ranked;
  if(ranked)find('.earned-rank b').textContent=formatBillNumber(rank)+'%';
  shell.counters=counters;
  shell.amountWidth=amount.em;
  if(view)return view;
  return {...shell,earned:true,title:'会员年度节省',
    reveal:[['h1',35,54,730],['.member-saving',115,64,770],['.earned-rank',192,51,730],
      ['.earned-usage',260,46,710],['.earned-favorite h2',334,42,700],['.earned-name',397,42,700]]};
}
function createMember({estimate,price},view) {
  const shell=view??memberShell('#member');
  const {find}=shell;
  const counter=billAmountCounter(find('.member-saving .value'),estimate);
  // 首次测量前就放入终值，避免金额空行使卡套上移。
  setDigits(counter.element,counter.value);
  shell.counters=[counter];
  shell.amountWidth=counter.em;
  if(view)return view;
  const join=find('.member-join');
  join.querySelector('b').textContent=formatBillAmount(price);
  return {...shell,join,
    reveal:[['.member-year',35,48,710],['h1',103,54,730],['.member-habit',170,53,730],
      ['.member-saving',236,64,770],['.member-benefit',325,49,740],
      ['.member-extra',385,44,720],['.member-join',650,26,670]]};
}
function sizeMember(s) {
  // 金额独占一行，给“元”留出位置。按终值确定字号，动画中不重新排版。
  const maxWidth=s.copy.clientWidth-36*unit;
  s.copy.style.setProperty('--amount-size',Math.min(72.8*unit,maxWidth/s.amountWidth)+'px');
  // 先尝试按标题字号排两行，放不下再缩到正文字号，随后依据实际文案高度定位插画。
  if(s.earned) {
    const name=s.find('.earned-name');
    name.classList.remove('long-name');
    if(name.scrollHeight>name.clientHeight+1)name.classList.add('long-name');
  }
  const top=s.copy.offsetTop+s.copy.offsetHeight;
  if(s.earned) {
    const room=H-Math.max(61,64*unit)-top;
    const width=Math.min(W*.965,room*.95);
    s.stage.style.width=width+'px';
    // 375 宽时整组下移 20px。短屏随插画缩小偏移量，给底部箭头留出空间。
    const offset=Math.min(W*20/375,width*20/360);
    s.stage.style.top=(top+(room-width)*.5+offset)+'px';
    return;
  }
  const gap=s.join.offsetTop-top;
  const width=Math.min(W*.854,gap*.965);
  s.stage.style.width=width+'px';
  s.stage.style.top=(top+gap*.5-width*.535)+'px';
}
function enterMember(s) {
  const stage=s.stage;
  if(s.earned){
    revealForeground(s.find('.bank-foreground'),620);
    return enterBank(stage);
  }
  // 两层共用一次抛起的时间轴。起步时卡片随袋，减速时才沿袋口继续滑出。
  const toss={delay:130,duration:920,fill:'backwards'};
  stage.animate([
    {transform:'translate(4.5%,41%) rotate(9deg)',easing:'cubic-bezier(.24,.02,.32,1)'},
    {offset:.53,transform:'translate(-.65%,-3.1%) rotate(-1.8deg)',easing:'cubic-bezier(.34,0,.3,1)'},
    {transform:'translate(0,0) rotate(0deg)'}
  ],{...toss,id:'toss-member-wallet'});
  revealForeground(stage,410,toss.delay);
  // 以卡片自身高度计算滑出距离。比卡包晚到最高点，随后沿袋口轻落回原位。
  stage.querySelector('.member-draw').animate([
    {transform:'translateY(34%) rotate(0deg)'},
    {offset:.14,transform:'translateY(34%) rotate(0deg)',easing:'cubic-bezier(.28,0,.36,1)'},
    {offset:.67,transform:'translateY(-5.4%) rotate(-6.4deg)',easing:'cubic-bezier(.3,0,.32,1)'},
    {transform:'translateY(0) rotate(-5deg)'}
  ],{...toss,id:'pull-member-card'});
  stage.querySelectorAll('.member-flare').forEach((node,i)=>{
    node.animate([{opacity:0,transform:'translateY(35%) scale(.45)'},{opacity:1,transform:'none'}],
      {duration:650,delay:490+110*i,easing:'cubic-bezier(.2,.74,.29,1)',fill:'backwards'});
  });
}

function enterBank(stage) {
  stage.animate([
    {opacity:0,transform:'translateY(12%)'},
    {opacity:1,transform:'translateY(0)'}
  ],{id:'bank-rise',duration:850,delay:125,easing:'cubic-bezier(.2,.75,.24,1)',fill:'backwards'});
  loopBank(stage);
}
function loopBank(stage) {
  const find=sel=>stage.querySelector(sel);
  // 每次投币只触发一次起跳。以落币时刻为 0，所有关键帧均为相对毫秒。
  const hit=COUNT_DELAY_MS+COUNT_DURATION_MS,period=2180;
  const ease='cubic-bezier(.4,0,.5,1)';
  function sync(node,keys,id) {
    node.animate(keys.map(([time,properties,easing=ease])=>({
      offset:(hit+time)/period,easing,...properties
    })),{id,duration:period,iterations:Infinity});
  }
  const pose=(time,transform,easing)=>[time,{transform},easing];
  const alpha=(time,opacity)=>[time,{opacity}];
  const still='translateY(0)';
  // 上浮末段和下落起点的速度同为零，加速度相接。币面下沿越过顶点后再收小。
  const sunk='translateY(105%)';
  sync(find('.bank-coin'),[
    [-hit,{opacity:0,transform:'translateY(-27%)'},'cubic-bezier(.18,.66,.25,1)'],
    [-970,{opacity:1,transform:'translateY(3%)'},'cubic-bezier(.4,0,.68,1)'],
    [-640,{opacity:1,transform:'translateY(-5.45%)'},'cubic-bezier(.333,0,.667,.31)'],
    [0,{opacity:1,transform:sunk}],
    [12,{opacity:0,transform:sunk}],
    [period-hit,{opacity:0,transform:sunk}]
  ],'bank-coin-drop');
  // 收小速度在两段交界处保持一致，沿斜口滑入时才收至最终尺寸。
  sync(find('.bank-reel'),[
    pose(-hit,'scale(.72)','ease-out'),pose(-970,'scale(1)'),
    pose(-620,'scale(1)','cubic-bezier(.333,0,.667,.333)'),
    pose(-300,'scale(.72)','cubic-bezier(.333,.4565,.667,1)'),
    pose(-120,'scale(.49)'),pose(period-hit,'scale(.49)')
  ],'bank-depth');
  // 双面金币的 78 帧透明渲染图按行排成 9 × 9，逐格切换，换行时禁止插值。
  // 以每帧的中心对齐刷新时刻，避免采样时间的小数舍入导致停一帧后连跳两格。
  const frameCount=78;
  const turn=Array.from({length:frameCount},(_,i)=>{
    const x=-(i%9)*100/9, y=-Math.floor(i/9)*100/9;
    const time=Math.max(0,i-.5)*hit/frameCount;
    return pose(time-hit,'translate3d('+x+'%,'+y+'%,0)','steps(1,end)');
  });
  turn.push(pose(period-hit,turn[frameCount-1][1].transform));
  sync(find('.bank-spin'),turn,'bank-yuan-turn');
  // 分开控制重心与脚底形变。离地和落地是同一条抛物线，着地后云朵卸力。
  sync(find('.bank-hop'),[
    pose(-hit,still),pose(-32,still),pose(86,'translateY(.8%)'),
    pose(105,'translateY(.76%)','cubic-bezier(.333,.667,.667,1)'),
    pose(346,'translateY(-11.5%)','cubic-bezier(.333,0,.667,.333)'),
    pose(587,still,'ease-out'),pose(655,'translateY(1.3%)'),pose(852,still),pose(period-hit,still)
  ],'bank-hop');
  sync(find('.bank-flex'),[
    pose(-hit,'none'),pose(-28,'none','ease-out'),
    pose(74,'scale(1.053,.921) rotate(.9deg)','cubic-bezier(.53,0,.66,.58)'),
    pose(164,'scale(.971,1.048) rotate(-1.1deg)','ease-out'),
    pose(345,'scale(1.01,.994) rotate(-2.8deg)'),
    pose(558,'scale(.982,1.026) rotate(-.25deg)','ease-in-out'),
    pose(661,'scale(1.043,.945) rotate(.55deg)','ease-out'),
    pose(838,'none'),pose(period-hit,'none')
  ],'bank-squish');
  sync(find('.bank-bed'),[
    pose(-hit,still),pose(-32,still),pose(86,'translateY(.8%)'),pose(255,still),
    pose(556,still),pose(655,'translateY(1.3%)'),pose(852,still),pose(period-hit,still)
  ],'bank-cloud-yield');
  sync(find('.bank-shadow'),[
    alpha(-hit,1),alpha(92,1),alpha(314,.26),alpha(425,.29),alpha(590,1),alpha(period-hit,1)
  ],'bank-shadow');
  // 八帧眼睑贴图与脸部同一取景。先合眼，落地后反向播放，再点亮瞳孔。
  const smile='translateY(-87.5%)';
  sync(find('.bank-eyes'),[
    pose(-hit,still),pose(-45,still,'steps(7,end)'),pose(69,smile),
    pose(580,smile,'steps(7,end)'),pose(704,still),pose(period-hit,still)
  ],'bank-eyes');
  sync(find('.bank-flash'),[alpha(-120,0),alpha(0,.86),alpha(225,0)],'bank-glow');
  const wink=find('.bank-wink');
  sync(wink,[
    [670,{opacity:0,transform:'scale(.12)'}],[751,{opacity:1,transform:'scale(1.14)'}],
    [875,{opacity:0,transform:'scale(.12)'}]
  ],'bank-wink');
  stage.querySelectorAll('.bank-spark').forEach((star,i)=>{
    const x=i?-1:1;
    sync(star,[
      [-35,{opacity:0,transform:'translate(0,20%) scale(.2)'}],
      [82+i*45,{opacity:1,transform:'translate('+x*38+'%,-55%) scale(1)'}],
      [346+i*40,{opacity:0,transform:'translate('+x*141+'%,-190%) scale(.15)'}]
    ],'bank-spark-'+i);
  });
  stage.querySelectorAll('.bank-twinkle').forEach((star,i)=>{
    const flare=(time,opacity,scale)=>[time,{opacity,transform:'scale('+scale+')'}];
    sync(star,[flare(-hit,0,.4),flare(-866+i*130,1,1),flare(-290,.6,.74),
      flare(72+i*85,1,1.17),flare(590,0,.36),flare(period-hit,0,.4)],'bank-twinkle-'+i);
  });
}
