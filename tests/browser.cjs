// node tests/browser.cjs。默认启动临时静态服务，BILL_URL 可指定已部署的站点。
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium,webkit}=require('playwright');
const dir=path.resolve(__dirname,'..');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json',
  '.png':'image/png','.woff2':'font/woff2','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg'};
const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve(dir, pathname==='/'?'index.html':'.'+pathname);
  if(!file.startsWith(dir+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
    res.writeHead(404);res.end();return;
  }
  res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Content-Length':fs.statSync(file).size});
  fs.createReadStream(file).pipe(res);
});
const paths=folder=>fs.readdirSync(path.join(dir,'assets',folder))
  .filter(name=>!name.startsWith('.')).map(name=>'/assets/'+folder+'/'+name);
const initial=['/','/app.js','/styles.css',...paths('cover'),...paths('loading'),...paths('fonts')].sort();
const reportFiles=fs.readdirSync(path.join(dir,'assets'))
  .filter(f=>!f.startsWith('.')&&!['cover','loading','fonts'].includes(f)).flatMap(paths);


async function consent(browser,url,query,destination,fault){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812},
    reducedMotion:query?'reduce':'no-preference'});
  page.setDefaultTimeout(process.env.BILL_URL ? 90000 : 12000);
  const errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  // Pages 项目发布在子目录，断言保留相对于项目根目录的请求路径。
  const base=new URL('.',url);
  page.on('request',req=>{
    const target=new URL(req.url());
    if(target.protocol==='blob:')return;
    requests.push(target.origin===base.origin&&target.pathname.startsWith(base.pathname)
      ? '/'+target.pathname.slice(base.pathname.length) : target.href);
  });
  const current=type=>page.waitForSelector('#app:not([aria-busy])[data-page="'+type+'"] .'+type);
  const tap=part=>page.tap('.cover-'+part);
  const onlyCover=async(refreshed=false)=>{
    await current('cover');
    await page.waitForFunction(()=>[...document.fonts].filter(f=>
      ['MiSans','num'].includes(f.family)&&f.status==='loaded').length===3&&
      [...document.querySelectorAll('#bill-loading img')].every(i=>i.complete&&i.naturalWidth));
    assert(await page.evaluate(()=>!coverAccepted&&billLoader.data===undefined&&
      $('#bill-loading').hidden&&!$('#journey')&&!Object.keys(assets).length&&
      document.fonts.size===3));
    // 刷新时 WebKit 可能直接命中字体缓存。仍校验全部字体已就绪、没有内页请求。
    if(refreshed)assert(requests.every(p=>initial.includes(p)));
    else assert.deepEqual([...requests].sort(),initial);
  };
  let resume;
  const blocked=new Promise(resolve=>resume=resolve);
  const data='/data.json';
  await page.route('**'+data,async route=>{
    await blocked;
    if(fault==='data'&&requests.filter(path=>path===data).length===1)return route.abort();
    return route.continue();
  });
  if(fault==='asset')await page.route('**/assets/personality/hero1.webp',r=>r.abort(),{times:1});
  if(fault==='module')await page.route('**/report.js',r=>r.abort(),{times:1});
  await page.goto(url+query);
  await onlyCover();
  // 封面、加载页和内页共用 MiSans 两个独立字重与一份数字字体。
  assert(await page.evaluate(async()=>{
    const [normal,semibold,digits]=await Promise.all([
      document.fonts.load('400 17px MiSans','授权'),
      document.fonts.load('600 18px MiSans','开启报告'),
      document.fonts.load('400 24px num','0123456789')
    ]);
    return normal.length===1&&normal[0].weight==='400'&&
      semibold.length===1&&semibold[0].weight==='600'&&
      digits.length===1&&digits[0].family==='num';
  }));
  await page.keyboard.press('ArrowUp');
  await page.mouse.move(140,600);
  await page.mouse.down();
  await page.mouse.move(140,80,{steps:6});
  await page.mouse.up();
  if(!query){
    for(const action of ['close','mask','escape']){
      await tap('start');
      await page.waitForSelector('.cover-dialog[open]');
      if(action==='close')await tap('close');
      if(action==='mask')await page.touchscreen.tap(142,144);
      if(action==='escape')await page.keyboard.press('Escape');
      await page.waitForSelector('.cover-dialog[open]',{state:'detached'});
      await onlyCover();
    }
    await tap('consent');
    await onlyCover();
    await page.evaluate(()=>document.addEventListener('bill-action',e=>e.preventDefault(),{once:true}));
    await tap('start');
    await onlyCover();
    await tap('consent');
  }
  await onlyCover();
  const waiting=page.waitForRequest('**'+data);
  if(query)await tap('consent');
  await tap('start');
  if(!query)await tap('accept');
  await waiting;
  await page.waitForSelector('#app[data-page="loading"][aria-busy] #bill-loading');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.locator('#mount .page').count(),0);
  assert.deepEqual([...requests].sort(),[...initial,data].sort());
  const sky=page.locator('.loading-sky');
  const progress=page.locator('#bill-loading output');
  if(!query){
    // 数据尚未返回时，气球已开始上升，近云下移速度大于远云。
    const positions=()=>sky.evaluate(el=>['.loading-flight','.near','.far']
      .map(selector=>el.querySelector(selector).getBoundingClientRect().top));
    const [anchor,near,far]=await positions();
    await page.waitForTimeout(420);
    const [y,n,f]=await positions();
    assert(y<anchor);
    assert(n-near>f-far&&f-far>0);
    assert.equal(await progress.textContent(),'0%');
    // 气球上升后无缝接入升沉与轻摇。长时间等待也不碰到读数。
    assert(await sky.evaluate(el=>{
      const balloon=el.querySelector('.loading-flight'),image=balloon.querySelector('img');
      const animations=balloon.getAnimations({subtree:true});
      const timing=name=>animations.find(a=>a.animationName===name).effect.getTiming();
      const rise=timing('sky-rise'),bob=timing('sky-bob'),sway=timing('sky-sway');
      const end=rise.duration;
      if(rise.iterations!==1||[bob,sway].some(a=>a.delay!==end||a.iterations!==Infinity))return false;
      const meter=document.querySelector('.loading-meter').getBoundingClientRect();
      for(const a of animations)a.pause();
      const at=ms=>{
        for(const a of animations)a.currentTime=ms;
        const box=image.getBoundingClientRect();
        if(box.bottom>=meter.top)throw Error('气球遮挡进度');
        return {x:box.left+box.width/2,y:box.top+box.height/2};
      };
      const start=at(0),mid=at(end/2),peak=at(end),low=at(end+bob.duration);
      const before=at(end-1),after=at(end+1);
      const right=at(end+sway.duration*.25),left=at(end+sway.duration*.75);
      if(!(start.y-mid.y>mid.y-peak.y&&mid.y>peak.y&&
        Math.hypot(before.x-after.x,before.y-after.y)<.1&&
        Math.abs((peak.y+low.y)/2-el.clientHeight*.39)<1&&
        low.y-peak.y>5&&low.y-peak.y<14&&left.x<peak.x-1&&right.x>peak.x+1))return false;
      const later=end+32*bob.duration;
      if(Math.abs(at(later).y-peak.y)>1||Math.abs(at(later+bob.duration).y-low.y)>1)return false;
      return [...el.querySelectorAll('.near,.far,.edge,.right,.next-left,.next-right')].every(cloud=>{
        const [drift]=cloud.getAnimations();
        const {delay,duration,iterations}=drift.effect.getTiming();
        drift.pause();
        return iterations===Infinity&&[-1,1].every(offset=>{
          drift.currentTime=duration+delay+offset;
          return Number(getComputedStyle(cloud).opacity)<.01;
        });
      });
    }));
  }else assert.equal(await sky.evaluate(el=>el.getAnimations({subtree:true}).length),0);
  await page.evaluate(()=>{
    const meter=document.querySelector('.loading-meter');
    window.progressLog=[0];
    new MutationObserver(()=>progressLog.push(+meter.getAttribute('aria-valuenow')))
      .observe(meter,{attributes:true,attributeFilter:['aria-valuenow']});
  });
  resume();
  if(fault){
    await page.waitForSelector('#bill-loading button:visible');
    assert.equal(await page.getAttribute('#app','data-page'),'loading');
    if(fault==='data')assert.deepEqual([...requests].sort(),[...initial,data].sort());
    await page.tap('#bill-loading button');
  }
  await current(destination);
  const stats=await page.evaluate(()=>progressLog);
  assert(stats.length>3&&stats.at(-1)===100&&stats.every((n,i)=>!i||n>=stats[i-1]),JSON.stringify(stats));
  assert.equal(requests.filter(path=>path===data).length,fault==='data'?2:1);
  assert.equal(requests.filter(path=>path==='/report.js').length,fault==='module'?2:1);
  assert(await page.evaluate(()=>$('#bill-loading').hidden&&$('#bill-loading output').textContent==='100%'&&
    Object.keys(assets).every(k=>billLoader.bitmap(k)?.complete)&&
    document.fonts.size===3&&[...document.fonts].every(f=>f.status==='loaded')));
  assert.equal(await page.evaluate(()=>Object.keys(assets).length),reportFiles.length);
  for(const file of reportFiles){
    const retries=fault==='asset'&&file==='/assets/personality/hero1.webp'?1:0;
    assert.equal(requests.filter(p=>p===file).length,1+retries,file);
  }
  assert(!requests.some(p=>p.startsWith('/report/')));
  if(!query){
    assert.equal(new Set(requests).size,requests.length);
    const count=requests.length;
    for(const name of ['total','monthly','rhythm','highlight','carbon','member','personality']){
      await page.keyboard.press('ArrowUp');
      await current(name);
      await page.waitForTimeout(120);
    }
    // 先预览，再点渠道向宿主派发分享。关闭预览不翻页。
    await page.evaluate(()=>{
      window.actionLog=[];
      document.addEventListener('bill-action',e=>{
        actionLog.push(e.detail.action);
        if(e.detail.action==='share'){e.preventDefault();window.shared=e.detail;}
      });
    });
    await page.tap('.p9-share');
    await page.waitForSelector('.p9-share-modal[open] .p9-poster:visible');
    assert(await page.evaluate(()=>state.kind==='personality'&&!actionLog.length&&
      $('.p9-poster').naturalWidth===1125&&$('.p9-poster').naturalHeight===2376&&!$('.p9-share-tip').hidden));
    await page.tap('[data-channel=wechat]');
    assert(await page.evaluate(()=>shared.platform==='app'&&shared.channel==='wechat'&&shared.image.type==='image/png'));
    await page.tap('.p9-share-close');
    await page.waitForSelector('.p9-share-modal[open]',{state:'detached'});
    await page.tap('.p9-replay');
    await current('journey');
    assert.deepEqual(await page.evaluate(()=>actionLog),['share','replay']);
    await page.keyboard.press('ArrowDown');
    await current('cover');
    await tap('start');
    await current('journey');
    assert.deepEqual(requests.slice(count),[]);
    requests.length=0;
    await page.reload();
    await onlyCover(true);
    assert(!await page.isChecked('.cover-consent input'));
  }
  assert.deepEqual(errors,[]);
  console.log('通过',query||'封面 → 完整报告 → 重播 → 刷新',destination,fault||'');
  await page.close();
}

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

