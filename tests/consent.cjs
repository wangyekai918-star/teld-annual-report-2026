// node tests/consent.cjs 使用临时端口验证手机预览脚本，也可以指定 BILL_URL 检查正在运行的预览。
const assert=require('node:assert/strict');
const {resolve}=require('node:path');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const {chromium}=require('playwright');
let local;
async function preview(){
  if(process.env.BILL_URL)return process.env.BILL_URL;
  local=spawn('python3',['-u','-c',`
import runpy
m=runpy.run_path('手机预览.command')
with m['ThreadingHTTPServer'](('127.0.0.1',0),m['Bill']) as server:
    print(server.server_port)
    server.serve_forever()
`],{cwd:resolve(__dirname,'..'),stdio:['ignore','pipe','inherit']});
  const [port]=await Promise.race([once(local.stdout,'data'),
    once(local,'exit').then(()=>{throw Error('预览未启动')})]);
  return 'http://127.0.0.1:'+String(port).trim()+'/';
}

async function run(browser,url,query,destination,fault){
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:375,height:812},
    reducedMotion:query?'reduce':'no-preference'});
  page.setDefaultTimeout(process.env.BILL_URL ? 90000 : 12000);
  const errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  // Pages 项目发布在子目录，断言保留相对于项目根目录的请求路径。
  const base=new URL('.',url);
  page.on('request',req=>{
    const target=new URL(req.url());
    requests.push(target.origin===base.origin&&target.pathname.startsWith(base.pathname)
      ? '/'+target.pathname.slice(base.pathname.length) : target.href);
  });
  const current=type=>page.waitForSelector('#app:not([aria-busy])[data-page="'+type+'"] .'+type);
  const tap=part=>page.tap('.cover-'+part);
  const onlyCover=async()=>{
    await current('cover');
    assert(await page.evaluate(()=>!coverAccepted&&billLoader.data===undefined&&
      $('#bill-loading').hidden&&!$('#journey')&&Object.keys(assets).every(k=>k.startsWith('cover-'))&&
      [...document.fonts].every(f=>['CoverSans','LoadingMiSans','num'].includes(f.family))));
    assert.deepEqual(requests,['/']);
  };
  let resume;
  const blocked=new Promise(resolve=>resume=resolve);
  const data='/report/data.json';
  await page.route('**'+data,async route=>{
    await blocked;
    if(fault==='data'&&requests.filter(path=>path===data).length===1)return route.abort();
    return route.continue();
  });
  if(fault==='asset')await page.route('**/report/personality.js',r=>r.abort(),{times:1});
  await page.goto(url+query);
  // 封面上已准备好通用画面，但没有触发任何报告请求。
  await page.waitForFunction(()=>[...document.fonts].filter(f=>
    ['LoadingMiSans','num'].includes(f.family)&&f.status==='loaded').length===2&&
    [...document.querySelectorAll('#bill-loading img')].every(i=>i.complete&&i.naturalWidth));
  await onlyCover();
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
  assert.deepEqual(requests,['/',data]);
  const flight=page.locator('.loading-flight');
  const progress=page.locator('#bill-loading output');
  if(!query){
    const y=async()=>flight.evaluate(el=>el.getBoundingClientRect().top);
    const start=await y();
    await page.waitForTimeout(420);
    assert((await y())<start-4);
    assert.equal(await progress.textContent(),'0%');
    // 模拟等待 30 秒，气球留在画面内并保持悬浮，百分比尚未收到数据。
    assert(await flight.evaluate(el=>{
      const rise=el.getAnimations()[0],hover=el.querySelector('img').getAnimations()[0];
      rise.currentTime=30000;
      const box=el.getBoundingClientRect();
      return box.top>0&&box.bottom<document.querySelector('.loading-meter').getBoundingClientRect().top&&
        hover.effect.getTiming().iterations===Infinity&&hover.playState==='running';
    }));
  }else assert.equal(await flight.evaluate(el=>el.getAnimations({subtree:true}).length),0);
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
    if(fault==='data')assert.deepEqual(requests,['/',data]);
    await page.tap('#bill-loading button');
  }
  await current(destination);
  const stats=await page.evaluate(()=>progressLog);
  assert(stats.length>3&&stats.at(-1)===100&&stats.every((n,i)=>!i||n>=stats[i-1]),JSON.stringify(stats));
  assert.equal(requests.filter(path=>path===data).length,fault==='data'?2:1);
  assert.equal(requests.filter(path=>path==='/report/entry.js').length,1);
  assert.equal(requests.filter(path=>path==='/report/personality.js').length,fault==='asset'?2:1);
  assert(await page.evaluate(()=>$('#bill-loading').hidden&&$('#bill-loading output').textContent==='100%'&&
    Object.keys(assets).filter(k=>!k.startsWith('cover-')).every(k=>billLoader.bitmap(k)?.complete)&&
    [...document.fonts].filter(f=>['num','MiSans'].includes(f.family)&&f.status==='loaded').length===3));
  if(!query){
    assert.equal(new Set(requests).size,requests.length);
    const count=requests.length;
    for(const name of ['total','monthly','rhythm','highlight','carbon','member','personality']){
      await page.keyboard.press('ArrowUp');
      await current(name);
      await page.waitForTimeout(120);
    }
    // 分享按钮留给 App 接入，网页点击不得触发分享、弹窗或翻页。
    await page.evaluate(()=>{
      window.actionLog=[];
      document.addEventListener('bill-action',e=>actionLog.push(e.detail.action));
    });
    await page.tap('.p9-share');
    assert(await page.evaluate(()=>state.kind==='personality'&&!$('.p9-share').onclick&&
      !$('.p9-poster')&&!$('dialog[open]')&&!actionLog.length));
    await page.tap('.p9-replay');
    await current('journey');
    assert.deepEqual(await page.evaluate(()=>actionLog),['replay']);
    await page.keyboard.press('ArrowDown');
    await current('cover');
    await tap('start');
    await current('journey');
    assert.equal(requests.length,count);
    requests.length=0;
    await page.reload();
    await onlyCover();
    assert(!await page.isChecked('.cover-consent input'));
  }
  assert.deepEqual(errors,[]);
  console.log('通过',query||'封面 → 完整报告 → 重播 → 刷新',destination,fault||'');
  await page.close();
}
(async()=>{
  let browser;
  try{
    const url=await preview();
    browser=await chromium.launch();
    await run(browser,url,'','journey');
    await run(browser,url,'?page=personality&type=7','personality','asset');
    await run(browser,url,'?page=total&scene=empty','station','data');
    await run(browser,url,'?level=1','carbon');
  }finally{
    local?.kill();
    await browser?.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
