// node tests/entrance.cjs 检查实际交付包。可用 BILL_URL 指向手机预览服务。
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const {chromium}=require('playwright');
const url=process.env.BILL_URL||pathToFileURL(resolve(__dirname,'../index.html')).href;

async function run(browser){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812}});
  const errors=[],requests=[];
  page.setDefaultTimeout(process.env.BILL_URL ? 90000 : 12000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>requests.push(new URL(r.url()).pathname));
  const current=kind=>page.waitForFunction(k=>state?.kind===k&&!root.hasAttribute('aria-busy'),kind);
  const next=async kind=>{await page.keyboard.press('ArrowUp');await current(kind)};
  const choose=async (index,selector='#scene-options > button[aria-pressed]')=>{
    await page.evaluate(({selector,index})=>{
      window.oldPage=state.page;
      $('.debug-toggle').click();
      document.querySelectorAll(selector)[index].click();
    },{selector,index});
    await page.waitForFunction(()=>state.page!==oldPage);
  };
  // 在动画自身的时间线上取样，避免不同设备的实际帧率影响断言。
  const check=async selector=>{
    const info=await page.evaluate(sel=>{
      const target=state.page.querySelector(sel);
      const fade=target.getAnimations().find(a=>a.effect.getKeyframes().some(f=>f.opacity==='0'));
      if(!fade)return [state.kind,sel];
      const {duration,delay}=fade.effect.getTiming();
      const t=fade.currentTime;
      const values=[0,.15,.5,.92].map(f=>{
        fade.currentTime=delay+duration*f;
        return Number(getComputedStyle(target).opacity);
      });
      fade.currentTime=t;
      const ready=[...state.page.querySelectorAll('img[src]')].every(img=>img.closest('dialog')||img.complete&&img.naturalWidth);
      return [state.kind,sel,ready,...values];
    },selector);
    const [,,ready,start,early,mid,end]=info;
    assert(ready&&start===0&&early>0&&early<.65&&early<mid&&mid<end&&end>.95,JSON.stringify(info));
  };
  // 只延迟页面新建的节点，离屏缓存仍完整。旧页应保留到新节点就绪。
  async function hold(selector){
    await page.evaluate(sel=>{
      const decode=HTMLImageElement.prototype.decode;
      const blocked=new Promise(resolve=>window.resumeImages=()=>{
        HTMLImageElement.prototype.decode=decode;
        resolve();
      });
      window.waiting=false;
      HTMLImageElement.prototype.decode=async function(){
        await decode.call(this);
        if(this.matches(sel)){window.waiting=true;await blocked}
      };
    },selector);
    await page.keyboard.press('ArrowUp');
    await page.waitForFunction(()=>waiting);
  }
  const release=()=>page.evaluate(()=>resumeImages());
  await page.goto(url);
  await page.evaluate(()=>{$('.cover-consent input').click();$('.cover-start').click()});
  await current('journey');
  requests.length=0;
  await check('.stage');
  await next('total');
  await check('.stage');await check('.paper-tray');
  await choose(1);await current('station');await check('.stage');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.evaluate(()=>state.kind),'station');
  await choose(0);await current('total');
  await hold('.coast .world');
  assert(await page.evaluate(()=>state.kind==='total'&&!mount.querySelector('.monthly')));
  // 在上一张图仍在等待时再滑一次，迟到的月度页不能覆盖习惯节奏。
  await next('rhythm');
  await release();
  await page.waitForTimeout(80);
  assert(await page.evaluate(()=>state.kind==='rhythm'&&!mount.querySelector('.monthly')));
  await page.keyboard.press('ArrowDown');await current('monthly');
  for(const i of [1,0,2,3]){
    if(i!==1)await choose(i,'[aria-label="充电峰值季节"] button');
    assert.equal(await page.evaluate(()=>state.page.dataset.season),['spring','summer','autumn','winter'][i]);
    await check('.coast');
  }
  await next('rhythm');
  for(const i of [2,0,1,3]){
    if(i!==2)await choose(i);
    await check('.rhythm-street');
  }
  await next('highlight');await check('.bay-stage');
  await choose(1);await check('.bay-stage');
  await next('carbon');await check('.art');
  await choose(0);await check('.art');
  await choose(2);await check('.art');
  await next('member');await check('.member-stage');await check('.bank-foreground');
  await choose(1);await check('.member-stage');
  await hold('.p9-badges button:nth-child(2) img');
  await page.waitForTimeout(810);
  assert(await page.evaluate(()=>state.kind==='member'&&!mount.querySelector('.personality')));
  // 此高度能显示整张卡片，但按钮就位后需滚动才能看全底部胶囊。
  await page.setViewportSize({width:375,height:710});
  await release();
  await current('personality');await check('.p9-hero');
  const stamps=await page.evaluate(()=>{
    const grid=state.q('.p9-badges');
    return [...grid.querySelectorAll('button')].map(button=>{
      const img=button.querySelector('img');
      const stamp=img.getAnimations().find(a=>a.id==='medal-stamp');
      const timing=stamp.effect.getTiming();
      const frames=stamp.effect.getKeyframes();
      return {ready:img.complete&&img.naturalWidth>0,delay:timing.delay,duration:timing.duration,
        bound:!button.querySelector('.p9-contact')&&frames[0].opacity==='0'&&
          frames.some(f=>f.filter?.includes('drop-shadow'))&&
          frames.every(f=>f.opacity==='1'||f.filter==='none'),
        labelAt:button.querySelector('span').getAnimations()[0].effect.getTiming().delay};
    });
  });
  assert.equal(stamps.length,4);
  stamps.forEach((stamp,i)=>{
    assert(stamp.ready&&stamp.bound);
    assert(Math.abs(stamp.delay-520-i*160/.7)<.1);
    assert(stamp.labelAt>=stamps.at(-1).delay+stamp.duration-.1);
  });
  // 单独暂停最后一个名称，确认操作栏等的是实际结束事件。
  await page.evaluate(()=>{
    window.lastName=state.badgeButtons.at(-1).querySelector('span').getAnimations()[0];
    lastName.pause();
  });
  await page.waitForFunction(()=>state.badgeButtons.every(b=>!b.inert));
  await page.waitForTimeout(300);
  assert(await page.isHidden('.p9-actions'));
  const cardArea=await page.evaluate(()=>{
    const scroll=state.scroller,brand=state.q('.p9-brand').getBoundingClientRect();
    return {full:scroll.getBoundingClientRect().bottom>=brand.bottom,
      mask:getComputedStyle(scroll).maskImage,range:scroll.scrollHeight-scroll.clientHeight};
  });
  assert(cardArea.full&&cardArea.mask==='none'&&cardArea.range>0,JSON.stringify(cardArea));
  await page.evaluate(()=>lastName.finish());
  await page.waitForSelector('.p9-actions');
  await page.waitForFunction(()=>state.q('.p9-actions').getAnimations().length===0);
  assert(await page.evaluate(range=>{
    const {scroller,q}=state;
    const bar=q('.p9-actions'),top=q('.p9-share').getBoundingClientRect().top;
    const valid=getComputedStyle(bar,'::before').maskImage!=='none'&&
      scroller.scrollHeight-scroller.clientHeight===range&&q('.p9-brand').getBoundingClientRect().bottom>top;
    scroller.scrollTop=range;
    const gap=top-q('.p9-brand').getBoundingClientRect().bottom;
    scroller.scrollTop=0;
    return valid&&Math.abs(gap-12)<1;
  },cardArea.range));
  await page.tap('.p9-badges button:nth-child(2)');
  await page.waitForSelector('.p9-detail[open]');
  await page.waitForTimeout(640);
  await page.tap('.p9-detail .p9-close');
  await page.waitForSelector('.p9-detail[open]',{state:'detached'});
  assert(await page.evaluate(()=>state.badgeButtons.every(b=>getComputedStyle(b.querySelector('img')).visibility==='visible')));
  await page.setViewportSize({width:375,height:568});
  await page.evaluate(()=>{
    $('.debug-toggle').click();
    for(let i=0;i<4;i++)$('[aria-label="减少勋章"]').click();
  });
  assert(await page.evaluate(()=>state.q('.p9-awards').hidden&&!state.q('.p9-actions').hidden));
  await page.evaluate(()=>{
    for(let i=0;i<8;i++)$('[aria-label="增加勋章"]').click();
    $('.debug-toggle').click();
  });
  await page.waitForFunction(()=>state.q('.p9-badges').inert);
  // 短屏勋章尚未触发时先展示按钮，滚动触发后不隐藏、不重播按钮。
  await page.waitForFunction(()=>!state.q('.p9-actions').hidden&&!state.q('.p9-actions').getAnimations().length);
  await page.evaluate(()=>{
    window.actionChanges=[];
    const actions=state.q('.p9-actions');
    new MutationObserver(()=>actionChanges.push(actions.hidden)).observe(actions,{attributeFilter:['hidden']});
    actions.addEventListener('animationstart',()=>actionChanges.push('replay'));
    state.scroller.scrollTop=state.scroller.scrollHeight;
  });
  await page.waitForFunction(()=>state.q('.p9-badges').getAnimations({subtree:true}).filter(a=>a.id==='medal-stamp').length===8);
  await page.waitForFunction(()=>state.badgeButtons.every(b=>!b.inert));
  await page.waitForFunction(()=>state.badgeButtons.every(b=>!b.querySelector('span').getAnimations().length));
  assert(await page.evaluate(()=>!actionChanges.length&&!state.q('.p9-actions').getAnimations().length&&
    state.badgeButtons.every(b=>getComputedStyle(b.querySelector('span')).opacity==='1')));
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  console.log('通过全页主视觉渐显、四季和时段、慢解码与快滑、勋章落章顺序、详情收回及短屏滚动，翻页请求为 0');
}
(async()=>{
  const browser=await chromium.launch();
  try{await run(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