async function verify(browser,entry,reduce){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812},
    reducedMotion:reduce?'reduce':'no-preference'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.setDefaultTimeout(process.env.BILL_URL ? 90000 : 12000);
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
  assert.equal(await page.locator('img[src*="drawer-title"]').count(),0);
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
  // 气球从箱盖后升起，切入循环时保持相同位置。减少动态效果时直接展示原位。
  const balloon=page.locator('.journey .balloon');
  if(reduce)assert.equal(await balloon.evaluate(el=>el.getAnimations().length),0);
  else assert(await balloon.evaluate(el=>{
    const animations=el.getAnimations();
    const rise=animations.find(a=>a.animationName==='balloon-rise');
    const drift=animations.find(a=>a.animationName==='drift');
    if(!rise||!drift||getComputedStyle(el.parentElement).clipPath==='none')return false;
    const {delay,duration}=rise.effect.getTiming(),end=delay+duration;
    if(end!==drift.effect.getTiming().delay||drift.effect.getTiming().iterations!==Infinity)return false;
    for(const a of animations)a.pause();
    const at=t=>{
      for(const a of animations)a.currentTime=t;
      return el.getBoundingClientRect();
    };
    const frame=el.parentElement.getBoundingClientRect(),rim=frame.top+frame.height*499/1536;
    const start=at(0),mid=at(delay+duration*.35),last=at(end-1),first=at(end+1);
    return start.top>rim&&mid.top<rim&&mid.bottom>rim&&first.bottom<rim&&
      Math.abs(last.top-first.top)<.1&&Math.abs(last.left-first.left)<.1&&at(end+3000).top<first.top;
  }));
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


