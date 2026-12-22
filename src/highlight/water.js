// 海面只覆盖 1080 × 1080 海湾图的第 600～1020 行。透明区域始终露出原画。
const bayTop=600,bayHeight=420,baySize=1080;
let baySurface=null,bayField=null;
function bayWaterSource() {
  const tile=document.createElement('canvas');
  tile.width=baySize;tile.height=bayHeight;
  const c=tile.getContext('2d');
  c.translate(0,-bayTop);
  c.drawImage(billLoader.bitmap('harbor'),0,0);
  const land=new Path2D(
    'M-30 540H1110V614L1010 612 907 612 785 612 690 612 590 613 405 615 274 617 0 622H-30Z '+
    // 镜筒、绒毛和支架。两组边缘之间的小孔保留底图。
    'M574 703Q578 650 623 619Q656 596 705 633L834 693 920 736Q942 744 949 774 '+
    'Q991 786 973 826Q964 846 910 859Q906 899 868 914L868 921 '+
    'Q919 928 915 966L909 997 688 1024 705 954Q709 926 753 915Q705 895 709 814 '+
    'L697 807 642 769Q563 745 574 703Z '+
    // 栏杆、绳索和三个木桩。
    'M-30 950Q10 914 86 935Q111 942 111 980Q218 1043 353 980 '+
    'Q352 919 422 924Q489 921 484 981Q599 1036 703 980L889 990 975 983 '+
    'Q979 908 1100 934L1110 1090H-30Z');
  c.globalCompositeOperation='destination-out';
  c.fill(land);
  c.lineJoin='round';
  // 向水面一侧过渡，保证画布和原画交界处没有硬边。
  for(const [width,alpha] of [[44,.12],[30,.24],[20,.43],[10,.74],[5,1]]) {
    c.globalAlpha=alpha;c.lineWidth=width;c.stroke(land);
  }
  return tile;
}

// 预计算一块可无缝平铺的波面，RG 是两个方向的斜率，B 是高度。
// 各波长和方向的叠加只在首次进入时计算，移动端逐帧只需采样。
function bayWaveField() {
  const n=128,field=new Float32Array(n*n*3),pixels=new Uint8Array(n*n*4);
  const table=Float32Array.from({length:n},(_,i)=>sin(i*tau/n));
  for(let k=0;k<43;k++) {
    const a=2.39996*k+.52;
    const x=Math.round(cos(a)*(2+k%6)),y=3+(k*17%9);
    const weight=1/Math.hypot(x,y),phase=(k*37+k*k*13)&127;
    for(let j=0;j<n;j++) {
      let p=j*y+phase;
      for(let i=0,b=j*n*3;i<n;i++,b+=3,p+=x) {
        const slope=table[(p+32)&127]*weight;
        field[b]+=x*slope;field[b+1]+=y*slope;field[b+2]+=table[p&127]*weight;
      }
    }
  }
  for(let j=0;j<3;j++) {
    let sum=0;
    for(let i=j;i<field.length;i+=3)sum+=field[i]**2;
    const scale=39*n/Math.sqrt(sum);
    for(let i=0;i<n*n;i++)pixels[i*4+j]=clamp(Math.round(128+field[i*3+j]*scale),0,255);
  }
  for(let i=3;i<pixels.length;i+=4)pixels[i]=255;
  return pixels;
}

