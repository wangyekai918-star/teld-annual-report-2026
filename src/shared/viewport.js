const $ = selector => document.querySelector(selector);
const root = $('#app'), mount = $('#mount');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v,a,b) => Math.min(b, Math.max(a,v));
let W, H, unit, state, pointer = null;

function size() {
  W = root.clientWidth;
  H = root.clientHeight;
  root.classList.toggle('compact', W/H >= .5);
  root.classList.toggle('dense', W/H > (state?.kind==='journey' ? .535 : .515));
  root.classList.toggle('tall', H > W*2218/1024);
  root.classList.toggle('short-window', H > window.innerHeight + 1);
  unit = Math.min(W/390,H/793);
  document.documentElement.style.fontSize = unit+'px';
  if (!state) return;
  if (state.kind==='cover') sizeCover(state);
  else billLoader.resize();
}
// iOS 在 dialog 关闭并恢复焦点时也可能匹配 :focus-visible，按实际操作方式控制。
document.addEventListener('pointerdown',()=>root.classList.remove('keyboard-nav'),true);
document.addEventListener('keydown',e=>{
  if(e.key==='Tab'||e.key.startsWith('Arrow'))root.classList.add('keyboard-nav');
},true);

window.addEventListener('resize',size);
