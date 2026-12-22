// node tests/cover.cjs，使用已安装的 Playwright 和 Chromium 验证打包后的封面。
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const {chromium}=require('playwright');
const entry=pathToFileURL(resolve(__dirname,'../index.html')).href;

// 用录屏中的 WebView 尺寸检查抽屉入场。即使浏览器试图滚动到焦点，遮罩也不能移动。
async function verifyCoverMotion(page){
  const result=await page.evaluate(()=>{
    const part=name=>document.querySelector('.cover-'+name);
    const dialog=part('dialog'),sheet=part('sheet'),mask=part('scrim');
    const paths=[...part('current').querySelectorAll('path')];
    const cable=paths[0],length=cable.getTotalLength();
    // 在前景原图上取样，检查弯道和靠近车的后半段。允许中线误差 2 个原图像素。
    const samples=[[274,1253],[294,1331],[365,1447],[441,1407],[480,1345],[503,1291],[525,1220],[546,1174]];
    const points=Array.from({length:Math.ceil(length)+1},(_,i)=>cable.getPointAtLength(i));
    const errors=samples.map(([x,y])=>Math.min(...points.map(p=>Math.hypot(p.x-x,p.y-y))));
    const samePath=paths.every(p=>p.getAttribute('d')===cable.getAttribute('d'));
    part('start').click();
    const animations=[...mask.getAnimations(),...sheet.getAnimations()];
    for(const a of animations)a.pause();
    const frames=[0,.12,.5,.85,1].map(t=>{
      for(const a of animations)a.currentTime=t*a.effect.getTiming().duration;
      const bounds=dialog.getBoundingClientRect();
      dialog.scrollTop=sheet.offsetHeight;
      const rect=sheet.getBoundingClientRect();
      return [dialog.scrollHeight-dialog.clientHeight,dialog.scrollTop,
        mask.getBoundingClientRect().top-bounds.top,rect.bottom-bounds.bottom];
    });
    for(const a of animations)a.finish();
    return {frames,errors,samePath};
  });
  assert(result.samePath&&Math.max(...result.errors)<2,JSON.stringify(result.errors));
  let last=Infinity;
  for(const [extra,scroll,maskTop,bottom] of result.frames){
    assert(extra===0&&scroll===0&&Math.abs(maskTop)<1,JSON.stringify(result.frames));
    assert(bottom>=-1&&bottom<=last+1,JSON.stringify(result.frames));
    last=bottom;
  }
  assert(Math.abs(last)<1);
  await page.keyboard.press('Escape');
  await page.waitForSelector('.cover-dialog[open]',{state:'detached'});
}

async function verify(browser,reduce){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812},
    reducedMotion:reduce?'reduce':'no-preference'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.setDefaultTimeout(8000);
  const current=type=>page.waitForSelector('#app:not([aria-busy])[data-page="'+type+'"]');
  const tap=part=>page.tap('.cover-'+part);
  const checked=()=>page.isChecked('.cover-consent input');
  const closed=()=>page.waitForSelector('.cover-dialog[open]',{state:'detached'});
  await page.goto(entry);
  await current('cover');
  await page.evaluate(()=>{
    window.actions=[];
    document.addEventListener('bill-action',event=>actions.push(event.detail.action));
  });
  assert.equal(await checked(),false);
  assert.equal(await page.locator('.next:visible,.scene-debug:visible').count(),0);
  assert.equal(await page.evaluate(()=>!!state.current),!reduce);
  assert(await page.evaluate(()=>[...state.page.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth)));
  const stars=page.locator('.cover-year .cover-star');
  assert.equal(await stars.count(),2);
  assert.equal(await stars.evaluateAll(nodes=>new Set(nodes.map(n=>n.src)).size),2);
  for(const part of ['star-left','star-right','start img']){
    const motion=await page.locator('.cover-'+part).evaluate(el=>{
      const style=getComputedStyle(el);
      return {repeat:style.animationIterationCount,name:style.animationName};
    });
    if(reduce)assert.equal(motion.name,'none');
    else assert.equal(motion.repeat,'infinite');
  }
  if(reduce){
    const geometry=await page.locator('.cover-title').boundingBox();
    for(const [key,value] of Object.entries({x:37,y:109,width:300,height:173}))
      assert(Math.abs(geometry[key]-value)<.6,JSON.stringify(geometry));
    const centers=await stars.evaluateAll(nodes=>nodes.map(node=>{
      const r=node.getBoundingClientRect();
      return [r.x+r.width/2,r.y+r.height/2];
    }));
    for(const [i,[x,y]] of [[117.6,129.6],[248.5,131.2]].entries()){
      assert(Math.abs(centers[i][0]-x)<.5&&Math.abs(centers[i][1]-y)<.5);
    }
  }else{
    assert.deepEqual(await stars.evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).animationDuration)),['3.4s','3.95s']);
  }
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.getAttribute('#app','data-page'),'cover');
  await tap('start');
  await page.waitForSelector('.cover-dialog[open]');
  assert.equal(await page.locator('.cover-digits:visible,.cover-caption:visible').count(),2);
  assert.equal(await page.locator('[data-src="cover-drawer-title"]').count(),0);
  if(!reduce)assert(await stars.evaluateAll(nodes=>nodes.every(n=>getComputedStyle(n).animationPlayState==='paused')));
  await page.keyboard.press('Escape');
  await closed();
  await tap('start');
  await tap('close');
  await closed();
  await tap('start');
  await page.touchscreen.tap(130,155);
  await closed();
  assert.equal(await checked(),false);
  assert.deepEqual(await page.evaluate(()=>actions),[]);
  await tap('start');
  await tap('accept');
  await current('journey');
  assert.deepEqual(await page.evaluate(()=>actions),['start']);
  await page.keyboard.press('ArrowDown');
  await current('cover');
  await page.waitForSelector('#mount > .page:only-child');
  assert(await checked());
  await tap('consent');
  assert.equal(await checked(),false);
  await tap('consent');
  await tap('start');
  await current('journey');
  assert.deepEqual(await page.evaluate(()=>actions),['start','start']);
  await page.reload();
  await current('cover');
  assert.equal(await checked(),false);
  if(reduce){
    for(const [width,height,minTitle] of [[375,812,300],[375,667,280],[375,527,240],[1440,900,390]]){
      await page.setViewportSize({width,height});
      await page.waitForFunction(()=>W===root.clientWidth&&H===root.clientHeight);
      const layout=await page.evaluate(()=>{
        const box=part=>document.querySelector('.cover-'+part).getBoundingClientRect();
        const station=box('foreground');
        return {heading:box('title').width,button:box('start').top,
          cable:station.top+station.width*610/375,background:getComputedStyle(document.body).backgroundColor};
      });
      assert(layout.heading>=minTitle-1);
      assert(layout.button>layout.cable);
      assert.equal(layout.background,'rgb(0, 0, 0)');
    }
  }
  if(!reduce){
    await page.setViewportSize({width:420,height:814});
    await page.waitForFunction(()=>W===420&&H===814);
    await verifyCoverMotion(page);
  }
  assert.deepEqual(errors,[]);
  await page.close();
}

(async()=>{
  const browser=await chromium.launch();
  try{
    await verify(browser,true);
    await verify(browser,false);
    console.log('封面授权、抽屉定位与开关、电流轨迹、重播和减少动态效果检查通过');
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