function bayWaterGL(canvas,source,field) {
  const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,
    depth:false,stencil:false,powerPreference:'low-power'});
  if(!gl)return null;
  const program=gl.createProgram();
  function compile(type,code) {
    const sh=gl.createShader(type);
    gl.shaderSource(sh,code);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh);
  }
  compile(gl.VERTEX_SHADER,`#version 300 es
    out vec2 uv;
    void main(){
      vec2 q=vec2(gl_VertexID & 1,gl_VertexID >> 1);
      gl_Position=vec4(q.x*2.-1.,1.-2.*q.y,0.,1.);
      uv=q;
    }`);
  compile(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec2 uv;
    out vec4 color;
    uniform sampler2D harbor,field,sail;
    uniform float t;
    uniform vec3 hull;
    uniform vec4 bursts[3];
    vec3 waves(vec2 p) {
      return (texture(field,p).rgb-vec3(.502))*4.7;
    }
    void main(){
      float mask=texture(harbor,uv).a;
      if(mask<.008){color=vec4(0.);return;}
      float z=uv.y;
      // 透视下的远处波纹更密，近处波幅更大。三个波系以不同速度和方向传播。
      float depth=.43+.57*z;
      vec2 p=vec2((uv.x-.5)*1.58,z*1.72)/depth;
      vec3 a=waves(p+vec2(.021,-.045)*t);
      vec3 b=waves(p*vec2(1.56,1.74)+vec2(-.034,.033)*t+vec2(.32,.77));
      vec3 fine=waves(p*vec2(3.65,3.08)+vec2(.053,-.067)*t);
      vec3 surface=a+.55*b+.24*fine;
      vec2 slope=surface.xy;
      vec2 rel=(vec2(uv.x,z*(420./1080.))-hull.xy)/.123;
      float dist=length(vec2(rel.x*.74,rel.y*2.1));
      float wake=exp(-dist*3.7)*sin(26.*dist-3.6*t);
      slope.y+=.82*wake;
      float height=a.z+.37*b.z+.14*fine.z+.45*wake;
      vec2 delta=vec2(3.25*slope.x+1.4*slope.y,3.55*height+.69*slope.y)*depth;
      vec2 sampleUV=uv+delta*mask/vec2(1080.,420.);
      vec3 base=texture(harbor,sampleUV).rgb;
      float lamps=smoothstep(.25,.92,base.r);
      // 反光来自局部法线。保留原画夜色和纤维纹理，光在波峰上自然聚散。
      float tilt=.72*slope.y+.21*slope.x;
      float glint=smoothstep(.36,1.7,tilt);
      vec3 sea=base*(1.+(.058*tilt+.023*height)*(.55+.55*z));
      sea+=vec3(.03,.051,.087)*glint*(.37+.78*z);
      sea+=vec3(.18,.112,.072)*lamps*clamp(tilt,-1.,1.);
      // 烟花用原始横坐标、实际颜色和余辉照亮朝向光源的波峰。
      float reflectedX=uv.x+(.043+.081*z)*slope.x+.022*b.y;
      vec3 light=vec3(0.);
      for(int i=0;i<3;i++){
        vec4 glow=bursts[i];
        float x=(reflectedX-glow.x)/(.06+.09*z);
        light+=glow.yzw/(1.+x*x);
      }
      float facet=smoothstep(.32,1.55,tilt+.32*fine.y+.37*b.x);
      sea+=light*(.055+.26*facet+.125*glint)*exp(-2.85*z);
      // 船身向下镜像，经波浪打散、逐渐消隐；接触处保留柔和的遮光。
      if(abs(rel.x)<.82 && rel.y>-.13 && rel.y<.58){
        float d=rel.y-hull.z*rel.x+.023;
        float h=d+.018*height+.04*fine.y+.022*b.y;
        vec2 q=vec2(.5+rel.x+.072*slope.x+.067*fine.x,clamp(.965-h*2.82,.1,.966));
        vec4 reflected=textureLod(sail,clamp(q,0.,1.),2.45);
        float inside=smoothstep(-.04,.018,d)*(1.-smoothstep(.035,.266,d));
        float darkness=exp(-10.*rel.x*rel.x-143.*d*d);
        sea*=1.-.49*darkness;
        sea=mix(sea,reflected.rgb,reflected.a*inside*(.37+.115*glint));
      }
      color=vec4(clamp(sea,0.,1.)*mask,mask);
    }`);
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const loc=name=>gl.getUniformLocation(program,name);
  for(const [i,name,img] of [[0,'harbor',source],[1,'field',field],[2,'sail',billLoader.bitmap('harbor-sail')]]) {
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    const wrap=i===1?gl.REPEAT:gl.CLAMP_TO_EDGE;
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,wrap);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    if(i===1)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,128,0,gl.RGBA,gl.UNSIGNED_BYTE,img);
    else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    if(i===2){
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    }
    gl.uniform1i(loc(name),i);
  }
  if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('海面纹理加载失败');
  const tm=loc('t'),hull=loc('hull'),lights=loc('bursts[0]');
  return {
    canvas,
    resize(w) {
      const pixels=Math.round(w*Math.min(devicePixelRatio||1,2));
      if(canvas.width!==pixels||canvas.height!==Math.round(pixels*bayHeight/baySize)){
        canvas.width=pixels;canvas.height=Math.round(pixels*bayHeight/baySize);
        gl.viewport(0,0,canvas.width,canvas.height);
      }
    },
    draw(t,boat,flashes) {
      gl.uniform1f(tm,t);gl.uniform3fv(hull,boat);gl.uniform4fv(lights,flashes);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    }
  };
}

// 无 WebGL 时只在小画布上采样水面，降低刷新频率，保留同一块前景遮罩。
function bayWater2D(source,field) {
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  if(!g)return null;
  const w=432,h=168;
  canvas.width=w;canvas.height=h;g.drawImage(source,0,0,w,h);
  const base=g.getImageData(0,0,w,h).data,out=g.createImageData(w,h);
  const sample=new Uint16Array(w*h);
  for(let y=0,k=0;y<h;y++) {
    const depth=.43+.57*y/h;
    for(let x=0;x<w;x++,k++)
      sample[k]=((Math.floor(x*128*1.58/w/depth)&127)+128*(Math.floor(y*128*1.72/h/depth)&127))*4;
  }
  let frame=-1;
  return {canvas,resize(){},draw(t) {
    if(frame===Math.floor(t*24))return;
    frame=Math.floor(t*24);
    const phase=128*(1-t*.045%1),off=Math.floor(phase)*512,frac=phase%1;
    const data=out.data;
    for(let i=0,k=0;k<sample.length;i+=4,k++) {
      const mask=base[i+3];
      if(!mask)continue;
      const p=(sample[k]+off)&65535,q=(p+512)&65535;
      const amp=mask/255;
      const height=(lerp(field[p+2],field[q+2],frac)-128)*.024*amp;
      const shift=(lerp(field[p],field[q],frac)-128)*.028*amp;
      const dx=Math.floor(shift),dy=Math.floor(height),a=shift-dx,b=height-dy;
      const ix=i+4*(dx+dy*w),iy=ix+w*4;
      if(ix<0||iy+7>=data.length||k%w<4||k%w>w-5)continue;
      const light=1+(lerp(field[p+1],field[q+1],frac)-128)*.0013;
      for(let j=0;j<3;j++)data[i+j]=lerp(lerp(base[ix+j],base[ix+j+4],a),
        lerp(base[iy+j],base[iy+j+4],a),b)*light;
      data[i+3]=mask*.78;
    }
    g.putImageData(out,0,0);
  }};
}

function initBaySurface(s) {
  if(reduce)return;
  if(!baySurface) {
    const source=bayWaterSource(),field=bayField=bayWaveField();
    const canvas=document.createElement('canvas');
    try { baySurface=bayWaterGL(canvas,source,field); }
    catch(e) { console.warn('海面切换为 Canvas 2D',e); }
    if(baySurface) {
      canvas.addEventListener('webglcontextlost',()=>{
        const fallback=bayWater2D(source,field);
        if(fallback) {
          fallback.canvas.className='bay-water';
          canvas.replaceWith(fallback.canvas);baySurface=fallback;
        } else {canvas.remove();baySurface=null;}
      },{once:true});
    } else baySurface=bayWater2D(source,field);
  }
  if(!baySurface)return;
  const canvas=baySurface.canvas;
  canvas.className='bay-water';
  s.stage.insertBefore(canvas,s.boat);
}

// 采样着水点附近的长波。左右舷的平均高度决定起伏，高差决定轻微的倾角。
function baySwell(x,t) {
  const z=(.76*baySize-bayTop)/bayHeight,depth=.43+.57*z;
  const u=((x-.5)*1.58/depth+.021*t)*128-.5;
  const v=(z*1.72/depth-.045*t)*128-.5;
  const i=Math.floor(u),j=Math.floor(v);
  const a=4*(i&127)+2,b=4*((i+1)&127)+2;
  const p=(j&127)*512,q=((j+1)&127)*512;
  const upper=lerp(bayField[p+a],bayField[p+b],u-i);
  const lower=lerp(bayField[q+a],bayField[q+b],u-i);
  return (lerp(upper,lower,v-j)-128)/54;
}
function drawBaySurface(s,time) {
  if(reduce||!baySurface)return;
  const drift=.08-.087*cos(time*.402),boat=s.hull;
  boat[0]=.08+(.5+drift)*.123;
  const left=baySwell(boat[0]-.028,time),right=baySwell(boat[0]+.028,time);
  const bob=.013*sin(1.48*time+.92)-.009*(left+right);
  const rock=.025*sin(time*1.52)+.016*(left-right);
  boat[1]=.76-bayTop/baySize+.123*bob;
  boat[2]=rock;
  s.boat.style.transform='translate3d('+drift*100+'%,'+bob*100+'%,0) rotate('+rock+'rad)';
  baySurface.draw(time,boat,s.fireworks?.lights||s.dark);
}
