// 封面预备通用加载页，只有确认并开启报告后才请求数据和内页资源。
const billLoader=(()=>{
  const panel=$('#bill-loading');
  const view=createLoadingView(panel);
  const images=new Map(),fonts=new Set();
  let data,report,loading=false,complete=false;

  // 经典脚本支持局域网预览，也能从同目录离线打开。仅加载构建清单中的固定文件。
  function request(name){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const timeout=setTimeout(()=>finish(false),20000);
      function finish(ok){
        clearTimeout(timeout);
        script.onload=script.onerror=null;
        script.remove();
        if(ok&&script.payload)resolve(script.payload);
        else reject(new Error('无法加载 '+name));
      }
      script.onload=()=>finish(true);
      script.onerror=()=>finish(false);
      script.src='report/'+name+'.js';
      document.head.append(script);
    });
  }
  // HTTP 预览只读静态样例，离线预览改从相邻脚本读取同一份数据。
  async function requestData(){
    let sample;
    if(location.protocol==='file:')sample=await request('data');
    else{
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),20000);
      try{
        const response=await fetch('report/data.json',{
          cache:'no-store',credentials:'omit',signal:controller.signal
        });
        if(!response.ok)throw new Error('报告数据请求失败');
        sample=await response.json();
      }finally{clearTimeout(timeout);}
    }
    if(typeof sample?.companion?.met!=='string'||!sample.annual||!sample.longAnnual)
      throw new Error('报告数据不完整');
    return sample;
  }
  async function withinLimit(task){
    let timeout;
    try{
      return await Promise.race([task,new Promise((_,reject)=>{
        timeout=setTimeout(()=>reject(new Error('资源准备超时')),20000);
      })]);
    }finally{clearTimeout(timeout);}
  }
  async function prepare([kind,key,url,options]){
    if(kind==='font'){
      const id=key+':'+(options.weight||400);
      if(fonts.has(id))return;
      const face=new FontFace(key,'url("'+url+'") format("woff2")',options);
      await withinLimit(face.load());
      document.fonts.add(face);
      fonts.add(id);
      return;
    }
    if(images.has(key))return;
    const img=new Image();
    if(img.decode&&!url.startsWith('data:image/svg')){
      img.src=url;
      await withinLimit(img.decode());
    }else{
      try{
        await withinLimit(new Promise((resolve,reject)=>{
          img.onload=resolve;img.onerror=reject;img.src=url;
        }));
      }finally{img.onload=img.onerror=null;}
    }
    if(!img.naturalWidth&&!url.startsWith('data:image/svg'))throw new Error(key);
    images.set(key,img);
    assets[key]=url;
  }
  // HTTP 下读取同一份资源包，并利用下载事件统计字节。离线双击仍用经典脚本读取。
  // 资源包只有 JSON 数据，解析固定的构建包装，无需运行下载的代码。
  const received=new Map();
  let totalBytes=0;
  function update(){
    let bytes=0;
    for(const n of received.values())bytes+=n;
    const decoded=images.size+fonts.size;
    view.advance(8+76*bytes/totalBytes+15*decoded/report.total);
  }
  function requestBatch(name){
    const size=report.sizes[name];
    function record(n){
      received.set(name,Math.max(received.get(name)||0,Math.min(n,size)));
      update();
    }
    if(location.protocol==='file:'){
      return request(name).then(items=>{record(size);return items;});
    }
    return new Promise((resolve,reject)=>{
      const xhr=new XMLHttpRequest();
      // 网速慢但仍有数据时继续等，连续 20 秒没有响应才允许重试。
      let timer;
      function monitor(){
        clearTimeout(timer);
        timer=setTimeout(()=>xhr.abort(),20000);
      }
      xhr.onprogress=e=>{
        monitor();
        // 对端启用压缩时，下载比例按响应提供的总长度换算。
        record(e.lengthComputable&&e.total?size*e.loaded/e.total:e.loaded);
      };
      xhr.onloadend=()=>clearTimeout(timer);
      xhr.onerror=xhr.onabort=()=>reject(new Error('无法加载 '+name));
      xhr.onload=()=>{
        try{
          if(xhr.status<200||xhr.status>=300)throw new Error(name);
          const body=xhr.responseText.trimEnd();
          const prefix="'use strict';\ndocument.currentScript.payload=";
          if(!body.startsWith(prefix)||!body.endsWith(';'))throw new Error('无效的资源包 '+name);
          const items=JSON.parse(body.slice(prefix.length,-1));
          if(!Array.isArray(items))throw new Error(name);
          record(size);
          resolve(items);
        }catch(error){reject(error);}
      };
      xhr.open('GET','report/'+name+'.js');
      xhr.send();
      monitor();
    });
  }
  const finished=new Set();
  async function load(){
    if(!coverAccepted||loading||complete)return;
    loading=true;
    view.start();
    root.setAttribute('aria-busy','true');
    try {
      // 先让独立加载页呈现，再读示例数据。接入 App 时真实授权和数据校验由宿主与服务端完成。
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      if(!data)data=await requestData();
      view.advance(4);
      if(!report){
        const init=await request('entry');
        report=init();
        totalBytes=Object.values(report.sizes).reduce((a,b)=>a+b,0);
      }
      update();
      const queue=report.groups.filter(name=>!finished.has(name));
      // 三个并发位置，每个位置一次只解码一份素材。重试时保留已就绪的字体和图片。
      let error;
      async function worker(){
        while(queue.length&&!error){
          const name=queue.shift();
          try{
            const batch=await requestBatch(name);
            for(const item of batch){
              if(error)return;
              await prepare(item);
              update();
            }
            finished.add(name);
          }catch(e){error=e;}
        }
      }
      await Promise.all([worker(),worker(),worker()]);
      if(error)throw error;
      if(images.size+fonts.size!==report.total)throw new Error('资源清单不完整');
      await withinLimit(document.fonts.ready);
      await view.finish();
      await report.start();
      complete=true;
      await view.leave();
    }catch(e){
      console.error(e);
      view.fail();
    }finally{
      root.removeAttribute('aria-busy');
      loading=false;
    }
  }
  function open(){
    if(!coverAccepted||state?.kind!=='cover'||loading)return;
    if(complete){report.replay();return;}
    state.page.inert=true;
    state=null;
    pointer=null;
    mount.replaceChildren();
    root.dataset.page='loading';
    document.title='正在准备 · 2026 年度充电报告';
    $('meta[name=theme-color]').content='#65bcf3';
    load();
  }
  view.retry.onclick=load;
  return {open,resize:()=>report?.resize(),bitmap:key=>images.get(key),get data(){return data;}};
})();