async function entrance(browser,url){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812}});
  const errors=[],requests=[];
  page.setDefaultTimeout(process.env.BILL_URL ? 90000 : 12000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{if(!r.url().startsWith('blob:'))requests.push(new URL(r.url()).pathname)});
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
      // WebKit 读取合成层透明度时，播放中的时间线仍可前进一帧。暂停后精确取样。
      fade.pause();
      const values=[0,.15,.5,.92].map(f=>{
        fade.currentTime=delay+duration*f;
        return Number(getComputedStyle(target).opacity);
      });
      fade.currentTime=t;
      fade.play();
      const ready=[...state.page.querySelectorAll('img[src]')].every(img=>img.closest('dialog')||img.complete&&img.naturalWidth);
      return [state.kind,sel,ready,...values];
    },selector);
    const [,,ready,start,early,mid,end]=info;
    assert(ready&&start===0&&early>0&&early<.65&&early<mid&&mid<end&&end>.95,JSON.stringify(info));
  };
  // 两朵云从相对的画面外侧入场，结束后内层仍持续漂移。
  const checkClouds=async()=>assert(await page.evaluate(()=>{
    const clouds=[...state.page.querySelectorAll('.sky > .prop,.bill-sky > .mist')];
    const frame=state.page.getBoundingClientRect();
    return clouds.length===2&&clouds.every((el,i)=>{
      const img=el.querySelector('img');
      const enter=el.getAnimations().find(a=>a.animationName==='cloud-enter');
      if(!enter||!img.getAnimations().some(a=>a.effect.getTiming().iterations===Infinity))return false;
      const {delay,duration}=enter.effect.getTiming();
      enter.pause();
      const at=f=>{
        enter.currentTime=delay+f*duration;
        return img.getBoundingClientRect();
      };
      const start=at(0),mid=at(.5),end=at(1);
      return i ? start.left>frame.right&&mid.left<frame.right&&end.left<mid.left
               : start.right<frame.left&&mid.right>frame.left&&end.right>mid.right;
    });
  }));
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
  await page.waitForSelector('.cover-start');
  await page.evaluate(()=>{$('.cover-consent input').click();$('.cover-start').click()});
  await current('journey');
  requests.length=0;
  await checkClouds();
  await check('.stage');
  await next('total');
  await checkClouds();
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
    if(i!==1)await choose(i,'[aria-label="花费最高月份所属季节"] button');
    assert.equal(await page.evaluate(()=>state.page.dataset.season),['spring','summer','autumn','winter'][i]);
    const month=[4,8,10,12][i];
    assert.deepEqual(await page.evaluate(()=>[
      state.page.querySelector('.monthly-row.high').getAttribute('aria-label'),
      state.page.querySelector('.monthly-lead').textContent,
      state.page.querySelector('.monthly-peak').textContent
    ]),[month+'月充电花费432元',month+'月充电花费最高','432元']);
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
  // 图片解码前就会设置 inert，等滚动监听实际就绪，再模拟用户滚到章图区域。
  await page.waitForFunction(()=>state.q('.p9-badges').inert&&typeof state.checkMedalVisibility==='function');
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
  await page.waitForFunction(()=>state.badgeButtons.every(b=>{
    const label=b.querySelector('span');
    return !label.getAnimations().length&&getComputedStyle(label).opacity==='1';
  }));
  assert.deepEqual(await page.evaluate(()=>actionChanges),[]);
  assert(await page.evaluate(()=>!state.q('.p9-actions').hidden&&!state.q('.p9-actions').getAnimations().length));
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('通过全页主视觉渐显、四季和时段、慢解码与快滑、勋章落章顺序、详情收回及短屏滚动，翻页请求为 0');
}

