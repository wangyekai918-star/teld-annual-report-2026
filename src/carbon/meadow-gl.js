// 只绘制插画底部 202 个逻辑像素。所有场景复用一个 WebGL 上下文。
const grassTop = 642, grassBottom = 844;
let grassGPU = null, canvasOnly = reduce;

function resizeMeadow(s,ratio) {
  fitCanvas(s.grassLayer,grassTop,grassBottom,ratio);
  if (s.grassCtx) s.grassCtx = context2D(s.grassLayer,grassTop,grassBottom);
  if (grassGPU?.owner === s) grassGPU.resize();
}

// 旧页淡出时按相同风的时刻绘制一次静帧，避免从 GPU 读回像素。
// 上下文丢失时也用这个入口接管当前页，后续帧继续用 Canvas 2D。
function detachMeadow(gpu) {
  const s = gpu.owner;
  if (!s) return;
  gpu.owner = null;
  const layer = gpu.canvas.cloneNode(false);
  gpu.canvas.replaceWith(layer);
  s.grassLayer = layer;
  s.grassCtx = context2D(layer,grassTop,grassBottom);
  meadow2D(s.grassCtx,s,gpu.lastTime);
}

function attachMeadow(s) {
  if (!canvasOnly) {
    try {
      if (!grassGPU) grassGPU = createMeadowGPU(s.grassLayer.cloneNode(false),s.tufts);
      if (grassGPU) {
        detachMeadow(grassGPU);
        grassGPU.load(s);
        return;
      }
    } catch (error) {
      console.warn('草地切换为 Canvas 2D',error);
    }
    grassGPU = null;
    canvasOnly = true;
  }
  s.grassCtx = context2D(s.grassLayer,grassTop,grassBottom);
}

function drawMeadow(s,t) {
  if (!s.grass) {
    s.grass = plant(s);
    attachMeadow(s);
  }
  if (s.grassCtx) meadow2D(s.grassCtx,s,t);
  else grassGPU.draw(t);
}

function createMeadowGPU(canvas,atlas) {
  const gl = canvas.getContext('webgl2',{
    alpha:true, premultipliedAlpha:true, antialias:false, depth:false, stencil:false
  });
  if (!gl) return null;
  const program = gl.createProgram();
  function shader(type,source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh,source);
    gl.compileShader(sh);
    gl.attachShader(program,sh);
    gl.deleteShader(sh);
  }

  // 每个实例存放根部坐标、尺寸、风场参数和图集坐标。弯曲公式与 meadow2D 相同。
  shader(gl.VERTEX_SHADER,`#version 300 es
    precision highp float;
    layout(location=0) in vec4 pos;
    layout(location=1) in vec4 flow;
    layout(location=2) in vec4 tex;
    uniform float t;
    out vec2 uv;
    out float alpha;
    void main() {
      float tm = t + flow.x;
      float front = 0.5 + 0.5*cos(1.51*tm - 0.67 + 0.35*sin(0.83*tm));
      front = front*front*front;
      float wind = 0.1*sin(2.54*tm) + 0.12*sin(3.47*tm + pos.w*1.8) + 0.56*front
                 + 0.08*sin(flow.y - 5.2*t) + 0.052*sin(6.9*t + tex.z);
      float bend = clamp(flow.z + wind*flow.w, -0.59, 1.27);
      vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
      vec2 local = (corner - vec2(0.5,0.867))*pos.z;
      local.y *= 1.0 - 0.21*bend*bend;
      vec2 xy = pos.xy + vec2(local.x - bend*local.y,local.y);
      vec2 scale = vec2(390.0, ${grassBottom - grassTop}.0);
      vec2 point = (xy - vec2(0.0,${grassTop}.0))/scale;
      gl_Position = vec4(point*vec2(2.0,-2.0) + vec2(-1.0,1.0),0.0,1.0);
      alpha = tex.w*(0.8 + 0.2*front);
      uv = (tex.xy + corner*96.0)/vec2(${atlas.naturalWidth}.0,${atlas.naturalHeight}.0);
    }`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    in vec2 uv;
    in float alpha;
    uniform sampler2D atlas;
    out vec4 color;
    void main() { color = texture(atlas,uv)*alpha; }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const time = gl.getUniformLocation(program,'t');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  for (let i=0;i<3;i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,4,gl.FLOAT,false,48,i*16);
    gl.vertexAttribDivisor(i,1);
  }
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);

  const gpu = {
    canvas, owner:null, lastTime:0,
    resize() {
      gl.viewport(0,0,canvas.width,canvas.height);
    },
    load(s) {
      const data = new Float32Array(s.grass.length*12);
      let i = 0;
      for (const r of s.grass) {
        data.set([r.x,r.y,r.size,r.depth,r.windOffset,r.wave,r.lean,r.flex,r.tx,r.ty,r.phase,r.alpha],i);
        i += 12;
      }
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('草地资源上传失败');
      const layer = s.grassLayer;
      if (canvas.width !== layer.width) canvas.width = layer.width;
      if (canvas.height !== layer.height) canvas.height = layer.height;
      this.resize();
      layer.replaceWith(canvas);
      s.grassLayer = canvas;
      this.owner = s;
    },
    draw(t) {
      this.lastTime = t;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(time,t);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,this.owner.grass.length);
    }
  };
  canvas.addEventListener('webglcontextlost',()=>{
    if (grassGPU !== gpu) return;
    detachMeadow(gpu);
    grassGPU = null;
    canvasOnly = true;
  });
  return gpu;
}