async function sharePreview(browser,url){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812},reducedMotion:'reduce'});
  const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url+'?page=personality&badgeCount=8&digits=long&platform=wechat');
  await page.tap('.cover-consent');await page.tap('.cover-start');
  await page.waitForSelector('#app[data-page=personality]:not([aria-busy]) .p9-share');
  page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
  await page.evaluate(()=>{
    window.dispatched=[];
    // 模拟浏览器不支持文件分享，防止测试调起系统分享面板。
    Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>false});
    document.addEventListener('bill-action',e=>{
      if(e.detail.action!=='share')return;
      if(e.detail.platform==='app'&&e.detail.channel==='wechat')return;
      e.preventDefault();
      dispatched.push([e.detail.platform,e.detail.channel,e.detail.image.type]);
    });
  });
  const select=async label=>{
    await page.tap('.debug-toggle');
    await page.locator('.p9-platforms').getByText(label,{exact:true}).tap();
    await page.waitForSelector('#scene-options',{state:'hidden'});
  };
  const show=async(platform,channels,height)=>{
    await page.tap('.p9-share');
    await page.waitForSelector('.p9-share-modal[open] .p9-poster:visible');
    assert.deepEqual(await page.locator('.p9-channels button:visible').allTextContents(),channels);
    const result=await page.evaluate(()=>{
      const img=$('.p9-poster'),sheet=$('.p9-share-sheet'),tip=$('.p9-share-tip');
      const box=img.getBoundingClientRect(),bubble=tip.getBoundingClientRect();
      const bottom=sheet.hidden?innerHeight:sheet.getBoundingClientRect().top;
      return [$('.p9-share-modal').dataset.platform,img.naturalWidth,img.naturalHeight,
        box.top>=0&&box.bottom<bubble.top&&bubble.bottom<bottom,
        sheet.hidden,tip.innerText.trim(),getComputedStyle(img).pointerEvents];
    });
    assert.deepEqual(result,[platform,1125,height,true,platform==='alipay','长按保存图片','auto']);
    await page.keyboard.press('ArrowDown');
    assert.equal(await page.locator('.p9-share-modal[open]').count(),1);
  };
  // 微信小程序只显示单个入口。海报高度由勋章行数决定，与视口高度无关。
  await show('wechat',['分享至'],2496);
  await page.tap('[data-channel="wechat-share"]');
  await page.keyboard.press('Escape');
  await page.waitForSelector('.p9-share-modal[open]',{state:'detached'});
  await page.setViewportSize({width:320,height:568});
  await select('支付宝小程序');
  await page.evaluate(()=>{state.scroller.scrollTop=state.scroller.scrollHeight});
  const scroll=await page.evaluate(()=>state.scroller.scrollTop);
  // 支付宝导出的 3 倍图直接在品牌胶囊下方结束，不保留 93px 扫码区。
  await show('alipay',[],2496-93*3);
  assert.doesNotMatch(await page.locator('.p9-poster').getAttribute('alt'),/微信|扫码|扫一扫/);
  await page.tap('.p9-poster');
  assert(await page.isVisible('.p9-share-tip'));
  await page.touchscreen.tap(9,180);
  await page.waitForSelector('.p9-share-modal[open]',{state:'detached'});
  assert(await page.evaluate(top=>state.scroller.scrollTop===top&&!$('.p9-poster').hasAttribute('src'),scroll));
  // 鸿蒙只拉起抽屉，不创建预览 URL，两个渠道仍可取得同一份 PNG。
  await select('鸿蒙');
  await page.tap('.p9-share');
  await page.waitForSelector('.p9-share-modal[open] [data-channel=wechat]:enabled');
  assert(await page.evaluate(()=>$('.p9-poster-stage').hidden&&!$('.p9-poster').hasAttribute('src')&&
    $('.p9-share-tip').hidden&&Math.abs($('.p9-share-sheet').getBoundingClientRect().bottom-innerHeight)<1));
  assert.deepEqual(await page.locator('.p9-channels button:visible').allTextContents(),['微信好友','朋友圈']);
  await page.tap('[data-channel=wechat]');
  await page.tap('[data-channel=moments]');
  await page.tap('.p9-share-close');
  // 鸿蒙没有预览区，合成失败时仍能看到原因并正常关闭。
  await page.evaluate(()=>{
    const proto=HTMLCanvasElement.prototype,original=proto.toBlob;
    proto.toBlob=function(cb){proto.toBlob=original;cb(null)};
  });
  await page.tap('.p9-share');
  await page.waitForSelector('.p9-share-status:visible');
  assert(await page.evaluate(()=>$('.p9-poster').hidden&&$('.p9-share-tip').hidden&&$('[data-channel=wechat]').disabled));
  await page.tap('.p9-share-close');
  await select('App');
  await page.tap('.debug-toggle');
  await page.evaluate(()=>{
    for(let i=0;i<8;i++)$('[aria-label="减少勋章"]').click();
    $('.debug-toggle').click();
  });
  await show('app',['微信好友','朋友圈'],2046);
  await page.tap('[data-channel=wechat]');
  assert(await page.evaluate(()=>!$('.p9-share-tip').hidden&&!$('.p9-share-status').textContent));
  await page.tap('[data-channel="moments"]');
  assert(await page.evaluate(()=>!$('.p9-share-tip').hidden&&!$('.p9-share-status').textContent));
  await page.tap('.p9-share-close');
  assert.deepEqual(await page.evaluate(()=>dispatched),[
    ['wechat','wechat-share','image/png'],['harmony','wechat','image/png'],
    ['harmony','moments','image/png'],['app','moments','image/png']
  ]);
  assert.deepEqual(requests,[]);
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('通过四种分享环境、常驻气泡、鸿蒙抽屉、短屏、长数字、渠道事件、返回及图片释放');
}

(async()=>{
  let browser;
  try{
    let url=process.env.BILL_URL;
    if(!url){
      await new Promise(r=>server.listen(0,'127.0.0.1',r));
      url='http://127.0.0.1:'+server.address().port+'/';
    }
    browser=await (process.env.BILL_BROWSER==='webkit'?webkit:chromium).launch();
    await consent(browser,url,'','journey');
    await consent(browser,url,'?page=personality&type=7','personality','asset');
    await consent(browser,url,'?page=total&scene=empty','station','data');
    await consent(browser,url,'?level=1','carbon','module');
    await sharePreview(browser,url);
    await verify(browser,url,true);
    await verify(browser,url,false);
    console.log('通过封面授权、抽屉、电流、重播和减少动态效果检查');
    await entrance(browser,url);
  }finally{
    await browser?.close();
    if(server.listening)server.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
