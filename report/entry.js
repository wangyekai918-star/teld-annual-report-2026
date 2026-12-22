'use strict';
document.currentScript.payload=()=>{
document.head.appendChild(document.createElement("style")).textContent=".scene, header, .facts { position: absolute; z-index: 2; inset-inline: var(--pad); }\n.scene {\n  top: var(--start); display: flex; align-items: center;\n  font-size: 34rem; font-weight: 600; line-height: 1.2; letter-spacing: .45rem; color: var(--accent);\n}\n.scene:after {\n  content: ''; width: 24rem; height: 22rem; margin: -25rem 0 0 3rem;\n  filter: brightness(.68) saturate(2) hue-rotate(31deg);\n  background: center/contain no-repeat url(\"data:image/svg+xml,%3Csvg viewBox='0 0 27 23' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 12L5 3M10 15L20 5M14 21L23 18' stroke='%23fff577' stroke-width='3.1' stroke-linecap='round'/%3E%3C/svg%3E\");\n}\nheader { top: calc(var(--start) + 63rem); line-height: 1.5; }\n.carbon .intro, .carbon .caption { letter-spacing: .22rem; }\n.carbon .number { display: flex; align-items: baseline; white-space: nowrap; margin: 3rem 0; gap: 8rem; line-height: 1.07; }\n.carbon .value { font: 62rem/1.1 num, sans-serif; color: var(--accent); }\n.carbon .unit { font-size: 24rem; font-weight: 600; color: var(--accent); }\n.facts { top: calc(var(--start) + 194rem); line-height: 1.65; }\n.metric {\n  display: inline-flex; align-items: baseline;\n  line-height: 1.6; gap: 4rem; min-height: 37rem;\n  letter-spacing: .23rem; white-space: nowrap;\n}\n.metric b { color: var(--accent); font: 23rem/1.27 num, sans-serif; letter-spacing: 0; }\n.metric small { color: var(--accent); font: 1em num, sans-serif; margin-left: -1rem; }\n/* \u4ee5\u5185\u5bb9\u533a\u800c\u975e\u5916\u90e8\u7a97\u53e3\u7684\u5bbd\u9ad8\u6bd4\u9009\u62e9\u95f4\u8ddd\u3002 */\nmain.compact { --start: 6.7%; }\n.compact header { top: calc(var(--start) + 54rem); }\n.compact .facts { top: calc(var(--start) + 177rem); }\n.compact .carbon .value { font-size: 55rem; }\nmain.dense { --start: 5.2%; }\n.dense header { top: calc(var(--start) + 48rem); }\n.dense .facts { top: calc(var(--start) + 171rem); }\n\n/* \u4e0e P7 \u5171\u7528 390 \u5bbd\u5ea6\u5355\u4f4d\uff0c\u539f\u59cb\u884c\u674e\u7bb1\u8bbe\u8ba1\u5bbd 375\u3002 */\nmain[data-page=journey] { --paper:#daf7f2; }\n.journey { --paper:#daf7f2; --accent:#006e71; color:#183e45; --start:8.4%; }\n.journey .art { background:linear-gradient(90deg,#eefcee,#c3f2f6); }\n/* \u5165\u573a transform \u7ed3\u675f\u540e\uff0c\u8349\u5730\u753b\u5e03\u4ecd\u7559\u5728\u63d2\u753b\u5185\uff0c\u4fdd\u6301\u56fe\u5c42\u987a\u5e8f\u3002 */\n.journey .stage { aspect-ratio:1024 / 2688; bottom:var(--crop,0px); transform-origin:50% 79%; will-change:auto; isolation:isolate; }\n.journey .stage img { display:block; pointer-events:none; }\n.journey .stage .world { width:100%; height:auto; }\n.journey .stage .layer, .journey .stage .strip { width:100%; aspect-ratio:1024/1536; position:absolute; left:0; bottom:0; }\n.journey .stage .prop { position:absolute; height:auto; }\n.journey .copy { position:absolute; top:max(var(--start),calc(env(safe-area-inset-top,0px) + 7px)); inset-inline:var(--pad); z-index:3; white-space:nowrap; }\n.journey h1 { font:600 27.04rem/37.44rem MiSans,sans-serif; color:var(--accent); }\n.journey .copy p { line-height:26rem; letter-spacing:0.1872rem; }\n.journey .intro { margin-top:6.24rem; }\n.journey .since { margin-top:24.96rem; }\n.journey .number { display:flex; align-items:baseline; margin:1.04rem 0 0; gap:8.32rem; color:var(--accent); }\n.journey .value { font:64.48rem/1.12 num,sans-serif; }\n.journey .unit { font:600 24.96rem/1 MiSans,sans-serif; }\n.journey .copy .wish { margin-top:12.48rem; letter-spacing:0.2496rem; }\n.compact .journey { --start:6.5%; }\n.dense .journey { --start:5.3%; }\n.compact .journey .since { margin-top:18.72rem; }\n.dense .journey .since { margin-top:12.48rem; }\n.dense .journey .copy .wish { margin-top:7.28rem; }\n.journey .sky { transform:translateY(var(--sky-y,0px)); }\n.cloud { left:8.4%; top:20.1%; width:19%; animation:cloud 17s ease-in-out infinite alternate; }\n.puff { left:86.5%; top:12.9%; width:10.8%; animation:cloud 14s -5s ease-in-out infinite alternate-reverse; }\n.balloon { left:63.7%; top:9%; width:18%; transform-origin:50% 32%; animation:drift 8.6s ease-in-out infinite; }\n@keyframes cloud { from {transform:translate3d(-13%,5%,0);} to {transform:translate3d(18%,-6%,0);} }\n@keyframes drift {\n  0%,100% { transform:translate3d(-2%,1%,0) rotate(3deg); }\n  47% { transform:translate3d(6%,-9%,0) rotate(-3deg); }\n  76% { transform:translate3d(2%,-4%,0) rotate(-1deg); }\n}\n.roadway { position:absolute; width:100%; left:0; top:46%; height:19%;\n  clip-path:polygon(8% 4%,91% 4%,93.5% 92%,6% 92%);\n  -webkit-mask-image:linear-gradient(90deg,transparent 6%,black 13.5%,black 86.6%,transparent 93.8%);\n  mask-image:linear-gradient(90deg,transparent 6%,black 13.5%,black 86.6%,transparent 93.8%); }\n.vehicle { position:absolute; width:15.65%; aspect-ratio:294/168; left:0; top:0; transform-origin:50% 98%; }\n.vehicle .bodywork { width:100%; position:relative; transform-origin:50% 81%; }\n@media (prefers-reduced-motion: no-preference) {\n  .vehicle .bodywork { will-change:transform; }\n}\n.vehicle::before { content:''; position:absolute; left:4%; bottom:-4%; width:98%; height:19%; background:radial-gradient(ellipse closest-side,rgba(43,26,8,.8),transparent); }\n.fir { width:17.3%; left:3.5%; bottom:34.2%; transform-origin:50% 96%; }\n.pine { width:14.5%; right:4.4%; bottom:34.2%; transform-origin:50% 96%; }\n.forest-edge:before, .forest-edge:after { content:''; position:absolute; bottom:33.1%; left:5%; width:16%; height:3.6%; background:radial-gradient(ellipse closest-side,#573d09b8,transparent); }\n.forest-edge:after { left:81%; }\n.cloudlet { position:absolute; width:3.35%; left:69.4%; top:45%; animation:chimney 3.9s ease-out infinite both; opacity:0; }\n.cloudlet:nth-child(2) { animation-delay:-1.3s; }\n.cloudlet:nth-child(3) { animation-delay:-2.6s; }\n@keyframes chimney {\n  0% {opacity:0; transform:translate3d(0,50%,0) scale(.4);}\n  15% {opacity:.78;}\n  62% {opacity:.46;}\n  100% {opacity:0; transform:translate3d(-156%,-240%,0) scale(1.48);}\n}\n\n/* \u4ece\u539f\u753b\u7684 (342,932) \u5b9a\u4f4d\u5230\u6eaa\u6d41\uff0c\u968f\u573a\u666f\u7b49\u6bd4\u7f29\u653e\u3002 */\n.journey .river {\n  inset:auto; left:33.3984375%; top:60.67708333%;\n  width:26.171875%; height:8.33333333%; z-index:0;\n}\n.journey .grass-frame { position:absolute; width:100%; bottom:0; left:0; aspect-ratio:390/844; }\n.vehicle .wheel { position:absolute; top:62.2%; width:21.05%; aspect-ratio:1; }\n.wheel.rear { left:9%; }\n.wheel.front { left:69.58%; }\n.wheel img { width:100%; height:100%; }\n.wheel::after { content:''; position:absolute; inset:39%; border-radius:50%; background:radial-gradient(circle at 36% 23%,#fffbe1,#beab94 50%,#705239 88%); }\n\nmain[data-page=total], .total { --paper:#d6f3f3; }\n/* \u6696\u7070\u6cb9\u58a8\u7565\u900f\u51fa\u7eb8\u7eb9\uff0c\u53ea\u8c03\u6574\u524d\u666f\u8272\uff0c\u4e0d\u5bf9\u7968\u9762\u52a0\u6ee4\u955c\u3002 */\n.total { color:rgba(53,43,36,.89); --accent:rgba(42,35,30,.88); }\n.total .stage { isolation:isolate; bottom:0; }\n.total .world { position:absolute; bottom:0; left:0; }\n.total .art { background:linear-gradient(100deg,#fff8d3,#88e0f5); }\n.total .bill-sky { position:absolute; inset:0 0 var(--feed); overflow:hidden; }\n.total .mist { position:absolute; animation:receipt-drift 12s ease-in-out infinite alternate; }\n/* \u5de6\u4e91\u76d6\u4f4f\u5c0f\u7968\u7684\u7a7a\u767d\u8fb9\uff0c\u53f3\u4e91\u7559\u5728\u7eb8\u540e\u3002\u6700\u5411\u5185\u65f6\u4e91\u7684\u53f3\u7f18\u5728 17.2%\uff0c\u6b63\u6587\u4ece 18.43% \u5f00\u59cb\u3002 */\n.total .west { z-index:3; width:23%; top:18%; left:-7.4%; --drift:7%; animation-delay:-7.5s; }\n.total .east { width:18%; top:54%; right:-4%; animation-delay:-6s; animation-duration:10s; }\n@keyframes receipt-drift {\n  from {transform:translate3d(calc(-1 * var(--drift,10%)),-4%,0)}\n  to {transform:translate3d(var(--drift,10%),4%,0)}\n}\n.total .paper-tray {\n  position:absolute; z-index:2; left:0; right:0; bottom:var(--feed); top:0; overflow:hidden;\n  --clearance:max(6.8%, env(safe-area-inset-top,0px) + 5px, 100% - var(--max-slip));\n}\n.total .slip {\n  position:absolute; width:77%; left:11.5%; top:var(--clearance); bottom:0;\n}\n/* \u7968\u9762\u4e0e\u6295\u5f71\u5171\u7528\u4fa7\u8fb9\u7f3a\u53e3\uff0c\u9876\u90e8\u952f\u9f7f\u7531\u72ec\u7acb\u7eb8\u8fb9\u7ed8\u5236\u3002 */\n.total .paper-depth {\n  position:absolute; inset:0; transform:translate(1rem,2rem);\n  filter:blur(3rem); pointer-events:none;\n}\n.total .paper-depth::before {\n  content:''; position:absolute; inset:0; background:#61401d25;\n}\n.total .paper-depth::before, .total .ticket {\n  clip-path:var(--ticket-shape);\n}\n.total .ticket {\n  position:relative; width:100%; height:100%; padding:0 9%;\n  display:grid; grid-template-rows:28% 35% 18.4% 18.6%;\n}\n.total .paper-rim {\n  position:absolute; left:0; top:0; width:100%; height:2.5%; overflow:hidden;\n  contain:paint; pointer-events:none;\n}\n.total .paper-rim i {\n  position:absolute; inset:0; opacity:0;\n  background:radial-gradient(ellipse 44% 98% at 50% 12%,#a677313b,transparent 70%);\n}\n.total .ticket, .total .paper-rim {\n  background-color:#fffcef;\n  background-image:linear-gradient(96deg,#fffefa4d,#fffdf775 43%,#fce4b11a),var(--stock);\n  background-size:100% 100%,144rem 144rem;\n}\n.total .paper-tray::after {\n  content:''; position:absolute; pointer-events:none; left:11.5%; width:77%; bottom:0; height:14rem;\n  background:linear-gradient(to top,#65370d78 0,#a6692140 15%,#c8832f14 46%,transparent);\n}\n.total .ticket-top,.total .ticket-rows,.total .ticket-end {\n  display:flex; flex-direction:column; position:relative; white-space:nowrap;\n}\n.total .ticket-top,.total .ticket-end { align-items:center; justify-content:center; }\n.total .ticket-top { gap:13rem; padding-top:6rem; }\n.total .ticket-lead {\n  display:flex; line-height:1.45; align-items:center; gap:14rem;\n}\n.total .ticket-lead::before,.total .ticket-lead::after {\n  content:''; width:19rem; height:1.5rem; border-radius:1rem; background:#e0a442;\n}\n.total .energy-line {\n  display:flex; align-items:baseline; justify-content:center; gap:6.24rem;\n  font:600 24.96rem/1 MiSans,sans-serif; color:var(--accent);\n}\n.total .value { font:400 24.96rem/1.1 num,sans-serif; color:var(--accent); }\n.total .ticket-rows { justify-content:space-evenly; }\n.total .ticket-rows p {\n  display:flex; justify-content:space-between; align-items:baseline; line-height:1.33;\n}\n.total .ticket-rows p > span + span { display:inline-flex; gap:3.5rem; align-items:baseline; }\n.total .ticket-rows::before,.total .ticket-end::before {\n  content:''; height:1px; position:absolute; left:0; right:0; top:0;\n  background:repeating-linear-gradient(to right,#aa947084 0 4rem,transparent 4rem 8rem);\n}\n.total .ticket-end p { line-height:1.54; text-align:center; padding-bottom:4rem; }\n/* \u673a\u8eab\u539f\u56fe\u4fdd\u6301\u5168\u4eae\u3002\u51fa\u7eb8\u65f6\u4f9d\u6b21\u63ed\u5f00\u56db\u683c\uff0c\u505c\u7a33\u540e\u95f4\u6b47\u63d0\u4eae\uff0c\u65e0\u7184\u706d\u5e27\u3002 */\n.total .segment {\n  position:absolute; top:84.2635%; width:6.383%; height:2.645%;\n  transform:translate(-50%,-50%);\n}\n.total .segment::before {\n  content:''; position:absolute; inset:0; opacity:0; border-radius:38%;\n  background:radial-gradient(ellipse at center,#18431ee0 0%,#18431ec9 55%,transparent 77%);\n  animation:segment-on .24s ease-in-out var(--on) backwards;\n}\n.total .segment:nth-of-type(1) { left:41%; --on:.32s; }\n.total .segment:nth-of-type(2) { left:47%; --on:.545s; }\n.total .segment:nth-of-type(3) { left:53%; --on:.77s; }\n.total .segment:nth-of-type(4) { left:59%; --on:.995s; }\n@keyframes segment-on { from {opacity:1} to {opacity:0} }\n\n@media (prefers-reduced-motion:reduce) { .total .segment::before { animation:none; } }\n@media (prefers-reduced-motion:no-preference) {\n  .total .segment::after {\n    content:''; position:absolute; inset:13% 12%; border-radius:32%; opacity:0;\n    background:radial-gradient(ellipse,#fffef2e6 7%,#f5ffbf9e 60%,#e9ffae2e 87%,transparent);\n    box-shadow:0 0 6rem 2rem #cbff70a6;\n    animation:full-charge 2.5s ease-in-out calc(1.584s + var(--on)) infinite;\n  }\n}\n/* \u5355\u683c\u4fdd\u6301\u539f\u6765\u7684 476ms \u63d0\u4eae\u3001680ms \u56de\u843d\u3002\u53e0\u52a0\u4e09\u6bb5 225ms \u7684\u9519\u5cf0\uff0c\u4e24\u8f6e\u4e4b\u95f4\u505c 669ms\u3002 */\n@keyframes full-charge {\n  0%,46.24%,100% {opacity:0}\n  19.04% {opacity:.88}\n}\n\nmain[data-page=station], .station { --paper:#1e128e; }\nmain[data-page=station] .debug-toggle { color:#fff; }\n.station { --accent:var(--night-yellow); color:#fff; }\n.station .art { background:var(--paper); }\n.station .stage { bottom:auto; }\n.station .skyline { position:absolute; top:var(--city-y); width:100%; height:58.52119%; }\n.station .dusk { display:block; width:100%; height:auto; }\n.station .world { position:absolute; bottom:0; }\n.station-copy {\n  position:absolute; z-index:2; inset-inline:var(--pad); top:max(7.85%, calc(env(safe-area-inset-top,0px) + 6px));\n  white-space:nowrap;\n}\n.station h1 { font:600 29.12rem/1.33 MiSans,sans-serif; }\n.station-copy p { line-height:26rem; }\n.station .intro { margin-top:8rem; }\n.station .network { margin-top:29rem; }\n.station .number, .station .coverage, .station .coverage > span {\n  display:flex; align-items:baseline;\n}\n/* \u6570\u5b57\u6302\u8f7d\u524d\u9884\u7559\u5b8c\u6574\u884c\u9ad8\uff0c\u8ba9\u9996\u6b21\u8fdb\u5165\u548c\u65cb\u8f6c\u5c4f\u5e55\u65f6\u7684\u5929\u9645\u7ebf\u4f4d\u7f6e\u4e00\u81f4\u3002 */\n.station .number { min-height:70.928rem; margin:2rem 0 0; gap:6rem; color:var(--accent); font:600 27rem/1 MiSans,sans-serif; }\n.station .number .value { font:64.48rem/1.1 num,sans-serif; }\n.station .coverage { margin-top:7rem; }\n.station .coverage .value { color:var(--accent); margin:0 3.15rem; font:var(--coverage-size,21.84rem)/1.18 num,sans-serif; }\n.compact .station-copy { top:max(6.3%,calc(env(safe-area-inset-top,0px) + 5px)); }\n.compact .station .network { margin-top:20rem; }\n.dense .station-copy { top:max(5.1%,calc(env(safe-area-inset-top,0px) + 5px)); }\n.dense .station .intro { margin-top:4rem; }\n.dense .station .network { margin-top:13rem; }\n.dense .station .coverage { margin-top:3rem; }\n\n/* \u7a97\u706f\u8ddf\u968f\u5929\u9645\u7ebf\u7b49\u6bd4\u5b9a\u4f4d\u3002 */\n.windows { position:absolute; opacity:0; animation:city-evening 8.7s ease-in-out infinite backwards; }\n.windows.west { left:10.9375%; top:79.19877%; width:8.69141%; animation-delay:.1s; }\n.windows.east { left:91.015625%; top:65.40832%; width:6.640625%; animation-delay:1.12s; animation-duration:11.8s; }\n@keyframes city-evening { 0%,100%{opacity:.84} 11%,65%{opacity:0} 81%{opacity:.62} }\n\n/* \u70b9\u4eae\u540e\u9732\u51fa\u539f\u56fe\uff0c\u53cd\u5149\u548c\u706f\u53e3\u4f7f\u7528\u540c\u4e00\u65f6\u95f4\u8f74\uff0c\u4e0d\u5bf9\u6574\u5e45\u63d2\u753b\u505a\u6ee4\u955c\u3002 */\n.station .left { --at:.64s; }\n.station .right { --at:.93s; }\n.downlight { position:absolute; top:56.537421%; width:17.578125%; height:5.951307%; }\n.downlight.left { left:30.078125%; }\n.downlight.right { left:59.960938%; }\n.downlight img { display:block; width:100%; height:100%; opacity:0; }\n.reflection { position:absolute; top:75.02254%; width:34.1796875%; opacity:0; }\n.reflection.left { left:15.234375%; }\n.reflection.right { left:49.31640625%; }\n@media (prefers-reduced-motion:no-preference) {\n  .downlight img, .reflection { animation:station-lit .52s cubic-bezier(.27,0,.21,1) var(--at) backwards; }\n  .downlight::after {\n    content:''; position:absolute; inset:0; opacity:0;\n    background:radial-gradient(ellipse at center,#fffde6 0 16%,#ffe392aa 28%,#ffcf5f38 48%,transparent 71%);\n    animation:lamp-warm 4.5s ease-in-out var(--at) infinite;\n  }\n}\n@keyframes station-lit { from{opacity:1} to{opacity:0} }\n@keyframes lamp-warm { 0%,100%{opacity:0} 16%{opacity:.63} 57%{opacity:.19} 80%{opacity:.33} }\n.station-actions {\n  position:absolute; z-index:3; left:var(--pad); right:var(--pad);\n  bottom:max(33rem,env(safe-area-inset-bottom,0px));\n  display:grid; justify-items:center; gap:7rem; font:400 17.68rem/1.35 MiSans,sans-serif;\n}\n.station-actions > * { pointer-events:auto; display:grid; place-items:center; min-height:44px; }\n/* \u6309\u8d26\u5355\u663e\u793a\u5bbd\u5ea6\u76f8\u5bf9 375px \u753b\u677f\u6362\u7b97\uff0c\u907f\u514d\u77ed\u5c4f\u9ad8\u5ea6\u5f71\u54cd\u6309\u94ae\u5bbd\u5ea6\u548c\u6b21\u64cd\u4f5c\u5b57\u53f7\u3002 */\n.station-actions .charge {\n  width:calc(var(--frame-width) * 200 / 375); height:54.08rem; border-radius:44rem;\n  background:linear-gradient(180deg,#fffaf0,#ffefcf); color:#2c3964;\n  font-weight:600; text-decoration:none; box-shadow:inset 0 1px 0 #fffc, 0 4rem 14rem #30214326;\n}\n.station-actions .finish {\n  padding:0 22rem; height:45.76rem; color:white; font-size:calc(var(--frame-width) * 16 / 375);\n  font-weight:400; text-shadow:0 1px 3px #110f365c;\n}\n.keyboard-nav .station-actions > :focus-visible { outline:2px solid white; outline-offset:3px; }\n.dense .station-actions { bottom:max(19rem,env(safe-area-inset-bottom,0px)); gap:3rem; }\n@media (max-width:355px) and (min-aspect-ratio:5/9) {\n  .dense .station-actions { bottom:max(14rem,env(safe-area-inset-bottom,0px)); gap:1rem; }\n}\n\n/* \u6bcf\u4e2a\u533a\u57df\u4e00\u9897\u5b9e\u5fc3\u661f\u3001\u4e00\u9897\u67d4\u5149\u661f\u3002\u5b9e\u5fc3\u661f\u4e0d\u7528\u6ee4\u955c\u3001\u6295\u5f71\u6216\u534a\u50cf\u7d20\u4f4d\u79fb\u3002 */\n.station-stars, .station-stars > div { position:absolute; left:0; top:0; width:100%; }\n.station-stars { height:100%; overflow:hidden; }\n.station-stars i {\n  position:absolute; width:var(--size); height:var(--size); margin:calc(var(--size) / -2);\n  background:radial-gradient(circle,#fffef9 0 9%,#fff9f3c2 15%,#f2deff66 32%,#c9afff22 46%,transparent 67%);\n  opacity:0;\n}\n.station-stars i.pin {\n  width:4px; height:4px; margin:-2px; background:white;\n  clip-path:circle(calc(var(--size) / 2));\n}\n/* \u8f68\u9053\u53ea\u5728\u89c6\u53e3\u53d8\u5316\u65f6\u786e\u5b9a\u65b9\u5411\uff0c\u52a8\u753b\u5728\u8f68\u9053\u5185\u5e73\u79fb\uff0c\u5934\u90e8\u4e0d\u968f\u5c3e\u8ff9\u62c9\u4f38\u3002 */\n.station-stars .meteor {\n  position:absolute; left:61%; top:78%; width:var(--travel); height:1px;\n  transform-origin:left center; transform:rotate(var(--angle)); --start:1.95s;\n}\n.station-stars > div:first-child .meteor { top:84%; left:45%; --start:9.5s; }\n.station-stars .meteor b {\n  position:absolute; inset:0; display:block; opacity:0;\n  animation:station-shoot 15s linear var(--start) infinite;\n}\n.station-stars .meteor b::before {\n  content:''; position:absolute; top:-1px; left:-1px; width:3px; height:3px;\n  background:#fffbe8; border-radius:50%; box-shadow:0 0 4px 1px #fff2d6,0 0 9px 2px #8fc1ff99;\n}\n.station-stars .meteor b::after {\n  content:''; position:absolute; left:0; top:0; width:45%; height:1px;\n  background:linear-gradient(to right,#fffcf1,#c3dfffad 24%,#b6d7ff40 61%,transparent);\n  transform-origin:left center; animation:station-trail 15s linear var(--start) infinite;\n}\n@keyframes station-shoot {\n  0% {opacity:0; transform:translate3d(100%,0,0)}\n  1.65% {opacity:.96}\n  4.75% {opacity:.79}\n  7.55%,100% {opacity:0; transform:translate3d(0,0,0)}\n}\n@keyframes station-trail {\n  0% {transform:scaleX(.18)}\n  4% {transform:scaleX(1)}\n  7.55%,100% {transform:scaleX(.28)}\n}\n@media (prefers-reduced-motion:reduce) {\n  .station-stars i { opacity:.74 !important; }\n  .station-stars i.pin { opacity:1 !important; }\n  .station-stars .meteor, .station-stars i + i { display:none; }\n  .station-stars .meteor b::after { animation:none; }\n}\n\nmain[data-page=monthly], .monthly { --paper:#ffabb9; }\n.monthly {\n  /* \u900f\u660e\u5bfc\u822a\u8986\u76d6 WebView\u3002App \u53ef\u4f20\u5165\u5bfc\u822a\u4e0b\u6cbf\u76f8\u5bf9 WebView \u9876\u90e8\u7684\u5b9e\u9645\u4f4d\u7f6e\u3002 */\n  --month-left:calc(var(--frame-width) * 14 / 375);\n  --title-size:clamp(18px,calc(var(--frame-width) * 22 / 375),24px);\n  --title-y:calc(var(--app-nav-bottom,calc(env(safe-area-inset-top,0px) + 44px)) + 10px);\n  --bars-y:calc(var(--title-y) + var(--title-size) * 1.2 + 10rem);\n  /* \u4e00\u884c\u5b63\u8282\u6587\u6848\u548c\u8f83\u5c0f\u7684\u5cf0\u503c\u6570\u5b57\u817e\u51fa\u7ea6 36rem\uff0c\u7ed9 12 \u884c\u5706\u6761\u7559\u8db3\u9ad8\u5ea6\u3002 */\n  --copy-top:min(calc(72% + 36rem),calc(100% - var(--frame-width) * .24 - 107rem));\n  --bars-end:calc(var(--copy-top) - 19rem);\n  --ink:#492825;\n  color:var(--ink);\n}\n.monthly .art { background:linear-gradient(180deg,var(--paper),var(--middle,#ffb8bf) 28%,var(--horizon,#fdc5bc) 49%); }\n.monthly-grain {\n  position:absolute; inset:0 0 calc(var(--frame-width) * .8); background-size:144rem 144rem; opacity:.075;\n  -webkit-mask-image:linear-gradient(#000 calc(100% - 74rem),transparent);\n  mask-image:linear-gradient(#000 calc(100% - 74rem),transparent);\n}\n/* \u56db\u5b63\u63d2\u753b\u7edf\u4e00\u8d34\u5e95\uff0c\u5141\u8bb8\u67f1\u6761\u76d6\u4f4f\u6811\u68a2\uff0c\u4fdd\u7559\u5b8c\u6574\u5730\u9762\u3002 */\n.monthly .coast { position:absolute; width:100%; bottom:0; left:0; }\n.monthly .world { width:100%; height:auto; display:block; }\n.monthly-tide,.monthly-sail,.monthly-sky,.monthly-sky img { position:absolute; display:block; }\n.monthly-tide { left:0; top:72.55%; width:51.498%; animation:summer-tide 6.8s ease-in-out infinite; }\n.monthly-sail { left:89.9%; top:58.6%; width:10.65%; transform-origin:45% 82%; animation:summer-boat 5.7s ease-in-out infinite; }\n.monthly-sky { left:0; right:0; top:var(--bars-y); bottom:calc(100% - var(--bars-end)); }\n.monthly-sun { width:26%; top:3%; right:5.8%; animation:summer-float 9s ease-in-out -3s infinite alternate; }\n.monthly-wisp { width:21%; right:-5.4%; top:31%; animation:summer-float 12s ease-in-out -8s infinite alternate-reverse; }\n.monthly-cloud { width:26%; right:6%; bottom:5.4%; animation:summer-float 10.5s ease-in-out -4s infinite alternate; }\n@keyframes summer-float {\n  0%{transform:translate3d(-7%,4%,0)}\n  100%{transform:translate3d(8%,-6%,0)}\n}\n@keyframes summer-tide {\n  0%,100%{transform:translate3d(0,-1%,0);opacity:.23}\n  47%{transform:translate3d(0,9%,0);opacity:.85}\n  78%{transform:translate3d(0,3%,0);opacity:.59}\n}\n@keyframes summer-boat {\n  0%,100% { transform:translate3d(-6%,1%,0) rotate(-3deg) }\n  27% { transform:translate3d(-1%,-3%,0) rotate(3deg) }\n  54% { transform:translate3d(5%,0,0) rotate(-1deg) }\n  80% { transform:translate3d(1%,-2%,0) rotate(2deg) }\n}\n.monthly-title {\n  position:absolute; z-index:2; top:var(--title-y); left:var(--month-left);\n  font:600 var(--title-size)/1.2 MiSans,sans-serif; white-space:nowrap;\n}\n.monthly-title::after {\n  left:calc(100% + .16em); top:-.14em; width:.72em; height:1em;\n  transform:rotate(-34deg) scaleY(.8);\n}\n.monthly-bars {\n  position:absolute; z-index:2; padding:0; margin:0; list-style:none;\n  left:0; right:0; top:var(--bars-y); bottom:calc(100% - var(--bars-end));\n  display:grid; grid-template-rows:repeat(12,minmax(0,1fr));\n}\n.monthly-row { position:relative; color:var(--label,#303820); }\n.monthly-row:nth-child(even) { color:#fff; }\n.monthly-row.high { color:#fff; }\n.monthly-row.before-join {\n  color:var(--ink);\n  color:color-mix(in srgb,var(--ink) 70%,transparent);\n}\n.monthly-row.before-join .monthly-felt { opacity:.5; }\n.monthly-meet {\n  position:absolute; left:calc(var(--frame-width) * 90 / 375); bottom:100%;\n  width:6.4em; height:100%; color:var(--peak-ink);\n  font-size:calc(var(--frame-width) * 20 / 375);\n}\n.monthly-meet svg {\n  display:block; width:100%; height:auto; overflow:visible;\n  fill:none; stroke:currentColor; stroke-width:1.9; stroke-linecap:round; stroke-linejoin:round;\n}\n.meet-arrow { position:absolute; width:2.15em; aspect-ratio:2; left:0; bottom:.15em; }\n.meet-clip,.meet-ink,.meet-tip { position:absolute; inset:0; }\n.meet-clip { overflow:hidden; }\n.meet-writing {\n  position:absolute; display:flex; width:4em; left:2.4em; top:48%;\n  transform:translateY(-50%) rotate(-3deg);\n}\n.meet-writing > span { width:25%; }\n.meet-writing svg { stroke-width:8.8; }\n.monthly-strip { position:absolute; inset:-1.8% 0; display:flex; align-items:center; justify-content:flex-end; }\n.monthly-strip .monthly-felt {\n  position:absolute; height:100%; width:auto; max-width:none; inset:0 -.9rem auto auto; z-index:auto;\n  pointer-events:none;\n}\n.monthly-name {\n  position:absolute; top:0; bottom:0; display:flex; align-items:center; white-space:nowrap;\n  left:var(--month-left); font:600 var(--month-size)/1 MiSans,sans-serif;\n}\n.monthly-price {\n  position:relative; margin-right:calc(var(--frame-width) * 16 / 375);\n  white-space:nowrap; display:flex; gap:2.8rem; align-items:baseline;\n  font:600 var(--yuan-size)/1 MiSans,sans-serif;\n}\n.monthly-price .value { font:400 var(--price-size)/1.2 num,sans-serif; }\n.monthly-row.high .monthly-name::after {\n  content:''; margin-left:10rem; width:14rem; height:18rem; background:#fff09b;\n  clip-path:polygon(46% 0,100% 0,62% 40%,97% 40%,14% 100%,38% 55%,2% 55%);\n}\n.monthly-row.high .monthly-strip::after {\n  left:calc(100% + 3rem); width:17rem; height:25rem;\n}\n/* \u6807\u9898\u672b\u5c3e\u548c\u82b1\u8d39\u6700\u9ad8\u7684\u6708\u4efd\u4f7f\u7528\u540c\u4e00\u7ec4\u4e09\u7b14\u77ed\u7ebf\u3002 */\n.monthly-title::after, .monthly-row.high .monthly-strip::after {\n  content:''; position:absolute; background:var(--accent-ink,#b53e2a);\n  --ray:url(\"data:image/svg+xml,%3Csvg viewBox='0 0 18 26' xmlns='http://www.w3.org/2000/svg' fill='none' stroke='%23b53e2a' stroke-width='2.8' stroke-linecap='round'%3E%3Cpath d='M2 7l5-5m-2 11h9M2 19l5 5'/%3E%3C/svg%3E\");\n  -webkit-mask:var(--ray) center/contain no-repeat;\n  mask:var(--ray) center/contain no-repeat;\n}\n/* \u624b\u5199\u6807\u6ce8\u3001\u4e0b\u65b9\u6708\u4efd\u548c\u5ea6\u6570\u6cbf\u7528\u540c\u4e00\u5b63\u8282\u7684\u6587\u5b57\u8272\u3002 */\n.monthly[data-season=spring] {\n  --peak-ink:#126747; --note-ink:#355943;\n}\n.monthly[data-season=summer] {\n  --peak-ink:#9f3a36; --note-ink:#663c36;\n}\n.monthly[data-season=autumn] {\n  --peak-ink:#944011; --note-ink:#653b1d;\n}\n.monthly[data-season=winter] {\n  --peak-ink:#304e8b; --note-ink:#384e73;\n}\n.monthly-copy {\n  color:var(--peak-ink);\n  position:absolute; inset-inline:var(--pad); top:var(--copy-top); z-index:2; white-space:nowrap;\n}\n.monthly .monthly-lead { font-weight:600; line-height:1.15; }\n.monthly-lead b { font:inherit; }\n.monthly-peak {\n  display:flex; align-items:baseline; gap:5rem; margin:4rem 0 0;\n  font:600 23rem/1 MiSans,sans-serif;\n}\n/* 375 \u5bbd\u5e38\u89c4\u5cf0\u503c\u7ea6 39px\uff0c\u957f\u7535\u91cf\u6309\u53f3\u4fa7\u63d2\u753b\u524d\u7684\u53ef\u7528\u5bbd\u5ea6\u9002\u914d\u3002 */\n.monthly-peak .value { font:400 min(40.48rem,var(--fit,40.48rem))/1.11 num,sans-serif; }\n.monthly .monthly-note { color:var(--note-ink); line-height:1.44; margin-top:10rem; }\n.dense .monthly .monthly-note { margin-top:6rem; }\n\nmain[data-season=spring] { --paper:#99e0d2; }\nmain[data-season=autumn] { --paper:#ffb46e; }\nmain[data-season=winter] { --paper:#91b5f2; }\n/* P4 \u56db\u5b63\u5171\u7528\u7248\u5f0f\u3002\u63d2\u753b\u9876\u90e8\u4e0e\u5929\u7a7a\u6e10\u53d8\u7684\u672b\u7aef\u53d6\u540c\u4e00\u4e2a\u5e95\u8272\u3002 */\n.monthly[data-season=spring] {\n  --middle:#abe6d4; --horizon:#c0e9d9; --ink:#1e4439; --label:#582337;\n  --accent-ink:#b83849;\n}\n.monthly[data-season=autumn] {\n  --middle:#ffbe8a; --horizon:#ffc6a2; --ink:#53291b; --label:#542712;\n  --accent-ink:#ae2618;\n}\n.monthly[data-season=winter] {\n  --middle:#a2bff8; --horizon:#b7cafa; --ink:#21365b; --label:#1a3860;\n  --accent-ink:#a82c32;\n}\nmain[data-season=winter] .next path { stroke:#314c72; }\nmain[data-season=winter] .next svg { filter:drop-shadow(0 1rem 3rem #ffffffbf); }\n.monthly[data-season=spring] .monthly-sun { width:23%; right:4%; top:0; }\n.monthly[data-season=spring] .monthly-wisp { top:57%; width:18%; right:-4%; }\n.monthly[data-season=spring] .monthly-cloud { right:10%; width:23%; bottom:4%; }\n.monthly[data-season=autumn] .monthly-wisp { top:23%; right:-5%; width:24%; }\n.monthly[data-season=autumn] .monthly-cloud { bottom:36%; right:3%; width:24%; }\n.monthly[data-season=winter] .monthly-wisp { top:27%; width:21%; right:-3%; }\n.monthly[data-season=winter] .monthly-cloud { bottom:14%; right:5%; width:22%; }\n\n.monthly-float { animation:season-sway ease-in-out infinite alternate; transform:rotate(var(--tilt)); }\n@keyframes season-sway {\n  0%   { transform:translate3d(-6rem,-7rem,0) rotate(calc(var(--tilt) - 14deg)); }\n  48%  { transform:translate3d(3rem,3rem,0) rotate(calc(var(--tilt) + 10deg)); }\n  100% { transform:translate3d(-3rem,11rem,0) rotate(calc(var(--tilt) - 6deg)); }\n}\n/* \u82b1\u74e3\u3001\u67ab\u53f6\u4ece\u6811\u68a2\u843d\u4e0b\u3002\u672b\u6bb5\u5148\u9690\u53bb\u518d\u5f52\u4f4d\uff0c\u5173\u95ed\u52a8\u753b\u65f6\u53ea\u7559\u9759\u6001\u7684\u5929\u7a7a\u88c5\u9970\u3002 */\n.petal-fall,.leaf-fall,.lantern-glow,.chimney-puff,.snowfall,.snowfall i { position:absolute; pointer-events:none; }\n.petal-fall,.leaf-fall { opacity:0; width:3.4%; left:89%; top:34%; animation:treetop-fall 7.9s linear -3s infinite; }\n.petal-1 { left:95%; top:38%; width:2.5%; animation-delay:-6s; animation-duration:8.6s; }\n.petal-2 { left:83%; top:36%; width:2.7%; animation-delay:-1.7s; animation-duration:6.7s; }\n.leaf-fall { left:80%; top:35%; width:5.3%; animation-delay:-1.5s; animation-duration:9.3s; }\n.leaf-1 { left:91%; top:40%; width:4%; animation-delay:-6s; animation-duration:8s; }\n@keyframes treetop-fall {\n  0%   { transform:translate3d(0,0,0) rotate(5deg); opacity:0; }\n  12%  { opacity:1; }\n  25%  { transform:translate3d(-23rem,22rem,0) rotate(60deg); }\n  44%  { transform:translate3d(-13rem,45rem,0) rotate(10deg); }\n  68%  { transform:translate3d(-44rem,83rem,0) rotate(-87deg); opacity:.9; }\n  85%,100% { transform:translate3d(-37rem,117rem,0) rotate(-130deg); opacity:0; }\n}\n.lantern-glow {\n  width:16%; aspect-ratio:1; left:81.76%; top:64.61%; border-radius:50%;\n  background:radial-gradient(#fffcc9c9 0%,#ffca4b6e 23%,#ff8e1e00 69%);\n  animation:lantern-warmth 3.7s ease-in-out infinite;\n}\n@keyframes lantern-warmth { 0%,100%{opacity:.22} 36%{opacity:.84} 61%{opacity:.52} 78%{opacity:.77} }\n.chimney-puff {\n  width:7%; top:34%; left:81.7%; opacity:0; transform-origin:50% 98%;\n  animation:cabin-smoke 7.2s ease-out infinite;\n}\n.puff-1 { animation-delay:-2.4s; }\n.puff-2 { animation-delay:-4.8s; }\n@keyframes cabin-smoke {\n  0%   { transform:translate3d(0,0,0) scale(.2); opacity:0; }\n  19%  { transform:translate3d(-2rem,-8rem,0) scale(.62); opacity:.7; }\n  55%  { transform:translate3d(-13rem,-22rem,0) scale(.94); opacity:.46; }\n  100% { transform:translate3d(-37rem,-44rem,0) scale(1.6); opacity:0; }\n}\n.snowfall { inset:-4% 0 0 63%; }\n.snowfall i {\n  width:var(--d); height:var(--d); border-radius:50%; background:#fff; opacity:.83;\n  animation:snow-drift linear infinite;\n}\n@keyframes snow-drift {\n  0% { transform:translate3d(7rem,-24rem,0); opacity:0; }\n  22% {opacity:.89;}\n  51% { transform:translate3d(-5rem,18rem,0); }\n  70% {opacity:.78;}\n  100% { transform:translate3d(2rem,56rem,0); opacity:0; }\n}\n\n/* \u6ce8\u518c\u65f6\u95f4\u3001\u6708\u4efd\u4e0e\u5cf0\u503c\u5b63\u8282\u5171\u7528\u540c\u4e00\u6c14\u6ce1\u3002 */\nmain[data-page=monthly] #scene-options {\n  width:min(306px,calc(100% - 34px)); max-width:none; border-radius:14px;\n}\n.monthly-options { display:grid; gap:10px; padding:12px; }\n.monthly-options > div { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:5px; }\n.monthly-options > div:first-child { padding:3px; background:#f0f3f5; border-radius:10px; }\n.monthly-options .monthly-months { grid-template-columns:repeat(4,minmax(0,1fr)); }\n#scene-options .monthly-options button {\n  min-height:36px; padding:5px 0; justify-content:center; font-size:13px;\n  background:#f4f6f8; border:0; border-radius:7px; white-space:nowrap;\n}\n#scene-options .monthly-options button::after { content:none; }\n#scene-options .monthly-options button[aria-pressed=true] { color:#075bc9; background:#e3f0ff; font-weight:600; }\n#scene-options .monthly-options > div:first-child button { background:transparent; }\n#scene-options .monthly-options > div:first-child button[aria-pressed=true] { color:white; background:#24374c; }\n#scene-options .monthly-options button:disabled { color:#a7b0bb; cursor:default; }\n#scene-options .monthly-options + .debug-long { border-top:1px solid #e9edf2; }\n\nmain[data-page=rhythm] { --paper:#ffe2d8; }\nmain[data-period=night] .debug-toggle { color:#fff; }\n.rhythm[data-period=dawn] {\n  --paper:#dbf8e9; --mid:#a7e5dc; --wash:#fffeda7a; --accent:#006e64; --ink:#193f3e;\n}\n.rhythm[data-period=day] {\n  --paper:#c0edff; --mid:#62cafa; --wash:#d5f9ff5c; --accent:#07549c; --ink:#123966;\n}\n.rhythm[data-period=dusk] {\n  --paper:#ffe2d8; --mid:#e6accf; --wash:#fff0ce52; --accent:#9f3149; --ink:#50273b;\n}\n.rhythm[data-period=night] {\n  --paper:#151b58; --mid:#000c44; --wash:#345cba35; --accent:var(--night-yellow); --ink:#fff;\n}\n.rhythm { color:var(--ink); }\n.rhythm .art {\n  background:radial-gradient(ellipse 92% 55% at -10% 5%,var(--wash),transparent),\n    linear-gradient(var(--paper),var(--mid) 61%);\n}\n.rhythm-grain { position:absolute;inset:0;opacity:.048;background-size:144rem 144rem; }\n.rhythm[data-period=night] .rhythm-grain { opacity:.022; }\n.rhythm-street { position:absolute;left:0;bottom:calc(-1 * var(--street-crop,0px));width:100%;aspect-ratio:1; }\n.rhythm .world { width:100%;height:auto;display:block; }\n.rhythm-copy {\n  position:absolute;inset-inline:var(--pad);z-index:1;\n  top:max(8.15%, calc(env(safe-area-inset-top,0px) + 12px));\n}\n.rhythm .rhythm-copy p { line-height:1.5;white-space:nowrap; }\n.rhythm-intro, .rhythm-average, .rhythm-figure, .rhythm .frequency {\n  display:flex;align-items:baseline;\n}\n.rhythm-figure { margin-left:.2em; }\n.rhythm-intro .rhythm-figure { color:var(--accent); }\n.rhythm-figure .value { font:1.24em/1.18 num,sans-serif;letter-spacing:0;margin-right:.135em; }\n.rhythm-figure .ratio { margin-right:0; }\n.rhythm-figure .ratio + b { font:600 1em/1 MiSans,sans-serif;margin-right:.21em; }\n.rhythm-peak {\n  display:flex;align-items:baseline;white-space:nowrap;margin:8.32rem 0 9.36rem;\n  font:var(--time-size,43.68rem)/1.16 num,sans-serif; color:var(--accent);\n}\n.rhythm-peak time { display:inline-flex;align-items:baseline;letter-spacing:-.026em; }\n.rhythm-peak time i {\n  display:inline-block;width:.146em;height:.146em;border-radius:50%;background:currentColor;\n  margin:0 .062em .045em .073em;box-shadow:0 -.305em currentColor;\n}\n.rhythm-dash { display:inline-block;flex:none;width:.46em;height:.08em;background:currentColor;border-radius:1em;align-self:center;margin:0 .18em; }\n.rhythm-action { margin-left:.43em;font:600 .49em/1 MiSans,sans-serif; }\n.rhythm .rhythm-average { font-size:var(--average-size,17.68rem); }\n/* \u6807\u9898\u548c\u5217\u8868\u4e00\u8d77\u4e0b\u79fb 10px\uff08375 \u753b\u677f\uff09\uff0c\u56fa\u5b9a\u539f\u6709\u884c\u9ad8\uff0c\u653e\u5927\u6807\u9898\u4e0d\u989d\u5916\u6324\u4f4e\u5217\u8868\u3002 */\n.rhythm-places {\n  --places-gap:36.4rem;\n  margin-top:calc(var(--places-gap) + var(--frame-width) * 10 / 375);\n}\n.rhythm-places h2 { font:600 calc(19.76rem + var(--frame-width) * 4 / 375)/29.64rem MiSans,sans-serif; }\n.rhythm-places ol { list-style:none;padding:0;margin:11.44rem 0 0; }\n.rhythm-places li {\n  display:flex;align-items:baseline;column-gap:12.48rem;\n  font:400 17.68rem/1.45 MiSans,sans-serif;\n}\n.rhythm-places li + li { margin-top:7.28rem; }\n.rhythm-places li b { display:inline-block;flex:0 0 20.8rem;opacity:.8;font:16.64rem/1 num,sans-serif;color:var(--accent); }\n.rhythm-places li > span { flex:1;min-width:0;overflow-wrap:anywhere; }\n.rhythm.limited-stations .rhythm-places li > span {\n  display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:var(--station-lines); overflow:hidden;\n}\n.rhythm-places .station-word { white-space:nowrap; }\n.compact .rhythm-copy { top:max(6.6%,calc(env(safe-area-inset-top,0px) + 7px)); }\n.dense .rhythm-copy { top:max(5.7%,calc(env(safe-area-inset-top,0px) + 6px)); }\n.compact .rhythm-places { --places-gap:25rem; }\n.dense .rhythm-places, .rhythm.tight-stations .rhythm-places { --places-gap:17rem; }\n.rhythm.tight-stations .rhythm-places ol { margin-top:6rem; }\n.rhythm.tight-stations .rhythm-places li { line-height:1.32; }\n.rhythm.tight-stations .rhythm-places li + li { margin-top:5rem; }\n.rhythm.tight-stations .rhythm-peak, .dense .rhythm-peak { margin-block:5rem; }\n\n/* \u65e5\u6708\u4e0e\u4e91\u6735\u4e3a\u539f\u751f\u900f\u660e\u6750\u8d28\uff0c\u6309\u6587\u5b57\u548c\u6811\u9876\u4e4b\u95f4\u7684\u5b9e\u9645\u7a7a\u9699\u5b9a\u4f4d\u3002 */\n.rhythm-sky { position:absolute;left:0;right:0; }\n.rhythm-sky img { position:absolute;display:block;height:auto; }\n.rhythm-orbit { width:calc(26% * var(--air));right:9%;bottom:20%;animation:rhythm-float 8.7s ease-in-out infinite alternate; }\n.rhythm-haze { width:calc(20% * var(--air));left:6%;bottom:41%;animation:rhythm-drift 11.5s ease-in-out infinite alternate; }\n.rhythm[data-period=dawn] .rhythm-orbit { right:auto;left:14%;bottom:9%; }\n.rhythm[data-period=dawn] .rhythm-haze { left:71%;bottom:56%; }\n.rhythm[data-period=day] .rhythm-orbit { width:calc(21% * var(--air));bottom:30%; }\n.rhythm[data-period=day] .rhythm-haze { bottom:15%; }\n.rhythm[data-period=dusk] .rhythm-orbit { width:calc(32% * var(--air));right:12%;bottom:3%; }\n.rhythm[data-period=dusk] .rhythm-haze { bottom:45%;width:calc(23% * var(--air)); }\n.rhythm[data-period=night] .rhythm-orbit { width:calc(18% * var(--air));bottom:24%;right:12%; }\n.rhythm[data-period=night] .rhythm-haze { bottom:9%;left:5%; }\n@keyframes rhythm-float {\n  from { transform:translate3d(-3%,5%,0) rotate(-2deg); }\n  to { transform:translate3d(3%,-7%,0) rotate(2deg); }\n}\n@keyframes rhythm-drift {\n  from { transform:translate3d(-15%,-7%,0); }\n  to { transform:translate3d(16%,7%,0); }\n}\n.rhythm-star { position:absolute;width:2px;height:2px;background:#fff;border-radius:50%; }\n.rhythm-star.soft { width:8px;height:8px;background:radial-gradient(#fff,#ffe4a966 22%,transparent 69%); }\n.rhythm-river i,.rhythm-lights i,.rhythm-charge i { position:absolute;display:block;pointer-events:none; }\n.rhythm-river i {\n  width:3.8%;height:.48%;opacity:.48;border-radius:100%;\n  background:radial-gradient(ellipse closest-side,#fffee2,transparent);\n  animation:rhythm-water 3.8s ease-in-out infinite;\n}\n.rhythm-river i:nth-child(even) { animation-duration:2.65s; }\n@keyframes rhythm-water {\n  0%,100% { opacity:0;transform:translate3d(-27%,36%,0) scaleX(.33); }\n  46% { opacity:.79;transform:translate3d(0,-36%,0) scaleX(1); }\n  84% { opacity:0;transform:translate3d(19%,19%,0) scaleX(.57); }\n}\n.rhythm-lights i {\n  width:9%;height:5.2%;transform:translate(-50%,-50%);opacity:0;\n  background:radial-gradient(ellipse closest-side,#fffdc6eb 0%,#ffc55664 40%,transparent 96%);\n  animation:rhythm-lamp 5s ease-in-out infinite;\n}\n@keyframes rhythm-lamp { 0%,65%,100%{opacity:0} 20%{opacity:1} 39%{opacity:.38} }\n/* \u706f\u73e0\u6cbf\u5b9e\u9645\u5145\u7535\u7ebf\u79fb\u52a8\u3002\u5c0f\u753b\u9762\u4ee5 1000 \u00d7 1000 \u7684\u539f\u56fe\u5750\u6807\u6362\u7b97\u3002 */\n.rhythm-charge { position:absolute;inset:0; }\n.rhythm-charge .plug-display {\n  left:62.5%;top:54.8%;width:2.23%;height:1.59%;border-radius:20%;\n  background:#a5fff1;box-shadow:0 0 4px #b1fff9;opacity:.15;\n  animation:rhythm-indicator 3.6s ease-in-out infinite;\n}\n/* \u79fb\u52a8\u5c42\u4e2d\u5fc3\u56fa\u5b9a\u5728\u67aa\u5934 (644,600)\u3002\u8fb9\u957f\u4e3a\u5e95\u56fe\u7684 10%\uff0c\u4f4d\u79fb 1% \u5bf9\u5e94\u539f\u56fe 1 \u4e2a\u5355\u4f4d\u3002 */\n.rhythm-charge .plug-flow {\n  left:59.4%;top:55%;width:10%;height:10%;opacity:0;\n  animation:rhythm-energy 3.6s linear infinite;\n}\n.rhythm-charge .plug-flow::before {\n  content:\"\";position:absolute;inset:47%;border-radius:50%;\n  background:#eaffee;box-shadow:0 0 4px 1px #7df4ea;\n}\n.rhythm-charge .plug-ring {\n  left:68.5%;top:60.2%;width:2.2%;height:2.2%;border-radius:50%;\n  background:radial-gradient(circle closest-side,#f9fff6,#a1ffe99c 37%,transparent 96%);\n  opacity:0;animation:rhythm-connected 3.6s ease-in-out infinite;\n}\n@keyframes rhythm-indicator { 0%,100%{opacity:.15} 20%{opacity:.83} 58%{opacity:.26} }\n@keyframes rhythm-connected { 0%,58%,90%,100%{opacity:0} 66%{opacity:1} }\n/* \u6cbf\u67aa\u7ebf\u6309\u8def\u7a0b\u53d6\u70b9\uff0c\u5f2f\u9053\u52a0\u5bc6\u3002\u76f4\u63a5\u4f4d\u79fb\u907f\u514d\u90e8\u5206 iOS WebView \u5c06\u5149\u70b9\u753b\u5728\u5e95\u56fe\u539f\u70b9\u3002 */\n@keyframes rhythm-energy {\n  0%,21% { transform:translate3d(0,0,0);opacity:0; }\n  26% { transform:translate3d(1.7%,12.1%,0);opacity:1; }\n  31% { transform:translate3d(2.8%,24.2%,0); }\n  35% { transform:translate3d(4.3%,33.8%,0); }\n  37% { transform:translate3d(5.7%,38.4%,0); }\n  39% { transform:translate3d(8.0%,42.8%,0); }\n  41% { transform:translate3d(11.4%,46.2%,0); }\n  43% { transform:translate3d(15.9%,47.9%,0); }\n  45% { transform:translate3d(20.8%,47.7%,0); }\n  47% { transform:translate3d(24.9%,45.3%,0); }\n  49% { transform:translate3d(27.6%,41.2%,0); }\n  51% { transform:translate3d(29.2%,36.6%,0); }\n  55% { transform:translate3d(31.8%,27.3%,0); }\n  57% { transform:translate3d(33.5%,22.7%,0); }\n  59% { transform:translate3d(36.1%,18.5%,0);opacity:1; }\n  61% { transform:translate3d(39.7%,15.3%,0); }\n  63% { transform:translate3d(44.2%,13.5%,0); }\n  65%,100% { transform:translate3d(49%,13%,0);opacity:0; }\n}\n\n/* \u6668\u660f\u7684\u8fdc\u5904\u98de\u9e1f\u3002\u8f68\u8ff9\u3001\u7ffc\u5c16\u548c\u6574\u4f53\u8fdb\u573a\u5206\u522b\u4f5c\u7528\u5728\u4e09\u5c42\u4e0a\u3002 */\n.rhythm-flock { position:absolute;left:0;top:13%;width:100%;height:11%; }\n.rhythm[data-period=dawn] .rhythm-flock { top:19%; }\n.rhythm-bird {\n  position:absolute;left:0;top:0;width:100%;height:5rem;\n  animation:rhythm-glide 15s linear infinite;opacity:0;\n}\n.rhythm-bird:nth-child(2) { --wing:1.55%;top:48%;animation-delay:.61s; }\n.rhythm-bird:nth-child(3) { --wing:1.3%;top:7%;animation-delay:.97s; }\n.rhythm-bird:before,.rhythm-bird:after {\n  content:\"\";position:absolute;top:0;left:0;width:var(--wing,1.95%);height:100%;\n  border-top:1.55rem solid #883d51;border-radius:100% 80% 0 0;\n  transform-origin:100% 2%;animation:rhythm-wing 1.04s ease-in-out infinite;\n}\n.rhythm-bird:after { left:var(--wing,1.95%);transform-origin:0% 2%;--side:-1; }\n.rhythm[data-period=dawn] .rhythm-bird:before,.rhythm[data-period=dawn] .rhythm-bird:after { border-color:#246570; }\n.rhythm-bird:nth-child(2):before,.rhythm-bird:nth-child(2):after { animation-duration:.87s; }\n.rhythm-bird:nth-child(3):before,.rhythm-bird:nth-child(3):after { animation-duration:.97s; }\n@keyframes rhythm-glide {\n  0% { transform:translate3d(-6%,130%,0);opacity:0; }\n  10% {opacity:.6;}\n  36% { transform:translate3d(45%,-42%,0); }\n  60% {opacity:.6;}\n  76%,100% { transform:translate3d(103%,62%,0);opacity:0; }\n}\n@keyframes rhythm-wing {\n  0%,100% { transform:rotate(calc(var(--side,1) * 24deg)); }\n  50% { transform:rotate(calc(var(--side,1) * -16deg)); }\n}\n\nmain[data-page=highlight] { --paper:#101438; }\nmain[data-page=highlight] .debug-toggle { color:white; }\n.highlight {\n  --accent:var(--night-yellow);\n  --paper:#101438;\n  color:#fff;\n}\n.highlight .art {\n  background:radial-gradient(ellipse 85% 51% at 92% 14%,#553b9952,transparent),\n    linear-gradient(to bottom,#101438,#151b54 36%,#0b207d 62%,#2239bf 78%,#13195e);\n}\n.bay-grain { position:absolute;inset:0;opacity:.032;background-size:145rem 145rem; }\n.bay-stage { position:absolute;bottom:0;left:0;width:100%;aspect-ratio:1; }\n.bay-stage .world { width:100%;display:block; }\n.bay-show { position:absolute;left:0;width:100%;pointer-events:none; }\n.highlight-copy {\n  position:absolute;inset-inline:var(--pad);top:max(7.75%,calc(env(safe-area-inset-top,0px) + 10px));z-index:2;\n}\n.highlight-copy p { line-height:1.5; }\n.highlight .highlight-date { color:#eceeff; }\n.highlight-copy h1 { margin-top:10.4rem;font:600 24.96rem/1.35 MiSans,sans-serif; }\n.highlight-record {\n  display:flex;align-items:baseline;margin:3.12rem 0 15.6rem;\n  font:600 50.96rem/1.05 MiSans,sans-serif; color:var(--accent);\n}\n.highlight-record > :first-child { font-size:34.32rem; color:#fff; }\n.highlight-record .value { position:relative;font:81.12rem/1.04 num,sans-serif;margin:0 3.12rem; }\n/* \u4ee5\u6700\u7ec8\u6392\u7248\u4e3a\u57fa\u51c6\uff0c\u5c06\u516b\u4e2a 0 \u53e0\u5728\u9996\u4f4d\u6570\u5b57\u4e0a\u3002\u52a8\u753b\u53ea\u6539\u53d8\u4f4d\u79fb\u3001\u7f29\u653e\u548c\u900f\u660e\u5ea6\u3002 */\n.record-zeros { position:absolute;inset:0;display:grid;grid-template-columns:100%;pointer-events:none; }\n.record-zeros > span { grid-area:1/1;min-width:0;text-align:center;opacity:0; }\n.record-zeros > span::before { content:\"0\"; }\n.highlight-record .digit,.record-zeros > span { transform-origin:0 85%; }\n.record-unit { transform-origin:0 84%; }\n.record-yi { position:relative; }\n.record-yi > span { position:relative;display:block; }\n.record-glow {\n  position:absolute;inset:-33%;opacity:0;\n  background:radial-gradient(ellipse closest-side,#fffddd 0%,#fff56cb8 13%,#ffd82259 36%,#ffb70019 62%,transparent 100%);\n}\n.highlight-personal { display:flex;align-items:baseline;flex-wrap:wrap; }\n.highlight-kwh {\n  display:inline-flex;align-items:baseline;color:var(--accent);\n  white-space:nowrap;font:600 18.72rem/1.2 MiSans,sans-serif;\n}\n.highlight-kwh .value { margin:0 3.12rem 0 4.16rem;font:var(--kwh-size,29.12rem)/1.15 num,sans-serif; }\n.highlight-thanks { margin-top:7.28rem; }\n.compact .highlight-copy { top:max(6.35%,calc(env(safe-area-inset-top,0px) + 7px)); }\n.compact .highlight-copy h1 { margin-top:6.24rem; }\n.compact .highlight-record { margin:0 0 8.32rem; }\n.compact .highlight-thanks { margin-top:4.16rem; }\n.dense .highlight-copy { top:max(5.7%,calc(env(safe-area-inset-top,0px) + 6px)); }\n.dense .highlight-record .value { font-size:74.88rem; }\n.bay-water { position:absolute;inset:calc(100% * 600 / 1080) auto auto 0;width:100%;height:calc(100% * 420 / 1080);z-index:0; }\n.bay-boat { position:absolute;left:8%;bottom:24%;width:12.3%;transform-origin:50% 100%;z-index:1; }\n.bay-boat img { width:100%;display:block;-webkit-mask-image:linear-gradient(#000 94%,transparent 100%);mask-image:linear-gradient(#000 94%,transparent 100%); }\n.bay-stars i {\n  position:absolute;width:var(--dot);height:var(--dot);border-radius:50%;background:#fffbeb;\n  box-shadow:0 0 5px #97daff;animation:bay-star var(--period) ease-in-out infinite both;\n}\n@keyframes bay-star { 0%,77%,100%{opacity:0} 34%{opacity:.95} 53%{opacity:.35} }\n\nmain[data-page=member],.member { --paper:#111434; }\n.member {\n  color:#fff;\n  --champagne:#ffdf9f;\n  --join-bg:linear-gradient(105deg,#fff1ce 3%,#ffe3b8 47%,#ffc7a6 100%);\n}\n.member .art { background:#111434; }\n.member-sky { position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center bottom; }\n.member-copy {\n  position:absolute;z-index:2;inset-inline:var(--pad);\n  top:max(7.35%,calc(env(safe-area-inset-top,0px) + 10px));\n}\n.member-copy p { line-height:1.55; }\n.member-copy .member-year { color:#cfd3ee; }\n.member-copy h1 { font:600 26rem/1.36 MiSans,sans-serif;margin-top:4.16rem; }\n.member-habit { margin-top:24.96rem; }\n.member-saving {\n  display:flex;align-items:baseline;align-content:center;flex-wrap:wrap;\n  min-height:78.624rem;white-space:nowrap;color:var(--champagne);\n  font:600 24.96rem/1.2 MiSans,sans-serif;\n}\n.member-saving .value {\n  margin:0 5.2rem 0 -.04em;\n  font:var(--amount-size)/1.08 num,sans-serif;\n}\n.member-benefit,.member-extra { color:#e6e8f7; }\n.member-benefit { margin-top:14.56rem; }\n.member-benefit span { color:var(--champagne); }\n.compact .member-copy { top:max(6%,calc(env(safe-area-inset-top,0px) + 7px)); }\n.compact .member-habit { margin-top:15.6rem; }\n.compact .member-benefit { margin-top:13.52rem; }\n.dense .member-copy { top:max(5.3%,calc(env(safe-area-inset-top,0px) + 6px)); }\n.member-stage { position:absolute;aspect-ratio:1;left:50%;translate:-50% 0; }\n.member-hover,.member-wallet { position:absolute;inset:0; }\n.member-hover { animation:member-drift 5.4s ease-in-out 1.1s infinite; }\n.member-wallet { transform:rotate(-4deg); }\n/* \u521d\u7248\u6bdb\u6be1\u524d\u888b\u4e0e\u9ad8\u80cc\u5185\u886c\u5206\u522b\u4fdd\u7559\u5404\u81ea\u7684\u539f\u59cb\u6bd4\u4f8b\u3002 */\n.member-lining,.member-pocket { position:absolute;left:0;width:100%;height:auto; }\n.member-lining { top:31.5%; }\n.member-pocket { top:44.5%; }\n.member-wallet::before {\n  content:'';position:absolute;inset:37% 4.5% 9%;border-radius:12% / 18%;\n  background:#995932;box-shadow:0 15rem 30rem #120a3b54,0 5rem 7rem #120a3b2e;\n}\n/* ISO ID-1\uff1a85.60 \u00d7 53.98 mm\uff0c\u5706\u89d2\u534a\u5f84\u7ea6 3.18 mm\u3002\u62bd\u5361\u52a8\u753b\u53ea\u505a\u4f4d\u79fb\u548c\u65cb\u8f6c\u3002 */\n.member-draw {\n  position:absolute;top:19%;left:8.75%;width:82.5%;\n  aspect-ratio:85.6 / 53.98;transform:rotate(-5deg);\n}\n.member-card {\n  position:absolute;inset:0;border-radius:3.72% / 5.89%;overflow:hidden;\n  --face-offset:-10.9%;\n  background:#0b0e17;\n  box-shadow:-.45rem .75rem 0 #a2a1a8,-1rem 1.65rem 0 #474553,-1.4rem 2.2rem 0 #272336,\n             -2rem 5rem 9rem #160c2982,-2rem 12rem 16rem #2012264a;\n  animation:member-card-float 5.4s ease-in-out 1.65s infinite;\n}\n/* \u76f4\u63a5\u663e\u793a Top02 \u539f\u56fe\uff0c\u6309\u5bbd\u5ea6\u7b49\u6bd4\u7f29\u653e\u3002\u4ec5\u6536\u8d77\u4e0a\u65b9\u7a7a\u666f\uff0c\u5361\u9762\u4e0b\u6cbf\u85cf\u5728\u888b\u53e3\u91cc\u3002 */\n.member-card>img { display:block;position:absolute;left:0;top:var(--face-offset);width:100%;height:auto; }\n.member-card::after {\n  content:'';position:absolute;inset:0;border-radius:inherit;\n  box-shadow:inset 0 .7rem .25rem #fff3e9dc,inset 1rem 0 .5rem #d1cad78f,\n             inset -.85rem 0 .4rem #e4e7ffbe,inset 0 0 0 1.8rem #0a102642;\n}\n.member-gloss { position:absolute;inset:0;border-radius:inherit;overflow:hidden;transform:translateZ(0); }\n.member-gloss::after {\n  position:absolute;content:'';inset:0;\n  background:linear-gradient(109deg,transparent 18%,#faebdf09 31%,#fff2dc19 41%,#f6f7ff25 42%,#dfeeff08 51%,transparent 59%,#e3dfff0b 65%,transparent 70%);\n  transform:translateX(-110%);animation:member-sheen 6.5s ease-in-out 1.29s infinite;\n}\n.member-flare { position:absolute;aspect-ratio:150/165; }\n.member-flare.left { width:10.6%;top:10.3%;left:-.7%; }\n.member-flare.right { width:7.5%;top:18.8%;right:-1.5%; }\n.member-flare img { display:block;width:100%;animation:member-orbit 4.7s ease-in-out infinite; }\n.member-flare.right img { animation-delay:-2.2s;animation-duration:5.8s; }\n.member-stars i { position:absolute;opacity:0;background:#fff4d3;border-radius:50%;box-shadow:0 0 5px #bbc4ff;animation:member-twinkle ease-in-out infinite; }\n.cut-light {\n  position:absolute;display:block;background:white;\n  clip-path:polygon(50% 0,55% 31%,60% 40%,70% 45%,100% 50%,70% 55%,60% 60%,55% 69%,50% 100%,45% 69%,40% 60%,30% 55%,0 50%,30% 45%,40% 40%,45% 31%);\n}\n.member-card .cut-light { width:8%;aspect-ratio:1;opacity:0;animation:member-glint 5s ease-in-out 1.57s infinite; }\n.member-card .cut-a { left:56.1%;top:calc(var(--face-offset) + 28.93%); }\n.member-card .cut-b { left:78.85%;top:calc(var(--face-offset) + 27%);width:10%;animation-delay:1.87s; }\n.member-card .cut-c { left:13.85%;top:calc(var(--face-offset) + 22.3%);width:6.2%;animation-delay:3.55s; }\n.member-join {\n  pointer-events:auto;cursor:default;text-decoration:none;border-radius:100rem;height:max(44px,50.96rem);\n  font:600 16.64rem/1.25 MiSans,sans-serif;color:#322237;\n  background:var(--join-bg);box-shadow:inset 0 1px 0 #fff9,0 5rem 16rem #08104436;\n  display:flex;align-items:baseline;justify-content:center;align-content:center;flex-wrap:wrap;\n  position:absolute;z-index:3;inset-inline:var(--pad);bottom:max(62px,65.52rem);\n  width:max-content;max-width:calc(100% - 2 * var(--pad));margin-inline:auto;padding-inline:var(--pad);\n}\n.member-join span { margin-right:3.12rem; }\n.member-join b { font:18.72rem/1 num,sans-serif; }\n@keyframes member-drift {\n  0%,100% { transform:translateY(0); } 50% { transform:translateY(-1.9%); }\n}\n@keyframes member-card-float {\n  0%,100% { transform:none; } 50% { transform:translateY(-.6%) rotate(-.28deg); }\n}\n@keyframes member-orbit {\n  0%,100% { transform:translateY(-8%) rotate(-10deg); } 50% { transform:translateY(13%) rotate(12deg); }\n}\n@keyframes member-twinkle { 0%,87%,100% { opacity:0; } 33% { opacity:1; } 57% { opacity:.46; } }\n@keyframes member-sheen { 0% { transform:translateX(-110%); } 31%,100% { transform:translateX(110%); } }\n@keyframes member-glint {\n  0%,24%,100% { opacity:0;transform:scale(.15) rotate(0); }\n  9% { opacity:1;transform:scale(1) rotate(23deg); } 24% { transform:scale(.35) rotate(48deg); }\n}\n@media (prefers-reduced-motion:reduce) {\n  .member-gloss::after { animation:none; }\n  .member-stars i:nth-child(odd) { opacity:.72; }\n}\n\n/* \u5e74\u5ea6\u5b9e\u7701\u4e0e\u5f00\u901a\u9875\u5171\u7528\u5b57\u53f7\u3001\u8fb9\u8ddd\u3001\u591c\u7a7a\u6587\u5b57\u8272\u3002 */\nmain[data-page=member] .debug-toggle { color:#fff; }\n.member-earned h1 { margin:0;font-size:24.96rem; }\n.member-earned .member-saving { margin-top:6.24rem; }\n.member-earned .starts-one .member-saving .value { margin-left:-.128em; }\n.member-earned .earned-rank { margin-top:5.2rem;color:#e9ebff; }\n.earned-rank b { font:19.76rem/1.15 num,sans-serif;color:#fff; }\n/* \u6309\u4e24\u6bb5\u5b8c\u6574\u7684\u77ed\u8bed\u6362\u884c\uff0c\u8ba9\u957f\u6570\u5b57\u548c\u5355\u4f4d\u59cb\u7ec8\u8fde\u5728\u4e00\u8d77\u3002 */\n.earned-usage { display:flex;flex-wrap:wrap;align-items:baseline;margin-top:5.2rem; }\n.earned-usage > span { display:inline-flex;align-items:baseline;white-space:nowrap; }\n.earned-usage .value { margin-inline:4.16rem;font:20.8rem/1.15 num,sans-serif;color:var(--champagne); }\n.earned-favorite { margin-top:26rem; }\n.earned-favorite h2 { font:400 17.68rem/1.55 MiSans,sans-serif;color:#e0e4fa; }\n.earned-favorite .earned-name {\n  margin-top:2.08rem;font:600 21.84rem/1.42 MiSans,sans-serif;overflow-wrap:anywhere;text-wrap:balance;\n  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;\n}\n.earned-name.long-name { font-size:17.68rem; }\n.compact .earned-favorite { margin-top:17.68rem; }\n.compact .member-earned .earned-rank,.compact .earned-usage { margin-top:3.12rem; }\n/* C \u5976\u6cb9\u767d\u5782\u8033\u3002\u6295\u5e01\u53e3\u3001\u8868\u60c5\u548c\u4e91\u57ab\u5728\u540c\u4e00\u5f20 360 \u00d7 360 \u753b\u677f\u5185\u5b9a\u4f4d\u3002 */\n.bank-bed,.bank-hop,.bank-flex,.bank-opening { position:absolute;inset:0; }\n.bank-bed,.bank-flex { transform-origin:47.2% 92%; }\n.bank-cloud { position:absolute;display:block;width:max(132%,calc(var(--frame-width)*1.24));left:50%;top:90.5%;translate:-50% -30%;height:auto; }\n/* \u6df1\u84dd\u8fd1\u666f\u6cbf\u5c4f\u5e55\u5e95\u8fb9\u8986\u76d6\u4e91\u53f0\u3002\u5bbd\u77ed\u5c4f\u9650\u5236\u4e0a\u6cbf\u9ad8\u5ea6\uff0c\u7ed9\u5c0f\u732a\u811a\u4e0b\u7559\u51fa\u6d45\u8272\u4e91\u9762\u3002 */\n.bank-foreground {\n  position:absolute;left:-1%;bottom:min(0px,calc(7% + 27px - var(--frame-width) * .19));\n  width:102%;height:auto;display:block;\n}\n.bank-shadow {\n  position:absolute;inset:0;transform-origin:47% 90%;\n  background:\n    radial-gradient(ellipse 11% 3.2% at 30.328333% 87.231111%,#603454a0,transparent),\n    radial-gradient(ellipse 11% 3.2% at 49.291111% 92.813611%,#603454a0,transparent),\n    radial-gradient(ellipse 11% 3.2% at 69.9375% 87.053889%,#603454a0,transparent),\n    radial-gradient(ellipse 36% 11% at 50% 87%,#54284999,#5f354b5c 53%,transparent);\n}\n.bank-body { position:absolute;left:11.011111%;top:20.772778%;width:77.977778%;aspect-ratio:1; }\n.bank-pig { display:block;width:100%;height:auto; }\n.bank-face { position:absolute;left:11.818182%;top:34.090909%;width:32.045455%;height:26.818182%;overflow:hidden; }\n.bank-eyes { display:block;width:100%;height:800%; }\n.bank-wink,.bank-flash,.bank-spark { opacity:0; }\n.bank-wink { width:4.6%;aspect-ratio:.86;left:33.409091%;top:46.25%;background:#fff; }\n/* \u6cbf\u659c\u6295\u5e01\u53e3\u7684\u524d\u6cbf\u88c1\u5207\uff0c\u4e2d\u5fc3\u7ea6\u5728 (181, 123)\u3002 */\n.bank-opening {\n  clip-path:polygon(0 -20%,100% -20%,100% 30.828333%,59.899444% 30.828333%,\n    56.010556% 31.956111%,53.232778% 32.906111%,50.177222% 34.064444%,\n    46.843889% 35.414444%,44.343889% 36.506111%,40.455% 38.411667%,0 38.411667%);\n}\n/* 96 \u00d7 96 \u7684\u753b\u5e45\u4ee5\u6295\u5e01\u53e3\u4e2d\u5fc3\u4e3a\u8f74\u3002\u9759\u6001\u53d6\u5e8f\u53f7 38 \u7684\u659c\u4fa7\u9762\u3002 */\n.bank-coin { position:absolute;left:36.843889%;top:-.102222%;width:26.66667%;aspect-ratio:1; }\n.bank-reel { position:absolute;inset:0;overflow:hidden; }\n.bank-spin {\n  display:block;width:900%;height:900%;max-width:none;\n  transform:translate3d(-22.222222%,-44.444444%,0);\n}\n.bank-flash {\n  position:absolute;left:35.455%;top:24.897778%;width:29%;height:20%;transform:rotate(-19deg);\n  background:radial-gradient(ellipse,#fffad9 0%,#ffe886b3 28%,#ffb84840 47%,transparent 70%);\n}\n.bank-spark,.bank-twinkle {\n  aspect-ratio:.76;background:#fff6c9;filter:drop-shadow(0 0 3rem #ffba48b3);\n}\n.bank-spark { width:5%;top:26.286667%;left:55.455%; }\n.bank-spark:last-child { width:3.2%;left:42.677222%; }\n.bank-twinkle.left { left:27%;top:14%;width:4.7%; }\n.bank-twinkle.right { left:79%;top:21.5%;width:3.6%; }\n\n/* \u5361\u7247\u6309\u5bbd\u5ea6\u7b49\u6bd4\u7f29\u653e\u3002\u6eda\u52a8\u533a\u94fa\u6ee1\u5c4f\u5e55\uff0c\u5e95\u90e8\u7559\u51fa\u628a\u80f6\u56ca\u6eda\u5230\u6309\u94ae\u4e0a\u65b9\u7684\u7a7a\u95f4\u3002 */\nmain[data-page=\"personality\"] { --frame-width:min(100vw,480px); min-height:0; touch-action:pan-y; }\n.personality {\n  --safe:max(calc(12 * var(--p9-screen)),env(safe-area-inset-bottom,0px));\n  --action-height:calc(50 * var(--p9-screen) + var(--safe));\n  background-image:var(--p9-bg);\n  font:400 16px/1.4 MiSans,sans-serif; text-align:center; color:#46484f; pointer-events:auto;\n}\n.personality img { display:block; pointer-events:none; -webkit-user-drag:none; }\n.p9-scroll {\n  position:absolute; inset:0;\n  padding-bottom:var(--action-height); scroll-padding-bottom:var(--action-height);\n  overflow-x:hidden; overflow-y:auto; overscroll-behavior-y:contain; touch-action:pan-y;\n}\n/* \u5185\u5c42\u9650\u4f4f\u7f29\u653e\u524d\u7684\u903b\u8f91\u753b\u677f\uff0c\u907f\u514d\u7a84\u5c4f\u51fa\u73b0\u591a\u4f59\u7684\u6eda\u52a8\u8ddd\u79bb\u3002 */\n.p9-sheet { position:relative; overflow:hidden; overflow:clip; height:var(--sheet-height); }\n.p9-roads {position:absolute; width:110.943%; left:-6.92%; top:calc(-25.36 * var(--p9-screen)); height:auto; }\n.p9-layout { width:375px; position:absolute; top:0; left:calc(50% - 187.5px); transform-origin:top center; transform:scale(var(--p9-scale)); }\n.p9-card { display:flow-root; position:absolute; width:345px; left:15px; top:0; transform-origin:50% 0; }\n.p9-top { position:absolute; width:345px; height:110px; top:var(--strap); }\n.p9-body { margin-top:calc(108px + var(--strap)); height:calc(var(--copy) - var(--strap) - 58px); }\n.p9-kicker,.p9-title,.p9-hero,.p9-copy,.p9-brand { position:absolute; }\n.p9-kicker { top:var(--heading); width:255px; height:24px; left:45px; }\n.p9-title { top:var(--title); width:295px; height:101px; left:25px; }\n.p9-title img { width:295px; height:101px; }\n.p9-hero { width:var(--heroSize); height:var(--heroSize); left:calc(50% - var(--heroSize)/2); top:var(--heroTop); object-fit:contain; }\n.p9-copy { z-index:1; white-space:nowrap; top:calc(var(--copy) + var(--textInset)); left:19px; width:307px; line-height:24px; }\n.p9-copy span { display:block; }\n.p9-cut { width:345px; height:40px; margin:-2px 0; position:relative; }\n.p9-tail { background:linear-gradient(var(--p9-tail),white); padding:2px 19px 9px; min-height:98px; border-radius:0 0 22.416px 22.416px; }\n.p9-stats { height:75px; display:grid; align-items:center; justify-content:center; grid-template-columns:calc(151px - var(--p9-extra)*.52) 1px calc(144px + var(--p9-extra)*.8); color:var(--p9-label); }\n.p9-spend { display:grid; justify-items:center; gap:5px; padding-right:9px; color:var(--p9-ink); font:600 14px/18px MiSans,sans-serif; }\n.p9-stats .value { color:var(--p9-number); font:400 var(--p9-detail-size)/17px num,MiSans,sans-serif; }\n.p9-stats .p9-amount .value { color:var(--p9-accent); font-size:var(--p9-lead); line-height:33px; }\n.p9-amount { display:flex; justify-content:center; gap:4px; align-items:baseline; line-height:17px; font-size:13px; }\n.p9-divider { width:1px; height:53px; background:var(--p9-divider); }\n.p9-rows { display:grid; gap:8px; padding-left:calc(20px - var(--p9-extra)*.20); }\n.p9-rows>div { display:flex; align-items:baseline; gap:3px; height:17px; white-space:nowrap; font-size:12.5px; line-height:17px; }\n.p9-rows .value { margin-left:auto; }\n.p9-rows small { font-size:11.5px; width:13px; color:var(--p9-unit); }\n.p9-awards { margin-top:var(--footGap); padding-bottom:7px; display:grid; grid-template-rows:28.8px auto; row-gap:5.2px; }\n.p9-heading { place-self:center; width:var(--awardWidth); height:var(--awardHeight); }\n.p9-badges { display:flex; justify-content:center; flex-wrap:wrap; gap:8px 4px; }\n.p9-badges button { position:relative; flex:none; width:73px; height:72px; display:grid; justify-items:center; font-size:12px; line-height:16px; color:#565864; }\n.p9-badges img { position:relative; z-index:1; width:56px; height:56px; }\n.p9-brand { width:162px; height:24px; top:calc(var(--end) + 8px); left:92px; }\n.p9-actions {\n  --u:var(--p9-screen); position:absolute; left:0; bottom:0; width:100%; isolation:isolate;\n  display:flex; gap:calc(12 * var(--u)); padding:calc(32 * var(--u)) calc(20 * var(--u)) var(--safe);\n  pointer-events:none;\n}\n/* \u6e10\u9690\u5e95\u8272\u548c\u767d\u8272\u6e10\u53d8\u90fd\u5c5e\u4e8e\u64cd\u4f5c\u680f\uff0c\u968f\u6309\u94ae\u4e00\u8d77\u79fb\u52a8\u548c\u6de1\u5165\u3002\u5e95\u8272\u53d6\u81ea\u540c\u4e00\u5e45\u9875\u9762\u6e10\u53d8\u3002 */\n.p9-actions::before, .p9-actions::after {\n  content:\"\"; position:absolute; inset:0; z-index:-1;\n}\n.p9-actions::before {\n  top:auto; height:calc(var(--action-height) + 10px);\n  background:var(--p9-bg) bottom / 100% 100vh no-repeat;\n  background-size:100% 100dvh;\n  -webkit-mask-image:linear-gradient(transparent,#000 10px);\n  mask-image:linear-gradient(transparent,#000 10px);\n  pointer-events:auto;\n}\n.p9-actions::after { background:linear-gradient(#fff0,white); }\n.p9-actions button {\n  --angle:178.77deg; appearance:none; pointer-events:auto; border-radius:80px; color:white;\n  height:calc(50 * var(--u)); display:flex; align-items:center; justify-content:center;\n  background:var(--grain) center/100% 100% no-repeat,linear-gradient(var(--angle),rgba(var(--p9-hi),.26),rgba(var(--p9-hi),.135) 23%,rgba(var(--p9-hi),.016) 50%,rgba(var(--p9-lo),0) 56%,rgba(var(--p9-lo),.11) 76%,rgba(var(--p9-lo),.43)),var(--p9-accent);\n}\n.p9-actions .p9-replay { --angle:165.96deg; width:calc(50 * var(--u)); flex-direction:column; font-size:calc(11 * var(--u)); line-height:calc(15 * var(--u)); }\n.p9-replay img { width:calc(15 * var(--u)); height:calc(18 * var(--u)); margin:calc(1 * var(--u)) 0; transform:scaleX(-1); }\n.p9-share { flex:1; gap:calc(6 * var(--u)); font-weight:600; font-size:calc(17 * var(--u)); }\n.p9-share img { width:calc(22 * var(--u)); height:calc(22 * var(--u)); }\nmain[data-page=\"personality\"] #scene-options { width:min(318px,calc(100% - 32px)); max-width:none; border-radius:15px; box-shadow:0 6px 30px #0b24352b; }\n.p9-choices { padding:12px 12px 0; color:#27343b; }\n#scene-options .p9-choices button { border:0; text-align:center; display:flex; justify-content:center; align-items:center; font:400 13px/18px MiSans,sans-serif; padding:6px 1px; min-height:35px; border-radius:7px; gap:0; color:inherit; }\n#scene-options .p9-choices button::after { content:none; }\n.p9-choice-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:5px; }\n.p9-choice-grid:first-child { grid-template-columns:repeat(4,1fr); padding:3px; background:#f0f3f5; border-radius:9px; margin-bottom:9px; }\n#scene-options .p9-choice-grid button { background:#f4f6f8; }\n#scene-options .p9-choice-grid:first-child button { background:transparent; }\n#scene-options .p9-choice-grid button[aria-pressed=true] { color:#075bc9; background:#e3f0ff; font-weight:600; }\n#scene-options .p9-choice-grid:first-child button[aria-pressed=true] { color:#fff; background:#24374c; }\n#scene-options .p9-choices + .debug-count-row, main[data-page=\"personality\"] #scene-options .debug-long {\n  width:calc(100% - 24px); margin:0 12px; padding:0 3px; border-top:1px solid #e9edf2; border-radius:0;\n}\n#scene-options .p9-choices + .debug-count-row { margin-top:11px; color:#27343b; }\nmain[data-page=\"personality\"] #scene-options .debug-long { margin-bottom:5px; }\n\n.p9-dialog { position:fixed;inset:0;box-sizing:border-box;width:var(--frame-width);height:100vh;height:100dvh;max-width:100%;max-height:100%;margin:auto;padding:0;border:none;overflow:hidden;touch-action:none;overscroll-behavior:none;background:transparent;color:#fff;text-align:center;font:400 16px/1.45 MiSans,sans-serif; }\n.p9-dialog::backdrop { background:transparent; }\n.p9-dialog:not([open]) { display:none; }\n/* \u72ec\u7acb\u7684\u6df1\u8272\u821e\u53f0\u3002\u5f39\u5c42\u5347\u5165\u6d4f\u89c8\u5668\u9876\u5c42\u65f6\u65e0\u9700\u6309\u5e27\u6293\u53d6\u5e95\u56fe\uff0c\u907f\u514d WebKit \u900f\u51fa\u6b63\u6587\u3002 */\n.p9-shade { position:absolute;inset:0;\n  --glow:#1a2930;\n  background:radial-gradient(ellipse 74% 35% at 50% 30%,#34323b99,transparent),\n    linear-gradient(var(--glow),#232532 29%,#101321 64%,#1e2330);\n}\n@supports (color:color-mix(in srgb,red,black)) {\n  .p9-shade { --glow:color-mix(in srgb,var(--p9-accent) 10%,#1c1e2b); }\n}\n.p9-beams { position:absolute;left:0;top:0;width:100%;height:calc(812 * var(--d) + var(--dy)); }\n.p9-close { position:absolute;z-index:3;top:max(env(safe-area-inset-top),calc(27 * var(--d)));right:calc(9 * var(--d));width:44px;height:44px;display:grid;place-items:center; }\n.p9-close img { width:25.52px;height:25.52px; }\n.p9-deck { position:absolute;top:calc(var(--dy) + 264 * var(--d));width:100%;left:0;display:flex;align-items:center;justify-content:center;cursor:grab; }\n.p9-deck:active { cursor:grabbing; }\n.p9-deck img { position:absolute;width:calc(230 * var(--d));height:calc(230 * var(--d));object-fit:contain;transform-origin:center; }\n.p9-deck button { position:absolute;width:22%;height:calc(197 * var(--d));z-index:2; }\n.p9-prev { left:0; }.p9-next { right:0; }\n.p9-details { position:absolute;top:calc(var(--dy) + 397 * var(--d));left:0;width:100%; }\n#p9-badge-name { font-size:calc(28 * var(--d));font-weight:600;line-height:calc(40 * var(--d));letter-spacing:calc(.6 * var(--d));color:#fffaf2;outline:0; }\n.p9-rule-label {display:flex;align-items:center;justify-content:center;gap:calc(12 * var(--d));margin:calc(23 * var(--d)) 0 calc(11 * var(--d));font-size:calc(14 * var(--d));line-height:calc(22 * var(--d));letter-spacing:1px;color:#e6cda9}\n.p9-rule-label::before,.p9-rule-label::after {content:\"\";width:calc(47 * var(--d));height:1px;background:linear-gradient(90deg,transparent,#e6cda98f)}\n.p9-rule-label::after {transform:rotate(180deg)}\n#p9-rule { font-size:calc(17 * var(--d));line-height:calc(28 * var(--d));color:#f1f1f5; }\n#p9-rule b { color:#ffda94;font-weight:600;font-family:num,MiSans,sans-serif; }\n.p9-dots { position:absolute;top:calc(var(--dy) + 585 * var(--d));height:calc(44 * var(--d));left:0;width:100%;display:flex;justify-content:center; }\n.p9-dots button {display:grid;place-items:center;width:calc(15 * var(--d));height:100%;transition:width .22s;}\n.p9-dots button::before { content:\"\";width:calc(5 * var(--d));height:calc(5 * var(--d));border-radius:12px;background:#fff6e66b;transition:width .22s; }\n.p9-dots [aria-current=true] {width:calc(25 * var(--d))}\n.p9-dots [aria-current=true]::before {width:calc(15 * var(--d));background:#ffdb9c}\n.p9-back { display:grid;place-items:center;font-size:calc(17 * var(--d));font-weight:600;background:linear-gradient(100deg,#ffe8b7,#ffc876);color:#49321f;border-radius:40px;width:calc(176 * var(--d));height:calc(48 * var(--d)); }\n.p9-back {position:absolute;top:calc(var(--dy) + 666 * var(--d));left:50%;transform:translateX(-50%);}\n@media(prefers-reduced-motion:reduce){.p9-dots button,.p9-dots button::before{transition:none}}\n";
document.body.insertAdjacentHTML("beforeend","\n  <template id=\"journey\">\n    <section class=\"page journey\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <div class=\"stage\">\n          <img class=\"world\" data-src=\"suitcase\" alt=\"\">\n          <img class=\"tufts\" data-src=\"grass\" alt=\"\" hidden>\n          <div class=\"layer\">\n            <canvas class=\"river\" width=\"268\" height=\"128\"></canvas>\n            <div class=\"strip sky\">\n              <img class=\"prop cloud\" data-src=\"cloud\" alt=\"\">\n              <img class=\"prop puff\" data-src=\"puff\" alt=\"\">\n              <img class=\"prop balloon\" data-src=\"balloon\" alt=\"\">\n            </div>\n            <div class=\"strip\">\n              <div class=\"sky-particles\">\n                <img class=\"cloudlet\" data-src=\"puff\" alt=\"\">\n                <img class=\"cloudlet\" data-src=\"puff\" alt=\"\">\n                <img class=\"cloudlet\" data-src=\"puff\" alt=\"\">\n              </div>\n              <div class=\"roadway\">\n                <div class=\"vehicle\">\n                  <img class=\"bodywork\" data-src=\"car\" alt=\"\">\n                  <span class=\"wheel rear\"><img data-src=\"wheel\" alt=\"\"></span>\n                  <span class=\"wheel front\"><img data-src=\"wheel\" alt=\"\"></span>\n                </div>\n              </div>\n            </div>\n            <div class=\"strip forest-edge\">\n              <img class=\"prop fir\" data-src=\"fir\" alt=\"\">\n              <img class=\"prop pine\" data-src=\"pine\" alt=\"\">\n            </div>\n          </div>\n          <div class=\"grass-frame\"><canvas class=\"grass-layer\"></canvas></div>\n        </div>\n      </div>\n      <div class=\"copy\">\n        <h1></h1>\n        <p class=\"intro\">\u662f\u6211\u4eec\u7b2c\u4e00\u6b21\u76f8\u9047\u7684\u65e5\u5b50</p>\n        <p class=\"since\">\u4e0d\u77e5\u4e0d\u89c9\uff0c\u5df2\u7ecf\u76f8\u8bc6\u4e86</p>\n        <div class=\"number\"><span class=\"value\" aria-hidden=\"true\"></span><span class=\"unit\">\u5929</span></div>\n        <p class=\"wish\">\u65b0\u7684\u4e00\u5e74\uff0c\u613f\u4f60\u4e00\u8def\u987a\u98ce</p>\n      </div>\n    </section>\n  </template>\n  <template id=\"station\">\n    <section class=\"page station\" aria-label=\"\u5e74\u5ea6\u65e0\u5145\u7535\u8db3\u8ff9\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <div class=\"stage\">\n          <div class=\"skyline\">\n            <img class=\"dusk\" data-src=\"dusk\" width=\"1024\" height=\"1298\" alt=\"\">\n            <img class=\"windows west\" data-src=\"windows-west\" alt=\"\">\n            <img class=\"windows east\" data-src=\"windows-east\" alt=\"\">\n          </div>\n          <img class=\"world\" data-src=\"station\" width=\"1024\" height=\"1110\" alt=\"\">\n          <div class=\"downlight left\"><img data-src=\"lamp-left\" alt=\"\"></div>\n          <div class=\"downlight right\"><img data-src=\"lamp-right\" alt=\"\"></div>\n          <img class=\"reflection left\" data-src=\"pool-left\" alt=\"\">\n          <img class=\"reflection right\" data-src=\"pool-right\" alt=\"\">\n        </div>\n        <div class=\"station-stars\"></div>\n      </div>\n      <div class=\"station-copy\">\n        <h1>\u8fd9\u4e00\u7ad9\uff0c\u4e3a\u4f60\u7559\u76cf\u706f</h1>\n        <p class=\"intro\">2026\u5e74\uff0c\u4f60\u8fd8\u6ca1\u6709\u5728\u8fd9\u91cc\u7559\u4e0b\u5145\u7535\u8db3\u8ff9</p>\n        <p class=\"network\">\u8fd9\u4e00\u5e74\uff0c\u7279\u6765\u7535\u7528\u6237\u5df2\u8fbe</p>\n        <div class=\"number\"><span class=\"value\"></span><span>\u4e07</span></div>\n        <p class=\"coverage\">\u8d85<b class=\"value terminals\"></b><span>\u4e07\u53f0\u5145\u7535\u7ec8\u7aef\uff0c\u8986\u76d6<b class=\"value cities\"></b><span>\u5ea7\u57ce\u5e02</span></span></p>\n      </div>\n      <div class=\"station-actions\">\n        <a class=\"charge\" href=\"https://uri.amap.com/search?keyword=\u7279\u6765\u7535\u5145\u7535\u7ad9&amp;callnative=0\" target=\"_blank\" rel=\"noreferrer\">\u53bb\u5145\u7535</a>\n        <button type=\"button\" class=\"finish\">\u5b8c\u6210\u56de\u987e</button>\n      </div>\n    </section>\n  </template>\n  <template id=\"total\">\n    <section class=\"page total\" aria-label=\"\u5e74\u5ea6\u603b\u91cf\">\n      <div class=\"art\">\n        <div class=\"stage\" aria-hidden=\"true\">\n          <img class=\"world\" data-src=\"printer\" alt=\"\">\n          <img class=\"tufts\" data-src=\"grass\" hidden alt=\"\">\n          <span class=\"segment\"></span><span class=\"segment\"></span>\n          <span class=\"segment\"></span><span class=\"segment\"></span>\n          <canvas class=\"grass-layer\"></canvas>\n        </div>\n        <div class=\"bill-sky\" aria-hidden=\"true\">\n          <img class=\"mist west\" data-src=\"cloud\" alt=\"\">\n          <img class=\"mist east\" data-src=\"puff\" alt=\"\">\n        </div>\n        <div class=\"paper-tray\">\n          <div class=\"slip\">\n            <div class=\"paper-depth\" aria-hidden=\"true\"></div>\n            <div class=\"paper-rim\" aria-hidden=\"true\"><i></i></div>\n            <div class=\"ticket\">\n              <div class=\"ticket-top\">\n                <p class=\"ticket-lead\">\u8fd9\u4e00\u5e74\uff0c\u4f60\u4e00\u5171\u5145\u4e86</p>\n                <h1 class=\"energy-line\"><span class=\"value\" data-field=\"kwh\"></span><span class=\"energy-unit\">\u5ea6\u7535</span></h1>\n              </div>\n              <div class=\"ticket-rows visits\">\n                <p><span>\u7d2f\u8ba1\u5145\u7535</span><span><b class=\"value\" data-field=\"count\"></b>\u6b21</span></p>\n                <p><span>\u5145\u7535\u65f6\u957f</span><span><b class=\"value\" data-field=\"hours\"></b>\u5c0f\u65f6</span></p>\n                <p><span>\u6253\u5361\u7535\u7ad9</span><span><b class=\"value\" data-field=\"stations\"></b>\u5ea7</span></p>\n                <p><span>\u6253\u5361\u57ce\u5e02</span><span><b class=\"value\" data-field=\"cities\"></b>\u5ea7</span></p>\n              </div>\n              <div class=\"ticket-rows expenses\">\n                <p><span>\u5145\u7535\u82b1\u8d39</span><span><b class=\"value\" data-field=\"cost\"></b>\u5143</span></p>\n                <p><span>\u4e3a\u4f60\u7701\u4e0b</span><span><b class=\"value\" data-field=\"saved\"></b>\u5143</span></p>\n              </div>\n              <div class=\"ticket-end\"><p>\u6570\u5b57\u4f1a\u6de1\u53bb\uff0c<br>\u4f46\u6ee1\u7535\u51fa\u53d1\u7684\u4ece\u5bb9\uff0c\u59cb\u7ec8\u5982\u521d</p></div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </section>\n  </template>\n  <template id=\"monthly-meet\">\n    <span class=\"monthly-meet\" aria-hidden=\"true\">\n      <span class=\"meet-arrow\">\n        <span class=\"meet-clip\">\n          <span class=\"meet-ink\">\n            <svg viewBox=\"0 0 44 22\"><path d=\"M42 4Q15 .5 4.5 20\"/></svg>\n          </span>\n        </span>\n        <span class=\"meet-tip\">\n          <svg viewBox=\"0 0 44 22\"><path d=\"M3 11Q3 15.6 4.5 20Q9.2 17.6 14 17\"/></svg>\n        </span>\n      </span>\n      <span class=\"meet-writing\">\n        <span><svg viewBox=\"0 0 106.5 122\">\n          <g transform=\"translate(4 13) rotate(-5 50 50)\">\n            <path d=\"M22 6q7 6 9 12M7 34Q24 31 42 27Q31 47 4 64M25 50Q24 63 22 93M45 44l-9 9M28 52q8 4 14 11\"/>\n            <path d=\"M51 28C61 27 79 23 91 24Q91 57 81 82Q78 93 66 82M67 31Q63 71 42 88\"/>\n          </g>\n        </svg></span>\n        <span><svg viewBox=\"106.5 0 106.5 122\">\n          <g transform=\"translate(108 5) rotate(5 50 50)\">\n            <path d=\"M9 28Q16 30 24 37M6 78Q17 72 31 53M59 6Q50 30 34 44M50 29Q72 23 91 24L79 42\"/>\n            <path d=\"M62 42C60 62 50 80 27 92M59 57Q70 78 92 85\"/>\n          </g>\n        </svg></span>\n        <span><svg viewBox=\"213 0 106.5 122\">\n          <g transform=\"translate(212 13) rotate(-3 50 50)\">\n            <path d=\"M6 37Q24 35 46 29M30 6Q26 54 27 93M26 39Q19 57 3 71M30 44Q38 48 44 56\"/>\n            <path d=\"M54 20Q53 57 54 87M54 22Q76 17 91 18Q92 54 88 87M55 44Q66 41 82 40M56 63Q68 60 83 59M55 82Q69 79 87 80\"/>\n          </g>\n        </svg></span>\n        <span><svg viewBox=\"319.5 0 106.5 122\">\n          <g transform=\"translate(315 5) rotate(4 50 50)\">\n            <path d=\"M10 15q7 5 10 12M5 47l16 -3Q21 55 17 72L4 86Q15 73 20 75C32 89 65 90 99 86\"/>\n            <path stroke-width=\"7.2\" d=\"M37 12L39 39M38 13Q64 9 84 10L81 37M40 26L79 23M39 39L81 37M60 12Q58 39 59 65M33 51L33 74M33 52Q61 48 90 49Q91 62 88 74Q85 80 77 74M43 68Q60 65 74 62M70 57L76 66\"/>\n          </g>\n        </svg></span>\n      </span>\n    </span>\n  </template>\n  <template id=\"monthly\">\n    <section class=\"page monthly\" aria-label=\"\u6708\u5ea6\u5145\u7535\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <div class=\"monthly-grain\"></div>\n        <div class=\"coast\">\n          <img class=\"world\" width=\"1200\" height=\"960\" alt=\"\">\n        </div>\n        <div class=\"monthly-sky\"></div>\n      </div>\n      <h1 class=\"monthly-title\">\u4f60\u7684\u6708\u5ea6\u5145\u7535\u82b1\u8d39</h1>\n      <ol class=\"monthly-bars\" aria-label=\"\u5404\u6708\u5145\u7535\u82b1\u8d39\"></ol>\n      <div class=\"monthly-copy\">\n        <p class=\"monthly-lead\"><b></b>\u6708\uff0c\u5145\u7535\u91cf\u6700\u9ad8</p>\n        <div class=\"monthly-peak\"><span class=\"value\"></span><span>\u5ea6\u7535</span></div>\n        <p class=\"monthly-note\"></p>\n      </div>\n    </section>\n  </template>\n  <template id=\"rhythm\">\n    <section class=\"page rhythm\" aria-label=\"\u4e60\u60ef\u8282\u594f\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <div class=\"rhythm-grain\"></div>\n        <div class=\"rhythm-street\">\n          <img decoding=\"sync\" class=\"world\" alt=\"\" width=\"1080\" height=\"1080\">\n          <div class=\"rhythm-river\"></div>\n          <div class=\"rhythm-lights\"></div>\n          <div class=\"rhythm-charge\">\n            <i class=\"plug-flow\"></i>\n            <i class=\"plug-ring\"></i>\n            <i class=\"plug-display\"></i>\n          </div>\n        </div>\n        <div class=\"rhythm-sky\">\n          <img decoding=\"sync\" class=\"rhythm-orbit\" alt=\"\">\n          <img decoding=\"sync\" class=\"rhythm-haze\" alt=\"\">\n        </div>\n      </div>\n      <div class=\"rhythm-copy\">\n        <p class=\"rhythm-intro\">\u548c<span class=\"rhythm-figure\"><b class=\"value ratio\"></b><b>%</b></span>\u7684\u8f66\u4e3b\u4e00\u6837\uff0c\u4f60\u6700\u5e38\u5728</p>\n        <h1 class=\"rhythm-peak\"><time></time><span class=\"rhythm-dash\"></span><time></time><span class=\"rhythm-action\">\u5145\u7535</span></h1>\n        <p class=\"rhythm-average\">\u5e73\u5747<span class=\"frequency\"></span>\uff0c\u6bcf\u6b21<span class=\"rhythm-figure\"><b class=\"value energy\"></b><span>\u5ea6</span></span></p>\n        <div class=\"rhythm-places\">\n          <h2>\u4f60\u6700\u5e38\u53bb\u7684\u7535\u7ad9</h2>\n          <ol></ol>\n        </div>\n      </div>\n    </section>\n  </template>\n  <template id=\"highlight\">\n    <section class=\"page highlight\" aria-label=\"\u7279\u6765\u7535\u9ad8\u5149\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <div class=\"bay-grain\"></div>\n        <div class=\"bay-stage\">\n          <img class=\"world\" width=\"1080\" height=\"1080\" data-src=\"harbor\" alt=\"\">\n          <div class=\"bay-boat\"><img data-src=\"harbor-sail\" alt=\"\"></div>\n        </div>\n        <canvas class=\"bay-show\"></canvas>\n      </div>\n      <div class=\"highlight-copy\">\n        <p class=\"highlight-date\"><time></time></p>\n        <h1>\u7279\u6765\u7535\u5355\u65e5\u5145\u7535\u91cf</h1>\n        <div class=\"highlight-record\"><span>\u7a81\u7834</span><span class=\"value\"></span><span class=\"record-yi\"><span>\u4ebf</span></span><span class=\"record-unit\">\u5ea6</span></div>\n        <p class=\"highlight-personal\">\u8fd9\u4efd\u7eaa\u5f55\u91cc\uff0c\u4e5f\u6709\u4f60\u8d21\u732e\u7684<span class=\"highlight-kwh\"><b class=\"value\"></b><span>\u5ea6\u7535</span></span></p>\n        <p class=\"highlight-thanks\">\u611f\u8c22\u4f60\uff0c\u966a\u6211\u4eec\u4e00\u8d77\u8d70\u5230\u8fd9\u91cc</p>\n      </div>\n    </section>\n  </template>\n  <template id=\"carbon\">\n    <section class=\"page carbon\">\n      <div class=\"art\">\n        <div class=\"stage\">\n          <img class=\"world\" alt=\"\" draggable=\"false\">\n          <img class=\"tufts\" alt=\"\" draggable=\"false\" hidden>\n          <canvas class=\"grass-layer\" aria-hidden=\"true\"></canvas>\n          <canvas class=\"air-layer\" aria-hidden=\"true\"></canvas>\n        </div>\n      </div>\n      <header>\n        <p class=\"intro\">\u8fd9\u4e00\u5e74\uff0c\u4f60\u7684\u5145\u7535\u51cf\u6392\u91cf\u76f8\u5f53\u4e8e</p>\n        <h1 class=\"number\"><span class=\"value\"></span><span class=\"unit\">\u68f5\u6811</span></h1>\n        <p class=\"caption\">\u4e00\u5e74\u7684\u4e8c\u6c27\u5316\u78b3\u5438\u6536\u91cf</p>\n      </header>\n      <h2 class=\"scene\"><span></span></h2>\n      <div class=\"facts\">\n        <p class=\"metric\">\u9884\u8ba1\u51cf\u5c11\u4e8c\u6c27\u5316\u78b3\u6392\u653e <b></b><small>kg</small></p>\n      </div>\n    </section>\n  </template>\n  <template id=\"member-earned\">\n    <section class=\"page member member-earned\" aria-label=\"\u5e74\u5ea6\u4f1a\u5458\u8282\u7701\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <img class=\"member-sky\" data-src=\"saving-sky\" alt=\"\">\n        <div class=\"member-stars\"></div>\n        <div class=\"member-stage\">\n          <div class=\"bank-bed\">\n            <img class=\"bank-cloud\" data-src=\"saving-cloud\" alt=\"\">\n            <div class=\"bank-shadow\"></div>\n          </div>\n          <div class=\"bank-hop\">\n            <div class=\"bank-flex\">\n              <div class=\"bank-body\">\n                <img class=\"bank-pig\" data-src=\"saving-pig\" alt=\"\">\n                <div class=\"bank-face\"><img class=\"bank-eyes\" data-src=\"saving-blink\" alt=\"\"></div>\n                <i class=\"bank-wink cut-light\"></i>\n              </div>\n              <div class=\"bank-opening\">\n                <div class=\"bank-coin\">\n                  <div class=\"bank-reel\"><img class=\"bank-spin\" data-src=\"saving-coin\" alt=\"\"></div>\n                </div>\n              </div>\n              <div class=\"bank-flash\"></div>\n              <i class=\"bank-spark cut-light\"></i><i class=\"bank-spark cut-light\"></i>\n            </div>\n          </div>\n          <i class=\"bank-twinkle left cut-light\"></i>\n          <i class=\"bank-twinkle right cut-light\"></i>\n        </div>\n        <img class=\"bank-foreground\" data-src=\"saving-foreground\" alt=\"\">\n      </div>\n      <div class=\"member-copy\">\n        <h1>2026\u5e74\uff0c\u4f1a\u5458\u6743\u76ca\u4e3a\u4f60\u7701\u4e0b</h1>\n        <div class=\"member-saving\"><span class=\"value\"></span><span>\u5143</span></div>\n        <p class=\"earned-rank\">\u8d85\u8fc7\u5168\u56fd <b></b> \u7684\u4eba</p>\n        <p class=\"earned-usage\">\n          <span class=\"earned-stations\">\u4f60\u5728<b class=\"value\"></b><span>\u5ea7\u4f1a\u5458\u7535\u7ad9</span></span>\n          <span class=\"earned-count\">\u4eab\u53d7\u4e86<b class=\"value\"></b><span>\u6b21\u5145\u7535\u4f18\u60e0</span></span>\n        </p>\n        <div class=\"earned-favorite\">\n          <h2>\u4f60\u6700\u5e38\u53bb\u7684\u4f1a\u5458\u7535\u7ad9</h2>\n          <p class=\"earned-name\"></p>\n        </div>\n      </div>\n    </section>\n  </template>\n  <template id=\"personality\">\n    <section class=\"page personality\" aria-label=\"\u5145\u7535\u4eba\u683c\">\n      <div class=\"p9-scroll\" tabindex=\"0\" aria-label=\"\u5145\u7535\u4eba\u683c\u5361\u7247\">\n        <div class=\"p9-sheet\">\n          <img class=\"p9-roads\" alt=\"\">\n          <div class=\"p9-layout\">\n            <article class=\"p9-card\">\n              <img class=\"p9-top\" alt=\"\">\n              <div class=\"p9-body\">\n                <img class=\"p9-kicker\" alt=\"\u4f60\u7684 2026 \u5e74\u5ea6\u5145\u7535\u4eba\u683c\">\n                <h1 class=\"p9-title\"><img alt=\"\"></h1>\n                <img class=\"p9-hero\" alt=\"\">\n                <div class=\"p9-copy\"><span></span><span></span></div>\n              </div>\n              <img class=\"p9-cut\" alt=\"\">\n              <div class=\"p9-tail\">\n                <div class=\"p9-stats\">\n                  <div class=\"p9-spend\">\n                    <span>\u5168\u5e74\u82b1\u8d39</span>\n                    <div class=\"p9-amount\" data-center-count><b class=\"value\"></b><span>\u5143</span></div>\n                  </div>\n                  <div class=\"p9-divider\"></div>\n                  <div class=\"p9-rows\" data-right-count>\n                    <div><span>\u5145\u7535\u5ea6\u6570</span><b class=\"value\"></b><small>\u5ea6</small></div>\n                    <div><span>\u5145\u7535\u6b21\u6570</span><b class=\"value\"></b><small>\u6b21</small></div>\n                    <div><span>\u7d2f\u8ba1\u7701\u94b1</span><b class=\"value\"></b><small>\u5143</small></div>\n                  </div>\n                </div>\n                <div class=\"p9-awards\">\n                  <img class=\"p9-heading\" alt=\"\u5e74\u5ea6\u52cb\u7ae0\">\n                  <div class=\"p9-badges\"></div>\n                </div>\n              </div>\n              <img class=\"p9-brand\" alt=\"\u7279\u6765\u7535\u5e74\u5ea6\u5145\u7535\u62a5\u544a\">\n            </article>\n          </div>\n        </div>\n      </div>\n      <div class=\"p9-actions\">\n        <button type=\"button\" class=\"p9-replay\"><img alt=\"\">\u91cd\u64ad</button>\n        <!-- \u5206\u4eab\u7531 App \u63a5\u5165\uff0cH5 \u53ea\u4fdd\u7559\u6309\u94ae\u548c\u6837\u5f0f\u3002 -->\n        <button type=\"button\" class=\"p9-share\">\u5206\u4eab<img alt=\"\"></button>\n      </div>\n      <dialog class=\"p9-dialog p9-detail\" aria-labelledby=\"p9-badge-name\" aria-describedby=\"p9-rule\">\n        <div class=\"p9-shade\"></div>\n        <img class=\"p9-beams\" alt=\"\">\n        <button class=\"p9-close\" aria-label=\"\u5173\u95ed\u52cb\u7ae0\u8be6\u60c5\"><img alt=\"\"></button>\n        <div class=\"p9-deck\" role=\"group\" aria-label=\"\u5df2\u70b9\u4eae\u7684\u52cb\u7ae0\">\n          <button class=\"p9-prev\" aria-label=\"\u4e0a\u4e00\u679a\"></button>\n          <button class=\"p9-next\" aria-label=\"\u4e0b\u4e00\u679a\"></button>\n        </div>\n        <div class=\"p9-details\" aria-live=\"polite\" aria-atomic=\"true\">\n          <h2 id=\"p9-badge-name\" tabindex=\"-1\" autofocus></h2>\n          <div class=\"p9-rule-label\">\u70b9\u4eae\u6761\u4ef6</div>\n          <div id=\"p9-rule\"></div>\n        </div>\n        <div class=\"p9-dots\" role=\"group\" aria-label=\"\u5207\u6362\u52cb\u7ae0\"></div>\n        <button class=\"p9-back\">\u8fd4\u56de\u8d26\u5355</button>\n      </dialog>\n    </section>\n  </template>\n  <template id=\"member\">\n    <section class=\"page member\" aria-label=\"\u9ed1\u94bb\u4f1a\u5458\u5f00\u901a\">\n      <div class=\"art\" aria-hidden=\"true\">\n        <img class=\"member-sky\" data-src=\"member-sky\" alt=\"\">\n        <div class=\"member-stars\"></div>\n        <div class=\"member-stage\">\n          <div class=\"member-hover\">\n            <div class=\"member-wallet\">\n              <img class=\"member-lining\" data-src=\"member-lining\" alt=\"\">\n              <div class=\"member-draw\">\n                <div class=\"member-card\">\n                  <img data-src=\"member-face\" alt=\"\">\n                  <span class=\"member-gloss\"></span>\n                  <i class=\"cut-light cut-a\"></i><i class=\"cut-light cut-b\"></i>\n                  <i class=\"cut-light cut-c\"></i>\n                </div>\n              </div>\n              <img class=\"member-pocket\" data-src=\"member-pocket\" alt=\"\">\n            </div>\n          </div>\n          <div class=\"member-flare left\"><img data-src=\"member-star\" alt=\"\"></div>\n          <div class=\"member-flare right\"><img data-src=\"member-star\" alt=\"\"></div>\n        </div>\n      </div>\n      <div class=\"member-copy\">\n        <p class=\"member-year\">2026\u5e74</p>\n        <h1>\u7279\u6765\u7535\u9ed1\u94bb\u4f1a\u5458\u7115\u65b0\u4e0a\u7ebf</h1>\n        <p class=\"member-habit\">\u6309\u4f60\u7684\u5145\u7535\u4e60\u60ef\uff0c\u9884\u8ba1\u6bcf\u6708\u53ef\u7701</p>\n        <div class=\"member-saving\"><span class=\"value\"></span><span>\u5143</span></div>\n        <p class=\"member-benefit\">\u5468\u4e09\u4f1a\u5458\u65e5\uff0c\u5145\u7535<span>6\u6298\u8d77</span></p>\n        <p class=\"member-extra\">\u66f4\u6709\u4e13\u5c5e\u52a0\u91cf\u5305\u4f4e\u4ef7\u62a2\u8d2d</p>\n      </div>\n      <a class=\"member-join\" aria-disabled=\"true\"><span>\u00a5<b></b></span>\u5f00\u901a\u9ed1\u94bb\u4f1a\u5458</a>\n    </section>\n  </template>\n  ");
// shared/runtime
const { sin, cos, PI, abs, pow } = Math, tau = 2 * PI;
const rand = (a,b) => a + Math.random() * (b - a);
const lerp = (a,b,k) => a + (b-a)*k;
const pieces = Array.from({length:17}, () => ({
  x:rand(0,390), z:rand(.25,1), ph:rand(0,tau), s:Math.random()
}));

let raf = 0, clock = 0, last = 0;

// 设计画板为 375 × 812。沿用原动画的 390 × 844 内部坐标，保持落点与插画同步。
// 草和前景分别只绘制各自所在的范围，仍然使用同一套插画坐标。
function fitCanvas(canvas,top,bottom,ratio) {
  const height = bottom-top;
  canvas.style.top = (100*top/844)+'%';
  canvas.style.height = (100*height/844)+'%';
  const w = Math.round(W*ratio), h = Math.round(W*ratio*height/390);
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
}
function context2D(canvas,top,bottom) {
  const ctx = canvas.getContext('2d');
  const sy = canvas.height/(bottom-top);
  ctx.setTransform(canvas.width/390,0,0,sy,0,-top*sy);
  ctx.imageSmoothingQuality = 'medium';
  return ctx;
}
function sizeReport() {
  // 只使用局部合成动画的页面不创建草地画布。
  if (state.kind==='personality') return sizePersonality(state);
  if (state.kind==='member') return sizeMember(state);
  if (state.kind==='highlight') return sizeHighlight(state);
  if (state.kind==='rhythm') return sizeRhythm(state);
  if (state.kind==='monthly') return sizeMonthly(state);
  if (state.kind==='station') return sizeStation(state);
  const ratio = Math.min(devicePixelRatio || 1,2.4);
  if (state.kind==='journey') {
    const crop=clamp((1.955*W-H)*.29,0,.09*W);
    state.page.style.setProperty('--crop',-crop+'px');
    state.page.style.setProperty('--sky-y',clamp((1.99*W-H)*.17,0,.032*W)+'px');
  } else if (state.kind==='total') {
    sizeTotal(state);
  } else if (state.kind==='carbon') {
    fitCanvas(state.c,270,700,ratio);
    state.g = context2D(state.c,270,700);
  }
  resizeMeadow(state,Math.min(2,ratio));
  paint(state,clock);
}
function paint(s,t) {
  if (s.kind==='highlight') drawHighlight(s,t);
  else if (s.kind==='journey') drawJourney(s,t);
  else if (s.kind==='total') {
    if (!reduce && s.world.naturalWidth && s.tufts.naturalWidth) drawMeadow(s,t);
  } else draw(s,t);
}
function needsFrame() {
  if (!state || document.hidden) return false;
  if (state.kind==='highlight') return !reduce && !!(state.fireworks||baySurface);
  return !['cover','station','monthly','rhythm','member','personality'].includes(state.kind);
}
function loop(now) {
  if (!needsFrame()) { raf = 0; return; }
  if (!last) last = now;
  const dt = Math.min(.04,(now-last)*.001);
  last = now;
  clock += dt;
  paint(state,clock);
  raf = reduce ? 0 : requestAnimationFrame(loop);
}
function startLoop() {
  if (!raf && needsFrame()) {
    last = 0;
    raf = requestAnimationFrame(loop);
  }
}
// 加载页缓存的是离屏图片。每次翻页只等新页面实际使用的节点，不再请求资源包。
// 旧 WebView 没有 decode 或不支持部分格式时，退回到图片本身的加载事件。
function preparePageImages(scope) {
  const images=Array.from(scope.querySelectorAll('img[src]')).filter(img=>!img.closest('dialog'));
  return Promise.all(images.map(async img=>{
    img.decoding='sync';
    if(img.decode && !img.getAttribute('src').startsWith('data:image/svg')){
      try { await img.decode(); return; } catch { /* 按节点状态继续 */ }
    }
    if(img.complete)return;
    await new Promise(resolve=>{
      img.addEventListener('load',resolve,{once:true});
      img.addEventListener('error',resolve,{once:true});
    });
  }));
}
function retirePage(page) {
  if(!page)return;
  page.remove();
  // 水面画布跨场景复用，解除它对退场整页的引用。
  page.querySelector('.bay-water')?.remove();
  // 避免 WebKit 在连续切换主题时等待垃圾回收才释放旧画布的像素缓冲。
  for(const canvas of page.querySelectorAll('canvas.monthly-felt, canvas.bay-show'))canvas.width=0;
}
// 天空装饰单独淡入。自带明暗循环的落叶、雪点和炊烟只淡入父层，保留循环相位。
function revealSky(page) {
  const layers=page.querySelectorAll('.sky > .prop, .bill-sky > .mist, .monthly-sky > *, .rhythm-sky > :not(.rhythm-star), .air-layer');
  function fadeIn(layer,delay) {
    layer.animate([{opacity:0},{opacity:1}],{
      id:'sky-reveal',delay,duration:1200,easing:'cubic-bezier(.42,0,.36,1)',fill:'backwards'
    });
  }
  // 错开少许，避免多朵云和树叶在同一时刻变亮。
  layers.forEach((layer,i)=>fadeIn(layer,140+Math.min(i,5)*55));
  page.querySelectorAll('.sky-particles').forEach(layer=>fadeIn(layer,300));
}
// 底图与贴在上面的动效共用透明度，避免翻页前几帧整幅插画就已经完全显现。
function revealForeground(layer,duration=720,delay=40) {
  layer.animate([{opacity:0},{opacity:1}],{
    id:'foreground-reveal',duration,delay,easing:'cubic-bezier(.36,.04,.32,1)',fill:'backwards'
  });
}
function riseForeground(layer,percent,duration) {
  revealForeground(layer);
  layer.animate([{transform:'translate3d(0,'+percent+'%,0)'},{transform:'translate3d(0,0,0)'}],
    {duration,delay:40,easing:'cubic-bezier(.28,.4,.24,1)',fill:'backwards'});
}
function enterPage(page,old,direction) {
  if (reduce) { retirePage(old); return; }
  const ease = 'cubic-bezier(.2,.8,.2,1)';
  const from = direction ? 'translateY(' + direction*6 + '%)' : 'scale(1.025)';
  // 翻页时只淡入新页。旧页保留到底，避免两页同时变透明时透出浅色底。
  const turning = old && (direction !== 0 ||
    (page.classList.contains('monthly') && old.classList.contains('monthly')) ||
    (page.classList.contains('rhythm') && old.classList.contains('rhythm')) ||
    (page.classList.contains('highlight') && old.classList.contains('highlight')) ||
    (page.classList.contains('member') && old.classList.contains('member')) ||
    (page.classList.contains('personality') && old.classList.contains('personality')));
  const fade = page.animate([{opacity:0},{opacity:1}],{duration:510,easing:ease});
  revealSky(page);
  // 逐行上移时同步淡入、对焦。只在入场期间启用滤镜，结束后还原正常文字渲染。
  const revealEase = 'cubic-bezier(.22,1,.36,1)';
  // 元素、延迟(ms)、上移距离(rem)、总时长(ms)
  const journey=page.classList.contains('journey');
  const total=page.classList.contains('total');
  const station=page.classList.contains('station');
  const monthly=page.classList.contains('monthly');
  const rhythm=page.classList.contains('rhythm');
  const highlight=page.classList.contains('highlight');
  const lines = state.reveal || (rhythm ? rhythmReveal : monthly ? monthlyReveal : station ? stationReveal : total ? totalReveal : journey ? [
    ['h1',35,64,760],['.intro',115,56,730],['.since',190,64,760],
    ['.number',275,80,800],['.wish',365,68,775]
  ] : [
    ['.scene',    35, 64, 760],
    ['.intro',   115, 56, 730],
    ['.number',  190, 80, 800],
    ['.caption', 275, 72, 770],
    ['.facts',   355, 64, 760]
  ]);
  for (const [selector, delay, rise, duration] of lines) {
    const line = page.querySelector(selector);
    if (!line) continue;
    line.animate([
      { transform:`translateY(${rise}rem)`, filter:'blur(5px)' },
      { transform:'translateY(0)', filter:'blur(0px)' }
    ], {duration, delay, easing:revealEase, fill:'backwards'});
    // 淡入与上移同步起步，单独放缓起始阶段，避免文字一出现就很实。
    line.animate([{opacity:0}, {opacity:1}], {
      duration:duration*.72, delay, easing:'cubic-bezier(.29,.08,.36,1)', fill:'backwards'
    });
  }
  if (state.kind==='cover') enterCover(state);
  else if (state.kind==='personality') enterPersonality(state);
  else if (state.kind==='member') enterMember(state);
  else if (highlight) enterHighlight(state);
  else if (rhythm) enterRhythm(state);
  else if (monthly) enterMonthly(state);
  else if (total) feedReceipt(page);
  else if (journey||station) {
    riseForeground(page.querySelector('.stage'),2.8,1070);
  } else {
    const art=page.querySelector('.art');
    revealForeground(art);
    art.animate([{transform:from},{transform:'none'}],{duration:900,easing:ease});
  }
  if (old) {
    old.inert = true;
    if (old.classList.contains('cover')) exitCover(old);
    else if (turning) {
      // 旧文案先淡出，避免与新页的文字重叠。
      for (const block of old.querySelectorAll(':scope > :not(.art), .ticket > *')) {
        block.animate([{opacity:0}],{duration:155,easing:'ease-out',fill:'forwards'});
      }
    } else old.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'});
    fade.onfinish=()=>retirePage(old);
  }
}
document.addEventListener('visibilitychange',startLoop);

// shared/digits
// 全部账单数值共用此入口。小数精度由业务指定，整数部分一律不分组。
function formatBillNumber(input, precision) {
  const raw=String(input).replace(/[,，\u202f\u00a0]/g,'');
  return precision===undefined ? raw : Number(raw).toFixed(precision);
}
// 所有金额（元）和电量（度）统一按十进制四舍五入，最多两位，不补零。
// 保留原始数据用于统计，格式化仅发生在展示前，不在动画逐帧调用 Intl。
const billAmountFormat=new Intl.NumberFormat('en-US',{
  useGrouping:false, minimumFractionDigits:0, maximumFractionDigits:2
});
function formatBillAmount(input) {
  const value=billAmountFormat.format(formatBillNumber(input));
  return value==='-0'?'0':value;
}
// 从左侧第一格填入。只有当数值位数变化时才增减格子，单位跟随当前宽度。
function setDigits(tag, input, precision) {
  const value=formatBillNumber(input, precision);
  if (value===tag.displayedNumber) return;
  tag.displayedNumber=value;
  while (tag.childElementCount>value.length) tag.lastElementChild.remove();
  for(let i=0;i<value.length;i++) {
    let cell=tag.children[i];
    if (!cell) { cell=document.createElement('span'); tag.append(cell); }
    const ch=value[i];
    const cls=ch>='0'&&ch<='9'?'digit':'mark';
    if(cell.className!==cls) cell.className=cls;
    if(cell.textContent!==ch) cell.textContent=ch;
  }
}

// 所有页面复用同一计时规则。文字淡入后起数，按真实时间运行，避免低帧率拉长时长。
const COUNT_DELAY_MS = 300;
const COUNT_DURATION_MS = 1000;
function billCounter(element, target, precision=0) {
  return counterFromValue(element,formatBillNumber(target,precision));
}
function billAmountCounter(element, target) {
  return counterFromValue(element,formatBillAmount(target));
}
// 排版、读屏和动画共用终值。按终值锁定小数位数，避免滚动结束时小数点和单位跳动。
function counterFromValue(element, value) {
  const precision=value.split('.')[1]?.length || 0;
  const scale=10**precision;
  const units=Number(value.replace('.',''));
  const em=[...value].reduce((w,ch)=>w+(ch==='.' ? .255 : .605),0);
  return {element,value,em,units,scale,precision};
}
// 每一列只绘制一次 0～9。动画由浏览器的 transform 时间轴播放，
// 不依赖草地/溪流的 requestAnimationFrame，也不需要每帧改文字或重排。
const COUNT_STEPS = 60;
function counterFrames({units,scale,precision}) {
  const frames=[];
  for(let k=0;k<=COUNT_STEPS;k++){
    const t=k/COUNT_STEPS;
    const n=k===COUNT_STEPS ? units : Math.trunc(units*(1-(1-t)**2));
    frames.push(formatBillNumber(n/scale,precision));
  }
  return frames;
}

function counterTrack(node,positions,animations,delay=COUNT_DELAY_MS) {
  const keys=[{offset:0,transform:positions[0]}];
  for(let i=1;i<positions.length;i++){
    if(positions[i]===positions[i-1]) continue;
    // 相邻两值间直接换字，不滚过中间的数字。使用线性 transform，
    // 避免部分 WebKit 版本把 steps() 留在主线程。
    const offset=i/COUNT_STEPS;
    keys.push({offset:offset-.000001,transform:positions[i-1]},
              {offset,transform:positions[i]});
  }
  if(keys.length===1) return;
  if(keys[keys.length-1].offset<1) keys.push({offset:1,transform:positions[COUNT_STEPS]});
  animations.push(node.animate(keys,{
    delay,duration:COUNT_DURATION_MS,easing:'linear',fill:'backwards'
  }));
}

function startCounters(s) {
  if(!s.counters?.length)return;
  const fields=s.counters;
  // 真实文字只写一次；读屏、静态预览和动画结束时都直接使用准确数值。
  for(const {element,value} of fields) {
    setDigits(element,value);
  }
  if(reduce||!Element.prototype.animate) { s.counters=null; return; }

  // 左对齐的天数、树木和 kg 与居中的电量，在位数增加时才推开单位。
  // 右对齐的明细保持单位和小数点位置不动。
  const plans=fields.map(field=>{
    const el=field.element, unitEl=el.nextElementSibling;
    const align=!unitEl || el.closest('[data-right-count]') ? 0 : el.parentElement.matches('.energy-line,[data-center-count]') ? .5 : 1;
    const box=el.firstElementChild.getBoundingClientRect();
    // 计数带在卡片的本地坐标内移动，去掉 getBoundingClientRect 含有的整卡缩放。
    const factor=s.counterScale||1;
    return {field,unitEl,shift:align*box.width/factor,pitch:Math.ceil(box.height/factor)+2};
  });
  const animations=[], strips=[], centerOffsets=new Map();
  const track=(el,frames)=>counterTrack(el,frames,animations,s.counterDelayMs);
  for(const {field,unitEl,shift,pitch} of plans) {
    const el=field.element,frames=counterFrames(field),len=el.childElementCount;
    if(shift && frames[0].length<len) {
      const move=frames.map(v=>'translate3d('+((v.length-len)*shift)+'px,0,0)');
      track(el,move);
      track(unitEl,move);
      // 一句话里有多个计数时，将实际减少的总宽度平分到左右两侧。
      const group=el.closest('[data-center-line]');
      if(group) {
        if(!centerOffsets.has(group))centerOffsets.set(group,frames.map(()=>0));
        const offsets=centerOffsets.get(group);
        frames.forEach((value,i)=>{ offsets[i]+=(len-value.length)*shift/2; });
      }
    }
    for(let col=0;col<len;col++) {
      const cell=el.children[col];
      if(!cell.classList.contains('digit'))continue;
      const values=frames.map(v=>v[col+v.length-len]??'');
      if(values.every(x=>x===values[0]))continue;
      // 第 0 行就是静态终值。其他字形按整像素单独定位，不累加多行排版的取整误差。
      const strip=document.createElement('span');
      strip.className='digit-strip';
      strip.append(cell.firstChild);
      const offsets=new Map([[strip.textContent,0],['',pitch]]);
      for(const digit of new Set(values)) {
        if(offsets.has(digit))continue;
        const row=document.createElement('span');
        row.setAttribute('aria-hidden','true');
        row.dataset.digit=digit;
        const y=(offsets.size-1)*pitch;
        row.style.top=y+'px';
        strip.append(row);
        offsets.set(digit,-y);
      }
      cell.append(strip);
      strips.push(strip);
      track(strip,values.map(v=>'translate3d(0,'+offsets.get(v)+'px,0)'));
    }
  }
  for(const [group,offsets] of centerOffsets) {
    track(group,offsets.map(x=>'translate3d('+x+'px,0,0)'));
  }
  if(!animations.length) { s.counters=null; return; }
  // 末帧位移为 0，结束后样式自动复原。即使回调延迟，也只清理屏外字形，保留可见文字。
  // 在计数尚未结束时调试数字长度，先结束这组位移，保留场景本身的动画。
  s.stopCounters=()=>{
    animations[0].onfinish=null;
    for(const a of animations)a.cancel();
    cleanup();
  };
  const cleanup=()=>{
    s.stopCounters=null;
    for(const strip of strips) {
      while(strip.lastElementChild)strip.lastElementChild.remove();
    }
    s.counters=null;
  };
  animations[0].onfinish=cleanup;
}

// carbon/scenes
// 每档上限不含临界值。调试选项展示分档条件，账单正文展示标题。
const carbonBands = [
  {below:10,       label:'不足10棵树', title:'一抹新绿', image:'sprout', sampleKWh:200},
  {below:50,       label:'10～50棵',   title:'小小树林', image:'grove',  sampleKWh:600},
  {below:Infinity, label:'50棵树以上', title:'茂密森林', image:'forest', sampleKWh:3600}
];
function carbonLevel(trees) {
  return carbonBands.findIndex(band => trees < band.below);
}
function carbonScene(kWh) {
  const trees = kWh * .043;
  const level = carbonLevel(trees);
  const {title,image} = carbonBands[level];
  return {level,kWh,trees,kg:Math.round(kWh * .785),title,image};
}

// carbon/meadow
const easeWind=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
// 同一张插画只取样一次，重返场景时复用排序好的草丛。
const hillsides = new Map();
function plant(s){
 if(hillsides.has(s.image))return hillsides.get(s.image);
 if(s.kind!=='carbon'){
  const grass=s.kind==='total'?plantTotal(s):plantJourney(s);
  hillsides.set(s.image,grass);
  return grass;
 }
 // Root positions follow each hillside. Keep the flowers, trunk bases and horizon free.
 const line=[
 [732,724,724,719,730,717,726,727,725,725,725,727,733],
 [752,753,750,732,727,736,731,732,730,742,742,748,748],
 [719,715,719,720,712,706,707,707,700,705,714,716,721]
 ][s.level];
 let seed=11088+s.level;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const img=s.stage.querySelector('.world'),tmp=document.createElement('canvas');
 tmp.width=130;tmp.height=282;
 const ctx=tmp.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(img,0,0,130,282);
 const rgb=ctx.getImageData(0,0,130,282).data;
 const grass=[];
 for(let i=0;i<1040;i++){
  const x=rnd()*410-10,k=clamp(x/32.5,0,11.999),h=lerp(line[k|0],line[(k|0)+1],k%1);
  const depth=rnd(),y=lerp(h,862,depth);
  const size=(12+depth*34)*(rnd()*.67+.68),v=clamp((x/3)|0,0,129)+130*clamp((y/3-size*.086)|0,0,281);
  const lum=rgb[4*v]*.46+rgb[4*v+1]*.54+rnd()*16-8;
  let tone=lum<129?0:lum<159?5:lum<182?1:lum<203?2:lum<223?3:4;
  let focal=clamp((y-[731,754,745][s.level]+rnd()*21-10)/60,0,1);
  let blur=focal<.25?0:focal<.8?1:2;
  grass.push({x,y,size,depth,windOffset:-x*.0049-depth*.36+.12*sin(x*.047+y*.021),wave:x*.09+y*.14,tx:96*(rnd()*8|0),ty:96*(tone+blur*6),lean:.06+rnd()*.43,flex:.78+rnd()*.5,phase:rnd()*tau,alpha:(.57+.35*rnd())*(1-.19*focal)});
 }
 grass.sort((a,b)=>a.y-b.y);
 hillsides.set(s.image,grass);
 return grass;
}
function meadow2D(g,s,t){
 const tex=s.tufts;
 g.clearRect(0,0,390,844);
 g.save();
 const m=g.getTransform();
 for(const r of s.grass){
  const {x,y,depth,size}=r;
  const time=t+r.windOffset;
  const front=pow(.5+.5*cos(1.51*time-.67+.35*sin(.83*time)),3);
  const flow=.1*sin(2.54*time)+.12*sin(3.47*time+depth*1.8)+.56*front+.08*sin(r.wave-5.2*t)+.052*sin(6.9*t+r.phase);
  const bend=clamp(r.lean+flow*r.flex,-.59,1.27),h=size*(1-.21*bend*bend);
  // Local tangent, length and lighting change, but the base of each tuft remains planted.
  g.setTransform(m.a,0,-bend*m.a,m.d,m.e+x*m.a,m.f+y*m.d);
  g.globalAlpha=r.alpha*(.8+.2*front);
  g.drawImage(tex,r.tx,r.ty,96,96,-.5*size,-h*.867,size,h);
 }
 g.restore();
}

// carbon/meadow-gl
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

// carbon/butterfly
// A pitched thorax and four separate wing surfaces, projected onto a tilted camera.
function flutter(g,s,t){
 const p=t-s.start, a=(p+.43)%15.8;
 const [px,py]=[[304,449],[155,453],[124,424]][s.level];
 const path=[
 [0,-38,485,1.3,.66],[1.13,58,408,.89,.82],[1.84,107,391,1.68,.91],
 [2.68,186,427,1.15,1.02],[3.6,283,382,.96,.89],[4.4,316,374,-.41,.8],
 [5.53,px+18,py-39,-1.37,.91],[6.25,px-5,py-22,-.51,.94],
 [6.98,px,py,1.08,.87],[9.54,px,py,1.08,.87],
 [10.06,px+22,py-31,.74,.91],[10.93,251,374,-1.26,1.02],
 [11.86,154,420,-1.77,1.06],[12.55,94,408,-.63,.94],[13.2,127,373,1.11,.81],
 [14.34,288,406,1.71,.72],[15.8,435,356,1.02,.58]];
 let j=0;while(j<path.length-2&&a>path[j+1][0])j++;
 let b=path[j],c=path[j+1],q=(a-b[0])/(c[0]-b[0]);
 function coord(i){
  const before=path[Math.max(0,j-1)],after=path[Math.min(j+2,path.length-1)];
  const v0=j===8||j===9?0:(c[i]-before[i])/(c[0]-before[0])*(c[0]-b[0]);
  const v1=j===7||j===8?0:(after[i]-b[i])/(after[0]-b[0])*(c[0]-b[0]);
  return lerp(b[i],c[i],easeWind(q))+q*(1-q)*((1-q)*v0-q*v1);
 }
 const still=reduce?1:easeWind((a-6.58)/.46)*(1-easeWind((a-9.32)/.3));
 const x=reduce?px:coord(1)+(1-still)*2.6*sin(5.2*p);
 const y=reduce?py:coord(2)+(1-still)*(2.96*sin(6.6*p)+1.12*sin(12.2*p));
 const yaw=reduce?1.08:coord(3)+.126*sin(4*p)*(1-still);
 const zoom=reduce?.87:coord(4);
 const rest=1.14+.19*cos(4.8*p);
 const glide=easeWind((sin(2.85*p-.7)-.55)/.41)*.94;
 const cycle=34.4*p+1.14*sin(3.32*p)+.45*cos(6.37*p);
 const pitch=.29+.13*sin(4.8*p)*(1-still);
 const bank=.16*sin(3.14*p)*(1-still)+.05;
 const sy=sin(yaw),cy=cos(yaw),cp=cos(pitch),sp=sin(pitch),tilt=.54,z=.842;
 const F=[sy*cp,-cy*cp*tilt-sp*z],S=[cy,sy*tilt],U=[-sp*sy,sp*cy*tilt-cp*z];
 g.save();g.translate(x,y);g.scale(zoom,zoom);
 if(still>0){
  g.save();g.translate(2,3.6);g.scale(1,.33);
  let shade=g.createRadialGradient(0,0,0,0,0,11);shade.addColorStop(0,'rgba(63,38,3,'+.31*still+')');shade.addColorStop(1,'rgba(63,38,3,0)');
  g.fillStyle=shade;g.fillRect(-11,-11,22,22);g.restore()
 }
 function wing(side,hind){
  const phase=cycle-(hind?.46:0);
  let flap=lerp(.43+.89*sin(phase)+.068*sin(2*phase),.22+.046*sin(phase),glide);
  const theta=lerp(flap,rest,still)+side*bank-(hind?.09:0);
  const xw=side*S[0]*cos(theta)+U[0]*sin(theta), yw=side*S[1]*cos(theta)+U[1]*sin(theta);
  const back=side*sy<0,bright=(cos(theta)*.54-side*sin(theta)*sy*.84);
  g.save();g.transform(xw,yw,F[0],F[1],side*S[0]*.54,side*S[1]*.54);
  g.beginPath();
  if(hind){g.moveTo(0,.6);g.bezierCurveTo(8.8,4.1,14,1,11.1,-5.5);g.bezierCurveTo(8,-11.5,2.2,-9,0,-2.3)}
  else{g.moveTo(.02,-1.5);g.bezierCurveTo(8,-4,16,-1.2,14.8,9.1);g.bezierCurveTo(13.8,15.9,4.4,9.1,.02,1.28)}
  g.closePath();
  let color=g.createLinearGradient(0,0,14,4);
  color.addColorStop(0,hind?'#af4a0d':'#aa350a');color.addColorStop(.48,hind?'#ffa81b':'#fa7313');color.addColorStop(.86,hind?'#ffdf61':'#ffb225');color.addColorStop(1,'#fff297');
  g.fillStyle=color;g.fill();g.lineWidth=.49;g.strokeStyle='rgba(176,87,10,.58)';g.stroke();
  g.clip();g.fillStyle=bright>0?'rgba(255,254,187,'+(.19*bright)+')':'rgba(133,50,9,'+(-.45*bright)+')';g.fillRect(-1,-12,19,27);
  if(back){g.fillStyle='rgba(156,75,18,.2)';g.fillRect(-1,-12,19,27)}
  for(let i=0;i<31;i++){
   let k=i*.43;g.beginPath();g.moveTo(.5,i%3-1);g.quadraticCurveTo(6,3*sin(k),14.9,(hind?-4:5)+8*sin(k));
   g.lineWidth=.225;g.strokeStyle=i%4?'#fff6b32e':'#8139082a';g.stroke()
  }
  g.fillStyle='#fff1a9';g.beginPath();g.ellipse(hind?8.75:11.4,hind?-4.4:7.44,hind?1.22:1.86,hind?.91:1.46,.45,0,tau);g.fill();
  g.restore()
 }
 const far=sy>0?-1:1;
 wing(far,true);wing(far,false);
 g.save();g.rotate(Math.atan2(F[1],F[0]));
 g.scale(Math.hypot(...F),1);
 for(let i of [-1,1]){
   g.strokeStyle='#633215';g.lineWidth=.52;g.beginPath();g.moveTo(3.6,0);g.quadraticCurveTo(8,-1+i*2,8.8,-2.9+i*3);g.stroke();
   g.beginPath();g.arc(8.8,-2.9+i*3,.49,0,tau);g.fillStyle='#633215';g.fill()
 }
 g.fillStyle='#77330f';g.beginPath();g.ellipse(-2,0,5.8,1.09,.03,0,tau);g.fill();
 g.fillStyle='#562609';g.beginPath();g.ellipse(1.1,-.2,3.3,1.64,0,0,tau);g.fill();
 g.beginPath();g.arc(4.68,-.62,1.44,0,tau);g.fill();
 g.fillStyle='#fff2ad';g.beginPath();g.arc(5,-1.23,.39,0,tau);g.fill();g.restore();
 wing(-far,true);wing(-far,false);g.restore()
}

// carbon/animation
function sparkle(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+.1*r,y-.1*r,x+.8*r,y);g.quadraticCurveTo(x+.1*r,y+.1*r,x,y+r);g.quadraticCurveTo(x-.1*r,y+.1*r,x-.8*r,y);g.quadraticCurveTo(x-.1*r,y-.1*r,x,y-r);g.fill()
}
function drift(s,t,g){
 const age=reduce?50:t-s.start;
 const moveX=sin(.46*t)*1.9,moveY=cos(.43*t)*1.45;
 const scale=reduce?1:1.041+.004*sin(.52*t)+.047*Math.exp(-2.1*age);
 s.stage.style.transform='translate3d('+(reduce?0:moveX*unit)+'px,'+(reduce?0:moveY*unit)+'px,0) scale('+scale+')';
 g.save();
 // 画布和插画在同一容器内，位移与缩放只做一次。
 const light=(x,y,r,opacity,col='255,250,198')=>{
   let glow=g.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,'rgba('+col+','+opacity+')');glow.addColorStop(.35,'rgba('+col+','+.46*opacity+')');glow.addColorStop(1,'rgba('+col+',0)');g.fillStyle=glow;g.fillRect(x-r,y-r,r*2,r*2)
 };
 if (s.world.complete && s.world.naturalWidth) {
   if (s.tufts.complete && s.tufts.naturalWidth) {
     drawMeadow(s,t);
   }
   flutter(g,s,t);
 }
 if(s.level===0 && s.world.naturalWidth){
  const x=121,y=507;
  let shine=pow(Math.max(0,cos(t*1.94)),6);light(x,y,17,.45*shine);sparkle(g,x,y,shine*7,'#fff')
 }
 // 浮尘独立飘动。
 for(let i=0;i<17;i++){
  const p=pieces[i],v=(p.s+t*(.042+p.z*.035))%1,x=p.x+12*sin(t*.91+p.ph),y=364+(1-v)*310;
  g.globalAlpha=Math.max(0,sin(v*PI))*(.42+.39*sin(t*1.56+i));
  let radius=.34+p.z*1.59;
  if(i%7===0)sparkle(g,x,y,radius*2.38,'#fffde8');
  else{g.fillStyle=i%3?'#fffceb':'#fff';g.beginPath();g.arc(x,y,radius,0,tau);g.fill()}
 }
 g.globalAlpha=1;
 g.restore();
}
function draw(s,t){
 const g=s.g;if(!g)return;g.clearRect(0,0,390,844);g.save();drift(s,t,g);g.restore();
}

// carbon/page
function createCarbon(i,kWh=carbonBands[i].sampleKWh,view) {
  // 调试时固定所选的插画和标题，长数字只替换折算用电量。
  const {title,image}=carbonBands[i];
  const model = {...carbonScene(kWh),level:i,title,image};
  if(view)return updateCarbonNumbers(view,model);
  // 模板内容属于独立的惰性文档，先导入当前文档再加载图片。
  const page = document.importNode($('#carbon').content.firstElementChild,true);
  const el = selector => page.querySelector(selector);
  el('.scene span').textContent = model.title;
  const next = {
    kind:'carbon', page, num:el('.value'), carbon:el('.metric b'),
    c:el('.air-layer'), grassLayer:el('.grass-layer'),
    stage:el('.stage'), world:el('.world'), tufts:el('.tufts')
  };
  next.world.src=assets[model.image];
  next.tufts.src=assets.grass;
  return updateCarbonNumbers(next,model);
}
function updateCarbonNumbers(s,model) {
  Object.assign(s,model);
  s.counters=[billCounter(s.num,model.trees,1),billCounter(s.carbon,model.kg)];
  return s;
}

// companion/journey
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

// companion/meadow
// 和减排页共享草丛图集和渲染器。只在箱底以下播种，行李牌和几簇虚焦花朵周围留空。
function plantJourney(s) {
  const tmp=document.createElement('canvas');
  tmp.width=195; tmp.height=54;
  const ctx=tmp.getContext('2d',{willReadFrequently:true});
  const strip=tmp.height*2*1024/390;
  ctx.drawImage(s.world,0,s.world.naturalHeight-strip,1024,strip,0,0,tmp.width,tmp.height);
  const pixels=ctx.getImageData(0,0,tmp.width,tmp.height).data;
  const grass=[];
  let seed=261218;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const blooms=[[66,774,21,14],[18,786,12,12],[88,786,18,12],
    [319,800,28,21],[377,803,29,26],[361,762,19,10],[144,812,23,15],[70,830,25,17]];
  for(let i=0;i<680;i++){
    const x=random()*404-7;
    const tag=x>250&&x<303;
    const edge=tag?777:761+sin(x*.061)*1.6;
    const depth=random(),y=lerp(edge,859,depth);
    const size=(11+depth*24)*(.75+random()*.69);
    const focus=clamp((y-762+random()*9)/63,0,1);
    const blur=focus<.23?0:focus<.59?1:2;
    const avoid=blooms.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-size*.28-cy)/ry)**2<1);
    if(avoid&&random()<.84) continue;
    const k=4*(clamp(Math.floor(x/2),0,194)+195*clamp(Math.floor((y-736-size*.21)/2),0,53));
    const lum=.46*pixels[k]+.54*pixels[k+1]+random()*18-9;
    const tone=lum<122?0:lum<154?5:lum<183?1:lum<205?2:lum<222?3:4;
    grass.push({x,y,size,depth,tx:96*(random()*8|0),ty:96*(tone+6*blur),
      windOffset:-x*.0061-depth*.4+.105*sin(x*.061+y*.018),wave:x*.09+y*.135,
      lean:.02+random()*.34,flex:.83+random()*.47,phase:random()*tau,
      alpha:(.58+.25*random())*(1-.43*focus)*(avoid ? .33 : 1)});
  }
  grass.sort((a,b)=>a.y-b.y);
  return grass;
}

// companion/river
// P2 的溪流只用一块 268 × 128 的透明画布。坐标与行李箱 1024 × 1536 的原画一致。
// 河岸、桥墩、石块和下沿包边由同一条裁剪路径挡住。
const creekClip = 'M425 948 Q427 941 432 940 Q439 947 446 944 Q460 955 484 954 '+
  'L504 960 Q516 965 525 966 L524 978 Q498 978 489 1000 '+
  'Q499 1006 514 1005 L512 1013 Q528 1020 558 1021 L558 1024 '+
  'Q578 1029 598 1031 L590 1049 L594 1056 L455 1056 '+
  'Q450 1045 424 1047 Q410 1024 367 1027 L354 1007 '+
  'Q371 1007 382 997 L411 994 Q420 990 419 983 '+
  'Q452 981 454 974 Q451 957 425 952 Z';

// 各断面从左到右的水流位置。桥下收拢，绕过两侧石块，在前景逐渐铺开。
const creekSections = [
  [940,426,430,434], [949,434,443,453], [959,453,470,496],
  [971,461,491,518], [981,436,476,504], [994,414,450,487],
  [1005,379,432,479], [1015,381,444,500], [1027,407,479,540],
  [1037,432,511,572], [1048,465,528,580], [1064,481,511,554]
];
function creekLane(k) {
  // 预采样三次样条，记录位置和法线。后续每帧直接查表，中心流速稍高。
  const n=256, lane=new Float32Array((n+1)*4);
  const cubic=(a,b,c,d,t)=>b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)));
  const path=creekSections.map(([y,l,m,r])=>[k<0?lerp(m,l,-k):lerp(m,r,k),y]);
  for(let i=0;i<=n;i++) {
    const p=i/n*(path.length-1), j=Math.min(path.length-2,Math.floor(p));
    const a=path[Math.max(0,j-1)],b=path[j],c=path[j+1],d=path[Math.min(path.length-1,j+2)];
    for(let q=0;q<2;q++) lane[4*i+q]=cubic(a[q],b[q],c[q],d[q],p-j);
  }
  for(let i=0;i<=n;i++) {
    const a=Math.max(0,i-1)*4,b=Math.min(n,i+1)*4;
    const dx=lane[b]-lane[a],dy=lane[b+1]-lane[a+1],len=Math.hypot(dx,dy)||1;
    lane[i*4+2]=-dy/len;
    lane[i*4+3]=dx/len;
  }
  return lane;
}
const rockRipples=[[439,975,12,0],[506,999,13,.46],[536,1009,16,.81],[390,1030,16,.29]];
function createRiver(canvas) {
  if (reduce) return null;
  const ctx=canvas.getContext('2d');
  if(!ctx) return null;
  ctx.translate(-342,-932);
  const outline=new Path2D(creekClip);
  const lanes=[];
  for(let i=0;i<14;i++){
    const k=(i-6.5)/7,phase=(i*.618034+.12)%1;
    lanes.push({line:creekLane(k),phase,speed:.34-.08*k*k+.022*sin(i*2.4),size:1.5+1.5*cos(i*1.8)**2});
  }
  // 中间的水面略微压低静止白纹，给移动中的波峰留出明暗差。
  const tint=ctx.createRadialGradient(473,1008,4,473,1008,97);
  tint.addColorStop(0,'rgba(5,171,185,.22)');
  tint.addColorStop(1,'rgba(5,171,185,0)');
  return {ctx,lanes,tint,outline};
}

// 以水面的切线和法线构造两端渐细的波纹。水纹向近处变宽，避免整层纹理平移。
function currentRibbon(g,line,q,span,width,phase){
  g.beginPath();
  for(let j=0;j<2;j++){
    for(let i=0;i<=12;i++){
      const u=j?1-i/12:i/12;
      const p=clamp(q+span*(u-.5),0,.99999)*256, idx=Math.floor(p)*4, f=p%1;
      const x=lerp(line[idx],line[idx+4],f),y=lerp(line[idx+1],line[idx+5],f);
      const shape=4*u*(1-u);
      const h=(j?1:-1)*width*shape*(.68+.45*u+.16*sin(phase+u*9))+.95*sin(phase+u*4);
      g.lineTo(x+h*line[idx+2],y+h*line[idx+3]);
    }
  }
  g.closePath();
  g.fill();
}
// 只缩放溪水自己的时间，流线、浮沫和回波保持同步。
const creekTimeScale=.8;
function drawRiver(river,elapsed) {
  if(!river)return;
  const t=elapsed*creekTimeScale;
  const {ctx:g,lanes}=river;
  g.clearRect(342,932,268,128);
  g.save();
  g.clip(river.outline);
  g.fillStyle=river.tint;
  g.fillRect(342,932,268,128);
  for(let i=0;i<lanes.length;i++){
    const {line,phase,speed,size}=lanes[i];
    const travel=t*speed+phase;
    for(let j=0;j<3;j++){
      const u=(travel+j/3)%1, q=u*1.22-.11;
      const fade=clamp(Math.min(u,1-u)*7,0,1);
      const p=t*2.3+i*3.7+j*2, w=size*(.62+.56*u);
      const span=.119+.064*(.5+.5*sin(p*.74));
      g.fillStyle=(i+j)%3===0?'#006c83':'#dcffff';
      g.globalAlpha=fade*(.155+.135*(.5+.5*cos(p)));
      currentRibbon(g,line,q,span,w*1.70,p);
      if ((i+j)%3!==0) {
        g.fillStyle='#fffdf0';
        g.globalAlpha=fade*(.25+.27*(.5+.5*sin(p)));
        currentRibbon(g,line,q+.013,span*.67,w*.59,p);
      }
    }
    // 细碎浮沫沿流线穿过桥洞，随水面起伏出现和消失。
    g.fillStyle='#fffef0';
    for(let j=0;j<2;j++){
      const u=(travel+.21+j*.5)%1;
      const a=clamp(Math.min(u,1-u)*10,0,1)*(.5+.5*sin(4.1*t+i*3.3+j*5.1))**2;
      if(a<.04) continue;
      const n=u*256,k=Math.floor(n)*4,f=n%1;
      const x=lerp(line[k],line[k+4],f),y=lerp(line[k+1],line[k+5],f);
      const radius=(.92+1.3*u)*(.63+.52*a);
      g.globalAlpha=a*.93;
      g.beginPath();g.ellipse(x,y,radius*1.34,radius*.83,.17,0,tau);g.fill();
    }
  }
  // 绕石形成的短回波，固定在石块下游。每一圈向外扩散后淡出。
  g.strokeStyle='#e9fffb';
  for (const [x,y,r,phase] of rockRipples) {
    const u=(t*.73+phase)%1;
    g.globalAlpha=.61*sin(u*PI);
    g.lineWidth=1.7-u*.95;
    g.beginPath();g.ellipse(x,y,r+9*u,5+6*u,.08,.54,2.55);g.stroke();
  }
  g.restore();
}

// companion/page
// 与是否有订单无关。接入真实数据时，2027 年新注册用户直接跳过这一页。
function companionData({met,days}) {
  const [year,month,day]=met.split('-').map(Number);
  if(year>=2027)return null;
  return {year,month,day,days:Number(formatBillNumber(days))};
}
function createJourney(data,view) {
  if(view)return updateJourneyDays(view,data.days);
  const page=document.importNode($('#journey').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  el('h1').textContent=`${data.year}年${data.month}月${data.day}日`;
  for (const img of page.querySelectorAll('img[data-src]')) {
    img.src=assets[img.dataset.src];
    img.draggable=false;
  }
  const s={...data,kind:'journey',page,stage:el('.stage'),world:el('.world'),image:'suitcase',
    tufts:el('.tufts'),grassLayer:el('.grass-layer'),num:el('.value')};
  s.river=createRiver(el('.river'));
  return updateJourneyDays(s,data.days);
}
function updateJourneyDays(s,days) {
  s.days=days;
  s.page.querySelector('.number').setAttribute('aria-label',formatBillNumber(days)+' 天');
  s.counters=[billCounter(s.num,days)];
  return s;
}
function drawJourney(s,t) {
  if (s.river && s.world.naturalWidth) drawRiver(s.river,t-s.start);
  if (!reduce && s.world.naturalWidth && s.tufts.naturalWidth) drawMeadow(s,t);
}

// total/page
// 出纸时纸面本身已在上移，文字只需要一小段独立的位移。
const totalReveal=[
  ['.ticket-lead', 105,16,480],['.energy-line',175,18,520],
  ...Array.from({length:4},(_,i)=>['.visits p:nth-child('+(i+1)+')',245+i*43,13,440]),
  ['.expenses p:first-child',417,13,440],['.expenses p:last-child',460,13,440],
  ['.ticket-end p',530,14,505]
];
function feedReceipt(page) {
  // 同一帧启动、共用位移。纸槽与机器高度不同，位移统一按页面单位计算。
  const lift=[{transform:'translate3d(0,142rem,0)'},{transform:'translate3d(0,0,0)'}];
  for (const layer of page.querySelectorAll('.stage, .paper-tray')) {
    revealForeground(layer,560,20);
    layer.animate(lift,{duration:960,easing:'cubic-bezier(.22,.74,.24,1)',fill:'backwards'});
  }
  // 先露出打印机，再单独走纸，不缩放票面和文字。
  page.querySelector('.slip').animate(
    [{transform:'translate3d(0,101%,0)'},{transform:'translate3d(0,0,0)'}],
    {delay:165,duration:970,easing:'cubic-bezier(.22,.72,.20,1)',fill:'backwards'}
  );
}

// 票顶的 32 个锯齿单独绘制，正文与两侧缺口保持静止。
function receiptShape() {
  const points=[];
  const point=(x,y)=>points.push(x.toFixed(3)+'% '+y.toFixed(3)+'%');
  point(0,1.92);point(100,1.92);
  function notch(x,y,side){
    // 横纵半径使用相同单位，短屏和宽屏下的切口仍是半圆。
    for(let i=0;i<=24;i++){
      const a=PI*i/24;
      const dx=(-side*7.8*sin(a)).toFixed(3),dy=(-side*7.8*cos(a)).toFixed(3);
      points.push('calc('+x+'% + '+dx+'rem) calc('+y+'% + '+dy+'rem)');
    }
  }
  notch(100,28,1);notch(100,63,1);
  point(100,100);point(0,100);
  notch(0,63,-1);notch(0,28,-1);
  return 'polygon('+points.join(',')+')';
}
const ticketShape=receiptShape();
function createTotal(data,view) {
  if(view)return updateTotalNumbers(view,data);
  const page=document.importNode($('#total').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img[data-src]')){
    img.src=assets[img.dataset.src];img.draggable=false;
  }
  el('.slip').style.setProperty('--ticket-shape',ticketShape);
  el('.slip').style.setProperty('--stock','url("'+assets.stock+'")');
  paperBreeze(el('.paper-rim'));
  return updateTotalNumbers({kind:'total',page,num:el('.energy-line .value'),
    stage:el('.stage'),world:el('.world'),image:'printer',tufts:el('.tufts'),grassLayer:el('.grass-layer')},data);
}
function updateTotalNumbers(s,data) {
  s.fields=[...s.page.querySelectorAll('[data-field]')].map(node=>{
    const key=node.dataset.field;
    // 时长沿用传入精度（最多两位），计数为整数。金额和电量统一使用公共规则。
    const target=data[key];
    const counter=['kwh','cost','saved'].includes(key)
      ? billAmountCounter(node,target)
      : billCounter(node,target,key==='hours'?Math.min(2,String(target).split('.')[1]?.length || 0):0);
    const row=node.closest('p');
    const labelChars=row ? row.firstElementChild.textContent.length+node.nextSibling.textContent.length : 0;
    return {node,em:counter.em,labelChars,counter};
  });
  s.counters=s.fields.map(f=>f.counter);
  return s;
}
function sizeTotal(s) {
  // 原图出纸口前沿距底 626 / 1254 图宽；短屏仍紧贴插画，避免纸面浮在机器上。
  s.page.style.setProperty('--feed',W*626/1254+'px');
  s.page.style.setProperty('--max-slip',W*1.95+'px');
  // 纸宽 77%，两侧各留纸宽的 9%。按最终值适配，单位和中文标签始终在同一行。
  const width=W*.77*.82;
  for(const {node,em,labelChars} of s.fields){
    const normal=(labelChars?24.96:67.6)*unit;
    let reserve=(labelChars*17.68+13)*unit;
    if(!labelChars) {
      // 长电量优先保证数字的视觉层级，单位最小与正文等大。
      const gap=6.24*unit;
      const unitSize=clamp((width-gap)/(em+1.1)*.55,17.68*unit,24.96*unit);
      s.page.querySelector('.energy-unit').style.fontSize=unitSize+'px';
      reserve=2*unitSize+gap+1;
    }
    node.style.fontSize=(Math.floor(10*Math.min(normal,(width-reserve)/em))/10)+'px';
  }
}

// 用现有的风场和草丛图集，在机脚下方种草，避开两侧失焦的雏菊。
function plantTotal(s) {
  const tmp=document.createElement('canvas');
  tmp.width=195;tmp.height=45;
  const ctx=tmp.getContext('2d',{willReadFrequently:true});
  const img=s.world,h=90*img.naturalWidth/390;
  ctx.drawImage(img,0,img.naturalHeight-h,img.naturalWidth,h,0,0,195,45);
  const rgb=ctx.getImageData(0,0,195,45).data;
  let seed=261203;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const grass=[];
  for(let i=0;i<460;i++){
    const depth=random(),x=random()*390,y=777+depth*73;
    const fade=clamp(Math.min(x-69,309-x)/45,0,1);
    if(!fade)continue;
    const size=(12+depth*20)*(.78+.52*random());
    const k=4*(Math.floor(x/2)+195*clamp(Math.floor((y-754-.2*size)/2),0,44));
    const lum=.46*rgb[k]+.54*rgb[k+1]+random()*15-7;
    const tone=lum<129?0:lum<159?5:lum<183?1:lum<207?2:lum<222?3:4;
    const blur=depth<.27?0:depth<.76?1:2;
    grass.push({x,y,size,depth,tx:96*(random()*8|0),ty:96*(tone+blur*6),
      windOffset:-x*.0055-depth*.31,wave:x*.09+y*.135,
      lean:-.08+random()*.29,flex:.62+random()*.42,phase:random()*tau,
      alpha:fade*(.54+.23*random())*(1-depth*.48)});
  }
  return grass.sort((a,b)=>a.y-b.y);
}

// 只有纸张上沿 2.5% 的薄条参与动画。预先计算两阵风的轮廓，文字和票槽不参与。
function rimShape(center,amplitude) {
  const pts=[];
  for(let i=0;i<=64;i++){
    const x=i/64;
    const lift=amplitude*Math.exp(-(((x-center)/.325)**2))*(.78+.22*(2*x-1)**2);
    const y=(i%2 ? .72 : 0) + lift;
    pts.push((100*x)+'% '+(40*y).toFixed(3)+'%');
  }
  return 'polygon('+pts.join(',')+',100% 100%,0 100%)';
}
function paperBreeze(rim){
  rim.style.clipPath=rimShape(-1,0);
  if(reduce)return;
  const wave=[],shade=[];
  function gust(start,length,depth) {
    for(let k=0;k<=24;k++){
      const f=k/24, offset=start+length*f, x=-.65+2.3*f;
      const a=depth*Math.min(1,6*f,6*(1-f));
      wave.push({offset,clipPath:rimShape(x,a)});
      shade.push({offset,transform:'translate3d('+((x-.5)*100)+'%,0,0)',opacity:a});
    }
  }
  gust(0,.29,1);
  gust(.345,.365,.53);
  const timing={delay:1550,duration:7500,iterations:Infinity,fill:'backwards'};
  wave.push({...wave[wave.length-1],offset:1});
  shade.push({...shade[shade.length-1],offset:1});
  rim.animate(wave,timing);
  rim.firstElementChild.animate(shade,timing);
}

// station/page
// P3-A 沿用原型的年度平台口径，个人无订单时不展示个人充电量或减排量。
const stationData={usersWan:7290,terminalsWan:100,cities:366};
const stationReveal=[
  ['h1',35,64,760],['.intro',115,56,730],['.network',190,64,760],
  ['.number',275,80,800],['.coverage',365,68,775],['.station-actions',490,30,680]
];

function createStation(data,view) {
  if(view)return updateStationNumbers(view,data);
  const page=document.importNode($('#station').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  for(const img of page.querySelectorAll('img[data-src]')) {
    img.src=assets[img.dataset.src];
    img.draggable=false;
  }
  const s={kind:'station',page,stage:el('.stage'),world:el('.world'),num:el('.number .value'),
    copy:el('.station-copy'),actions:el('.station-actions')};
  s.stars=createStationSky(el('.station-stars'));
  s.coverage=el('.coverage');
  // 宿主可同步接管这两个动作。浏览器预览不启动充电，也不申请定位权限。
  function takeAction(action) {
    return page.dispatchEvent(new CustomEvent('bill-action',{bubbles:true,cancelable:true,detail:{action}}));
  }
  el('.charge').onclick=e=>{ if(!takeAction('charge'))e.preventDefault(); };
  el('.finish').onclick=()=>{ if(takeAction('finish'))show(0,-1); };
  return updateStationNumbers(s,data);
}
function updateStationNumbers(s,data){
  const el=selector=>s.page.querySelector(selector);
  s.counters=[billCounter(s.num,data.usersWan),billCounter(el('.terminals'),data.terminalsWan),
    billCounter(el('.cities'),data.cities)];
  // 用终值预留两处数字的宽度，计数过程中不再测量。
  s.coverageEm=s.counters[1].em+s.counters[2].em;
  for(const field of s.counters)setDigits(field.element,field.value);
  return s;
}

// 站棚和车位以 1024 × 2218 的原画定位。只在进入和视口变化时调整两层的高度位置。
function sizeStation(s) {
  const px=W/1024;
  const row=s.coverage;
  row.style.removeProperty('--coverage-size');
  const extra=row.scrollWidth-row.clientWidth;
  if(extra>0){
    const size=parseFloat(getComputedStyle(row.querySelector('.value')).fontSize);
    row.style.setProperty('--coverage-size',(size-(extra+2)/s.coverageEm)+'px');
  }
  const copyBottom=s.copy.offsetTop+s.copy.offsetHeight;
  // 车位下缘 y=1744，按按钮实际位置保留空隙。短屏优先裁掉近景空路面。
  const gap=clamp((H-1.62*W)*.12+.032*W,.032*W,.095*W);
  const top=Math.max(H-2218*px,s.actions.offsetTop-gap-1744*px);
  // 楼顶 y=828。必要时让天际线下移到站棚后面，不缩放图层。
  const shift=Math.max(0,copyBottom+.042*W-(top+828*px));
  sizeStationSky(s,copyBottom,top+1136*px);
  s.stage.style.top=top+'px';
  s.stage.style.setProperty('--city-y',shift+'px');
}

// 每片留白只复用两颗星。选位时避开上一处位置和同一片中的另一颗星。
// 坐标都相对所在的留白区，屏幕改变时仍能避开文案、调试入口、楼顶和站棚。
function createStationSky(container) {
  const zones=[
    // 左、右、上、下（%），区域高度相对画面宽度的近似值
    [6,83,24,76,.14],
    [64,93,46,80,.54],
    [38,68,13,76,.26]
  ];
  return zones.map(([left,right,top,bottom,aspect],i)=>{
    const layer=document.createElement('div');
    const positions=[];
    function scatter(star,j) {
      let x,y;
      for(let n=0;n<16;n++) {
        x=rand(left,right);
        y=rand(top,bottom);
        if(positions.every(p=>Math.hypot(x-p.x,(y-p.y)*aspect)>10))break;
      }
      positions[j]={x,y};
      star.style.left=x+'%';
      star.style.top=y+'%';
    }
    // 只有一轮完全熄灭后才换位。浏览器负责插值，无需定时器或逐帧绘制。
    function shine(star,j,first=false) {
      scatter(star,j);
      const pin=star.classList.contains('pin');
      const size=pin ? rand(1.45,2.1) : rand(7.4,11.5);
      star.style.setProperty('--size',size+'px');
      if(reduce)return;
      if(!star.animate) { star.style.opacity=pin ? 1 : .74; return; }

      // 淡入和淡出各自抽取快慢，清晰星点和柔光星点都可以缓亮、快灭或反过来。
      // 首轮从全暗开始慢慢亮起，之后继续随机快慢闪烁。
      const rise=first ? rand(1100,1450) : (Math.random()<.45 ? rand(320,610) : rand(940,1650));
      const fall=Math.random()<.38 ? rand(430,740) : rand(1050,1840);
      const hold=rand(360,860);
      const rest=rand(740,1380);
      const duration=rise+hold+fall;
      const peak=pin ? 1 : rand(.77,.95);
      const delay=first ? (j===0 ? rand(140,360) : rand(540,1720)) : rest;
      const glow=star.animate([
        {opacity:0,easing:'ease-in-out'},
        {opacity:peak,offset:rise/duration,easing:'ease-in-out'},
        {opacity:peak*.91,offset:(rise+hold)/duration,easing:'ease-in-out'},
        {opacity:0}
      ],{id:'station-twinkle',duration,delay,fill:'backwards'});
      glow.onfinish=()=>{
        if(star.isConnected && state?.stars?.[i]===layer)shine(star,j);
      };
    }
    for(let j=0;j<2;j++) {
      const star=document.createElement('i');
      if(j===i%2)star.className='pin';
      layer.append(star);
      shine(star,j,true);
    }
    if(i<2) {
      const meteor=document.createElement('span');
      meteor.className='meteor';
      meteor.append(document.createElement('b'));
      layer.append(meteor);
    }
    container.append(layer);
    return layer;
  });
}

// 流星的终点分别在标题上方、主数字右边，尾部始终沿轨迹方向。
function sizeStationSky(s,copyBottom,roofY) {
  const margin=s.copy.offsetTop;
  const height=s.copy.offsetHeight;
  const [above,side,gap]=s.stars;
  above.style.height=margin+'px';
  side.style.top=margin+'px';
  side.style.height=height+'px';
  gap.style.top=copyBottom+'px';
  gap.style.height=Math.max(0,roofY-copyBottom)+'px';
  gap.hidden=roofY-copyBottom<.15*W;
  function path(layer,dx,dy) {
    layer.style.setProperty('--angle',-Math.atan2(dy,dx)+'rad');
    layer.style.setProperty('--travel',Math.hypot(dx,dy)+'px');
  }
  path(above,.28*W,.62*margin);
  path(side,.33*W,.34*height);
}

// monthly/page
// P4 常规示例。月电量与月花费是两个独立指标，合计对应 P3-B 的 2486 度和 1864.2 元。
const monthlySample=[
  [142,102.8],[90,63.6],[212,146],[165,121.8],[196,147.3],[234,162.5],
  [306,217.2],[480,432],[218,157.5],[193,129.4],[135,99.3],[115,84.8]
].map(([kwh,cost],i)=>({month:i+1,kwh,cost}));

// 预览时只把全年总数分给已注册、有充电的月份。注册前为空，零花费示例月保留数值 0。
function monthlyPreviewData(total,joinMonth=1,zeroMonth=null) {
  if(total===totalData&&joinMonth===1&&zeroMonth===null)return monthlySample;
  const basis={kwh:0,cost:0};
  for(const row of monthlySample) {
    if(row.month<joinMonth||row.month===zeroMonth)continue;
    basis.kwh+=Math.round(row.kwh*100);
    basis.cost+=Math.round(row.cost*100);
  }
  const weights={kwh:0,cost:0},last={kwh:0,cost:0};
  return monthlySample.map(({month,kwh,cost})=>{
    if(month<joinMonth)return {month,kwh:null,cost:null};
    if(month===zeroMonth)return {month,kwh:0,cost:0};
    function share(field,value) {
      weights[field]+=Math.round(value*100);
      const cumulative=Math.round(weights[field]*Number(total[field])*100/basis[field]);
      const part=(cumulative-last[field])/100;
      last[field]=cumulative;
      return part;
    }
    return {month,kwh:share('kwh',kwh),cost:share('cost',cost)};
  });
}

// 季节取决于充电量峰值月份。月份分组同时用于样例入口和正式页的配图选择。
const monthlySeasons=[
  {id:'spring',label:'春季 · 3～5月',months:[3,4,5],sample:4,sky:'#99e0d2',yarn:['bud','jade','coral'],
    note:'春风引路，繁花相送'},
  {id:'summer',label:'夏季 · 6～8月',months:[6,7,8],sample:8,sky:'#ffabb9',yarn:['leaf','iris','coral'],
    note:'沿着海岸线，遇见夏天'},
  {id:'autumn',label:'秋季 · 9～11月',months:[9,10,11],sample:10,sky:'#ffb46e',yarn:['butter','spice','maple'],
    note:'载着满窗秋色回家'},
  {id:'winter',label:'冬季 · 12、1、2月',months:[12,1,2],sample:12,sky:'#91b5f2',yarn:['ice','frost','coral'],
    note:'一路有雪，归途有灯'}
];
// 接口可能返回数字字符串。峰值和条长按原始数值计算，显示时才舍入。
const monthlyValue=(row,key)=>Number(formatBillNumber(row[key]));
const monthlyMax=(rows,key)=>rows.reduce((a,b)=>monthlyValue(a,key)>monthlyValue(b,key)?a:b);
const monthlySeason=month=>monthlySeasons.find(s=>s.months.includes(month));

// 只有已经注册且有消费的月份参与峰值调试，注册前的空值和 0 元示例始终留在原月。
function seasonSample(rows,theme) {
  const activeRows=rows.filter(row=>row.cost>0);
  if(!activeRows.length)return rows;
  const peak=monthlyMax(activeRows,'kwh');
  if(theme.months.includes(peak.month))return rows;
  const target=activeRows.find(row=>row.month===theme.sample) ||
               activeRows.find(row=>theme.months.includes(row.month));
  if(!target)return rows;
  const offset=activeRows.indexOf(peak)-activeRows.indexOf(target);
  let i=offset+activeRows.length;
  return rows.map(row=>row.cost>0
    ? {...activeRows[i++ % activeRows.length],month:row.month}
    : row);
}

// 0 表示注册满一年，1～12 表示本年注册，保留注册月份供调试和习惯节奏使用。
function makeMonthlyPreview(params) {
  const input=Number(params.get('joinMonth'));
  const initial=Number.isInteger(input)&&input>=1&&input<=12?input:0;
  let lastMonth=initial||2;
  let preferred=monthlySeasons.findIndex(theme=>theme.id===params.get('season'));
  const sample=(total,month)=>monthlyPreviewData(total,month||1,month?10:null);
  const preview={
    scenes:monthlySeasons.map(theme=>theme.label),
    register(month) {
      this.joinMonth=month;
      if(month)lastMonth=month;
      const rows=sample(totalData,month);
      this.available=monthlySeasons.map(theme=>rows.some(r=>r.cost>0&&theme.months.includes(r.month)));
      const natural=monthlySeason(monthlyMax(rows,'kwh').month);
      this.selected=this.available[preferred]?preferred:monthlySeasons.indexOf(natural);
    },
    create(i,long,view) {
      const rows=sample(annualPreviewData(long),this.joinMonth);
      return createMonthly(seasonSample(rows,monthlySeasons[i]),this.joinMonth,view);
    },
    renderOptions(panel,select) {
      const menu=document.createElement('div');
      menu.className='monthly-options';
      function group(name,labels,choose) {
        const box=document.createElement('div');
        box.setAttribute('role','group');
        box.setAttribute('aria-label',name);
        labels.forEach((label,i)=>{
          const button=document.createElement('button');
          button.type='button';button.textContent=label;
          button.onclick=()=>{choose(i);select()};
          box.append(button);
        });
        menu.append(box);
        return box;
      }
      const mode=group('注册时间',['注册满一年','本年内注册'],i=>this.register(i?lastMonth:0));
      const months=group('注册月份',Array.from({length:12},(_,i)=>(i+1)+'月'),i=>this.register(i+1));
      months.className='monthly-months';
      const seasons=group('充电峰值季节',this.scenes,i=>{
        this.selected=i;
        preferred=i;
      });
      const mark=(group,index)=>{
        Array.from(group.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      };
      mark(mode,this.joinMonth?1:0);
      months.hidden=!this.joinMonth;
      mark(months,this.joinMonth-1);
      mark(seasons,this.selected);
      Array.from(seasons.children).forEach((b,i)=>b.disabled=!this.available[i]);
      panel.append(menu);
    }
  };
  preview.register(initial);
  return preview;
}

function seasonArt(page,theme) {
  const sky=page.querySelector('.monthly-sky'),land=page.querySelector('.coast');
  const winter=theme.id==='winter';
  page.dataset.season=theme.id;
  page.style.setProperty('--paper',theme.sky);
  const prop=(parent,cls,name)=>{
    const img=document.createElement('img');
    img.className=cls;img.alt='';img.draggable=false;
    img.src=assets[name];parent.append(img);
    return img;
  };
  const world=land.querySelector('.world');
  world.src=assets[theme.id==='summer'?'summer-shore':theme.id+'-land'];
  world.draggable=false;
  if(theme.id==='summer') {
    prop(land,'monthly-tide','summer-tide');
    prop(land,'monthly-sail','summer-sail');
  }
  // 所有小物件都在金额图层之后，移动时不遮住金额和月份。
  // 云朵使用当季原生透明素材，春夏的太阳与云也是各自一体生成。
  if(theme.id==='summer'||theme.id==='spring') prop(sky,'monthly-sun',theme.id+'-sun');
  prop(sky,'monthly-wisp',theme.id+'-wisp');
  prop(sky,'monthly-cloud',theme.id+'-cloud');
  const particles=document.createElement('div');
  particles.className='sky-particles';
  if(theme.id!=='summer')land.append(particles);
  const flight=(name,x,y,w,period,offset,angle)=>{
    const obj=prop(sky,'monthly-float',name);
    obj.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;--tilt:'+angle+'deg;animation-duration:'+period+'s;animation-delay:-'+offset+'s';
  };
  if(theme.id==='spring') {
    flight('spring-bloom',79,40,10,8.8,3.1,-15);
    flight('spring-petal',71,17,3.4,7,1.4,42);
    flight('spring-petal',68,54,3.6,7.6,4.3,-18);
    flight('spring-petal',86,76,5,8.3,5,-10);
    for(let i=0;i<3;i++) prop(particles,'petal-fall petal-'+i,'spring-petal');
  } else if(theme.id==='autumn') {
    flight('autumn-maple',77,10,13,9.2,3,-28);
    flight('autumn-maple',69,45,6.7,8.3,4.5,31);
    flight('autumn-maple',92,41,5.7,7.8,1.9,63);
    for(let i=0;i<2;i++) prop(particles,'leaf-fall leaf-'+i,'autumn-maple');
    const glow=document.createElement('i');
    glow.className='lantern-glow';land.append(glow);
  } else if(winter) {
    flight('winter-flake',75,14,12.8,11,3.4,12);
    flight('winter-flake',91,45,5.8,9.4,2.6,0);
    flight('winter-flake',72,64,7,12,6.5,-21);
    for(let i=0;i<3;i++) prop(particles,'chimney-puff puff-'+i,'winter-wisp');
    const snowfall=document.createElement('div');snowfall.className='snowfall';
    sky.append(snowfall);
    for(let i=0;i<15;i++) {
      const flake=document.createElement('i');
      flake.style.cssText='left:'+((i*43+7*(i%4))%94)+'%;top:'+((i*53+2*(i%3))%93)+'%;--d:'+(2+i%4*.84)+'rem;animation-duration:'+(5.3+i%6*.95)+'s;animation-delay:-'+(i*.91+.5)+'s';
      snowfall.append(flake);
    }
  }
}

const monthlyReveal=[
  ['.monthly-title',45,38,700],['.monthly-lead',185,48,725],
  ['.monthly-peak',260,62,760],['.monthly-note',395,54,800]
];
function createMonthly(rows,joinMonth=0,view) {
  const page=view?.page??document.importNode($('#monthly').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  el('.monthly-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  // 条长和条内高亮看金额，左下文案单独求电量峰值。并列时取较晚的月份。
  const registered=rows.filter(row=>row.month>=joinMonth);
  const paid=monthlyMax(registered,'cost'),peak=monthlyMax(registered,'kwh');
  const theme=monthlySeason(peak.month);
  if(!view)seasonArt(page,theme);
  el('.monthly-note').textContent=theme.note;
  const chart=el('.monthly-bars');
  const num=el('.monthly-peak .value');
  const peakCounter=billAmountCounter(num,peak.kwh);
  const counters=[peakCounter];
  const highestCost=monthlyValue(paid,'cost');
  el('.monthly-lead b').textContent=peak.month;
  const bars=rows.map((entry,index)=>{
    const item=view?.bars[index].item??document.createElement('li');
    // 注册前没有金额字段、计数器和单位。注册后即使花费为 0 也显示金额。
    const prior=entry.month<joinMonth;
    const max=entry===paid && highestCost>0;
    item.className='monthly-row'+(prior?' before-join':max?' high':'');
    const texture=prior?'ice':theme.yarn[max?2:index%2];
    const price=prior?'':'<span class="monthly-price"><span class="value"></span>元</span>';
    if(!view)item.innerHTML='<div class="monthly-strip" aria-hidden="true"><canvas class="monthly-felt"></canvas>'+price+'</div>'+
      '<span class="monthly-name" aria-hidden="true"></span>';
    const strip=view?.bars[index].strip??item.firstElementChild;
    const felt=billLoader.bitmap('felt-'+texture);
    const label=item.lastElementChild;
    label.textContent=entry.month+'月';
    const value=strip.querySelector('.value');
    const cost=prior?null:billAmountCounter(value,entry.cost);
    if(cost)counters.push(cost);
    item.setAttribute('aria-label',entry.month+'月'+(prior?'尚未注册':'充电花费'+cost.value+'元'));
    if(!view)chart.append(item);
    const ratio=!prior&&highestCost>0?monthlyValue(entry,'cost')/highestCost:0;
    return {item,strip,label,value,felt,prior,ratio,em:cost?.em??0};
  });
  // 只在灰条结束处标注。1 月没有灰条，注册当月即使为 0 元也不后移。
  const startIndex=bars.findIndex(bar=>!bar.prior);
  let meet=view?.meet??null;
  if(startIndex>0) {
    const start=bars[startIndex].item;
    if(!meet){
      meet=document.importNode($('#monthly-meet').content.firstElementChild,true);
      start.prepend(meet);
    }
    start.setAttribute('aria-label',start.getAttribute('aria-label')+'，初次相遇');
  }
  const s=view??{kind:'monthly',page,themeColor:theme.sky,world:el('.world'),num,meet,startIndex,
    peakUnit:num.nextElementSibling,copy:el('.monthly-copy')};
  return Object.assign(s,{bars,counters,peakWidth:peakCounter.em});
}

// Safari 在新建的多张相同图片上可能延迟首次绘制。用已解码的原图在
// 入场前一次性画好圆条，仅保留屏幕内的部分。动画期间只移动外层，不逐帧重绘。
function paintMonthlyFelt(bar,width,height) {
  const source=bar.felt,canvas=bar.strip.firstElementChild;
  const h=source.naturalHeight,w=Math.ceil((width+3)*h/height);
  if(canvas.dataset.painted===String(w))return;
  canvas.height=h;
  canvas.width=w;
  const ctx=canvas.getContext('2d');
  if(!ctx) {
    // 极低内存下仍可使用已预载的原图。
    const img=source.cloneNode();
    img.className='monthly-felt';img.alt='';img.decoding='sync';
    canvas.replaceWith(img);
    return;
  }
  const x=w-source.naturalWidth;
  if(x>0)ctx.drawImage(source,0,0,2,h,0,0,x,h);
  ctx.drawImage(source,x,0);
  canvas.dataset.painted=String(w);
}

function sizeMonthly(s) {
  // 375 稿的字号按账单实际宽度换算，短屏由 12 行的可用高度限制。
  const scale=W/375;
  const h=s.bars[0].item.parentElement.clientHeight/12;
  const stripHeight=s.bars[0].strip.getBoundingClientRect().height;
  // 可视区域偏矮时，把新增的行高留给文字上下的毛毡边缘。
  const priceSize=Math.min(20*scale,h*.555);
  const labelSize=Math.min(17*scale,h*.49);
  const unitSize=Math.min(14*scale,h*.43);
  const widest=Math.max(...s.bars.map(b=>b.em));
  // 统一给月份、金额和单位留出最小宽度，整组的剩余宽度仅由金额占比决定。
  const base=clamp((86*scale+unitSize+widest*priceSize)/W,.34,.54);
  const digitSize=Math.min(priceSize,(base*W-82*scale-unitSize)/widest);
  s.page.style.setProperty('--month-size',labelSize+'px');
  s.page.style.setProperty('--price-size',digitSize+'px');
  s.page.style.setProperty('--yuan-size',unitSize+'px');
  for(const b of s.bars) {
    // 0 元仅留月份和「0 元」的宽度，避免无花费的圆条看起来也有半屏长。
    const fraction=b.prior?82/375:b.ratio===0?120/375:base+(.933-base)*b.ratio;
    b.item.style.width=(100*fraction)+'%';
    if(b.strip.firstElementChild.tagName==='CANVAS' && stripHeight>0)
      paintMonthlyFelt(b,W*fraction,stripHeight);
  }
  // 375 宽时从左侧 20px 起排，数字和单位一并收在右侧花篮之前。
  const maxLine=W*.47;
  const u=clamp(maxLine/(s.peakWidth*2.4+2.4),16*unit,23*unit);
  s.peakUnit.style.fontSize=u+'px';
  s.num.style.setProperty('--fit',(maxLine-u*2-6*scale)/s.peakWidth+'px');
}

function enterMonthly(s) {
  // 只平移照片，圆头和羊毛纹理不伸缩。每行的金额与条端一同移动。
  const slide='cubic-bezier(.19,.72,.21,1)';
  s.bars.forEach(({strip,label},i)=>{
    const delay=85+i*37;
    strip.animate([{transform:'translate3d(calc(-100% - 24rem),0,0)'},{transform:'translate3d(0,0,0)'}],
      {duration:840,delay,easing:slide,fill:'backwards'});
    label.animate([{opacity:0,transform:'translate3d(-12px,0,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],
      {duration:300,delay:delay+120,easing:'ease-out',fill:'backwards'});
    strip.querySelector('.monthly-price')?.animate([{opacity:0},{opacity:1}],
      {duration:255,delay:delay+235,easing:'ease-in-out',fill:'backwards'});
    if(s.meet&&i===s.startIndex)enterMonthlyMeet(s.meet,delay+180);
  });
  riseForeground(s.page.querySelector('.coast'),13,1050);
}

// 笔画均为静态矢量。只对 HTML 外层做合成动画，避免 WebKit 每帧重绘 SVG。
// 遮罩和墨线以相同曲线反向平移，从右往左露出原位的箭头。
function enterMonthlyMeet(meet,begin) {
  const fade=[{opacity:0},{opacity:1}];
  meet.querySelectorAll('.meet-writing > span').forEach((letter,i)=>{
    letter.animate(fade,{duration:245,delay:begin+i*54,easing:'ease-out',fill:'backwards'});
  });
  const reveal={duration:320,delay:begin+140,easing:'cubic-bezier(.35,0,.58,1)',fill:'backwards'};
  for(const [name,x] of [['.meet-clip',100],['.meet-ink',-100]]){
    meet.querySelector(name).animate([
      {transform:'translate3d('+x+'%,0,0)'},{transform:'translate3d(0,0,0)'}
    ],reveal);
  }
  meet.querySelector('.meet-tip').animate(fade,{duration:125,delay:begin+415,easing:'ease-out',fill:'backwards'});
}

// rhythm/page
// 统计时段沿用原型，四个主题只控制插画、光线与字色。跨日按起始小时选图。
const rhythmPeriods=[
  {id:'dawn', start:6, end:9, sky:'#dbf8e9', sample:[6,9,16]},
  {id:'day', start:9, end:16, sky:'#c0edff', sample:[12,16,12]},
  {id:'dusk', start:16, end:21, sky:'#ffe2d8', sample:[18,21,42]},
  {id:'night', start:21, end:6, sky:'#151b58', sample:[23,6,11]}
];
const rhythmTheme=hour=>rhythmPeriods.find(p=>p.start<=hour && hour<p.end)||rhythmPeriods[3];
const rhythmHour=n=>String(n).padStart(2,'0');
function rhythmRange(start,end) {
  return rhythmHour(start)+':00–'+rhythmHour(end)+':00';
}
function makeRhythmPreview(params) {
  // 青岛公开站名，排名仅作示例。切换时段时沿用同一组常去电站。
  const names=['青岛乐客城充电站','青岛城阳北岸壹中心中联运动公园充电站','青岛凯丰国际B区公共站'];
  // 长站名场景使用公开名录里的完整名称，由文本框按可用宽度自然换行。
  const longNames=[
    '特来电充电站（青岛城阳北岸壹中心中联运动公园充电站）',
    '特来电充电站（青岛中金福机动车检测中心二期充电站）',
    '特来电充电站（青岛中国科学院声学研究所北海研究站）'
  ];
  const requested=rhythmPeriods.find(t=>t.id===params.get('period')) || rhythmPeriods[2];
  const count=params.get('stations');
  return {
    scenes:rhythmPeriods.map(t=>rhythmRange(t.start,t.end)),
    selected:rhythmPeriods.indexOf(requested),
    stationCount:count==='one'||count==='1'?1:count==='two'||count==='2'?2:3,
    stations(long) {
      return (long?longNames:names).slice(0,this.stationCount);
    },
    countControl(){
      return debugStepper('电站',this.stationCount,1,3,count=>{
        this.stationCount=count;
        setRhythmStations(state.page,this.stations(longPreview));
        sizeRhythm(state);
      });
    },
    create(i=this.selected,long=false,view) {
      const [from,to,percent]=rhythmPeriods[i].sample;
      const annual=annualPreviewData(long);
      const previewMonth=monthlyPreview.joinMonth || 1;
      const days=(Date.UTC(2027,0,1)-Date.UTC(2026,previewMonth-1,1))/86400000;
      return createRhythm({
        from,to,percent,
        every:Math.max(1,Math.round(days/annual.count)),
        times:Math.max(1,Math.round(annual.count/days)),
        kwh:annual.kwh/annual.count,
        stations:this.stations(long)
      },view);
    }
  };
}

const rhythmReveal=[
  ['.rhythm-intro',35,54,735],['.rhythm-peak',108,66,760],['.rhythm-average',178,57,755],
  ['.rhythm-places h2',252,49,745],['.rhythm-places li:nth-child(1)',310,44,740],
  ['.rhythm-places li:nth-child(2)',363,44,740],['.rhythm-places li:nth-child(3)',416,44,740]
];

function setRhythmStations(page,stations) {
  const names=stations.filter(Boolean).slice(0,3);
  const section=page.querySelector('.rhythm-places'),list=section.querySelector('ol');
  section.hidden=!names.length;
  while(list.children.length>names.length)list.lastElementChild.remove();
  names.forEach((name,i)=>{
    const item=list.children[i]||document.createElement('li');
    if(!item.parentNode)list.append(item);
    const title=item.querySelector('span')||document.createElement('span');
    if(names.length===1)item.querySelector('b')?.remove();
    else if(!item.querySelector('b')) {
      const rank=document.createElement('b');
      rank.textContent=String(i+1).padStart(2,'0');
      rank.setAttribute('aria-hidden','true');
      item.prepend(rank);
    }
    // 保留已有行及其入场动画，切换长短时只替换站名。
    if(title.getAttribute('aria-label')===name)return;
    title.replaceChildren();
    // 城市、地标和场地词组尽量整词换行。未命中的片段允许按字断开。
    title.setAttribute('aria-label',name);
    const tokens=name.split(/((?:公共|超级|快速)?(?:充换电站|充电站|快充站|超充站)|地下停车场|停车场|新能源|汽车|产业园|服务区|会展中心|检测中心|运动公园|文化艺术中心|中联|研究所|研究站|北海|[一二三四]期|[东西南北]广场|广场|[东西南北]区|[东西南北]门)/u);
    tokens.forEach((part,j)=>{
      if(j%2===0){title.append(part);return;}
      const word=document.createElement('span');
      word.className='station-word';
      word.textContent=part;
      title.append(word);
    });
    if(!title.parentNode)item.append(title);
  });
}

function createRhythm(data,view) {
  if(view)return updateRhythmData(view,data);
  const page=document.importNode($('#rhythm').content.firstElementChild,true);
  const el=sel=>page.querySelector(sel);
  const theme=rhythmTheme(data.from);
  page.dataset.period=theme.id;
  const key='rhythm-'+theme.id;
  const world=el('.world');
  world.src=assets[key];
  el('.rhythm-orbit').src=assets[key+'-orbit'];
  el('.rhythm-haze').src=assets[key+'-haze'];
  el('.rhythm-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  const times=page.querySelectorAll('time');
  [data.from,data.to].forEach((h,i)=>{
    const time=times[i];
    time.dateTime=rhythmHour(h)+':00';
    time.append(rhythmHour(h),document.createElement('i'),'00');
    time.setAttribute('aria-label',time.dateTime);
  });
  const peak=el('.rhythm-peak');
  peak.setAttribute('aria-label',rhythmRange(data.from,data.to)+' 充电');
  const sky=el('.rhythm-sky');
  if(theme.id==='night')addRhythmStars(sky);
  if(!reduce && (theme.id==='dawn'||theme.id==='dusk')) {
    const birds=document.createElement('div');
    birds.className='rhythm-flock';
    for(let n=0;n<3;n++) {
      const bird=document.createElement('i');
      bird.className='rhythm-bird';
      birds.append(bird);
    }
    sky.append(birds);
  }
  // 与场景底图共用 1000 × 1000 坐标，灯口、充电口和水纹按原图位置落点。
  const lamps=el('.rhythm-lights');
  if(['night','dusk'].includes(theme.id)) {
    for(const [i,[x,y]] of [[474.4,485.8],[694.6,494]].entries()) {
      const lamp=document.createElement('i');
      lamp.style.left=x/10+'%';
      lamp.style.top=y/10+'%';
      lamp.style.animationDelay=(.67+i*.15)+'s';
      lamps.append(lamp);
    }
  }
  // 倒影只在左侧水面和两个桩之间移动。
  for(const [i,[x,y]] of [[222,597],[249,583],[280,601],[481,587],[516,603],[538,583]].entries()) {
    const glint=document.createElement('i');
    glint.style.left=x/10+'%';
    glint.style.top=y/10+'%';
    glint.style.animationDelay=(-1.37*i)+'s';
    el('.rhythm-river').append(glint);
  }
  return updateRhythmData({kind:'rhythm',themeColor:theme.sky,page,world,peak,copy:el('.rhythm-copy'),
    average:el('.rhythm-average'),sky},data);
}
function updateRhythmData(s,data) {
  setRhythmStations(s.page,data.stations);
  const el=selector=>s.page.querySelector(selector);
  const counters=[billCounter(el('.ratio'),data.percent),billAmountCounter(el('.energy'),data.kwh)];
  const freq=el('.frequency');
  freq.replaceChildren();
  function addFigure(n,unitText) {
    const field=document.createElement('span'),value=document.createElement('b'),unitTag=document.createElement('span');
    field.className='rhythm-figure';value.className='value';unitTag.textContent=unitText;
    field.append(value,unitTag);freq.append(field);
    setDigits(value,n,0);
  }
  if(data.every>1){freq.append('每');addFigure(data.every,'天');}
  else freq.append('每天');
  addFigure(data.times,'次');
  for(const {element,value} of counters)setDigits(element,value);

  s.counters=counters;
  return s;
}

function addRhythmStars(sky) {
  for(let i=0;i<5;i++) {
    const star=document.createElement('i');
    star.className='rhythm-star';
    if(i%2)star.classList.add('soft');
    sky.append(star);
    function light(first) {
      star.style.left=rand(4+i*18,18+i*18)+'%';
      star.style.top=rand(4,i>2?39:89)+'%';
      if(reduce)return;
      const t=rand(.23,.58);
      const animation=star.animate([{opacity:0},{opacity:1,offset:t},{opacity:0}],{
        duration:rand(1350,3300),delay:first?rand(400,1800):rand(550,2300),fill:'backwards',easing:'ease-in-out'
      });
      animation.onfinish=()=>{if(star.isConnected && state?.sky===sky)light(false);};
    }
    light(true);
  }
}

function sizeRhythm(s) {
  const {page,copy,peak,average,sky}=s;
  page.style.removeProperty('--time-size');
  page.style.removeProperty('--average-size');
  page.classList.remove('tight-stations','limited-stations');
  page.style.removeProperty('--station-lines');
  // 使用终值测量，短屏及跨日只有整行超宽时才缩小字号。
  for(const [row,prop] of [[peak,'--time-size'],[average,'--average-size']]) {
    if(row.scrollWidth>row.clientWidth) {
      const size=parseFloat(getComputedStyle(row).fontSize);
      page.style.setProperty(prop,size*(row.clientWidth-4)/row.scrollWidth+'px');
    }
  }
  const end=()=>copy.offsetTop+copy.offsetHeight;
  if(end()>H-W*.91)page.classList.add('tight-stations');
  // 仅在三个长名称挤到插画时限制行数，先试三行，再收至两行。
  for(const cap of [3,2]) {
    if(end()<=H-W*.63)break;
    page.classList.add('limited-stations');
    page.style.setProperty('--station-lines',cap);
  }
  // 只裁近处的路面，车棚、车和充电线始终以同一比例呈现。
  const crop=clamp(end()+W*.95-H,0,W*.16);
  page.style.setProperty('--street-crop',crop+'px');
  const top=end()+W*.032;
  const h=H+crop-W*.69-top;
  sky.style.top=top+'px';
  sky.style.height=Math.max(0,h)+'px';
  sky.style.setProperty('--air',Math.min(1,Math.max(.5,h/(W*.31))));
  sky.hidden=h<.152*W;
  const flock=sky.querySelector('.rhythm-flock');
  if(flock)flock.hidden=h<.33*W;
}

function enterRhythm(s) {
  riseForeground(s.page.querySelector('.rhythm-street'),10,1060);
}

// highlight/fireworks
// 烟花和海面共用页面的时钟。光斑先画到小画布上，播放时只移动粒子，不给整屏做模糊。
function bayLight(rgb,star=false) {
  const sprite=document.createElement('canvas');
  const n=star?48:96;
  sprite.width=sprite.height=n;
  const c=sprite.getContext('2d');
  c.translate(n/2,n/2);
  const gradient=c.createRadialGradient(0,0,0,0,0,n/2);
  for(const [p,a] of [[0,1],[.1,.86],[.24,.54],[.48,.2],[.75,.045],[1,0]])
    gradient.addColorStop(p,'rgba('+rgb+','+a+')');
  c.fillStyle=gradient;
  c.fillRect(-n/2,-n/2,n,n);
  if(star) {
    c.fillStyle='#fffde9';c.beginPath();
    for(let i=0;i<4;i++) {
      c.rotate(PI/2);
      c.moveTo(-4,0);c.quadraticCurveTo(-1,-2,0,-22);
      c.quadraticCurveTo(1,-2,4,0);c.lineTo(0,5);
    }
    c.fill();
  }
  return sprite;
}
function createBayFireworks(canvas) {
  const g=canvas.getContext('2d');
  if(!g)return null;
  const tones=[
    ['255,111,15','#ffb745','#fff2a0'],['255,57,72','#ff7479','#ffe5b8'],
    ['28,175,245','#62eaff','#ebfffc'],['230,102,255','#ffa8ec','#fff0fa']
  ].map(([color,line,tip])=>({line,tip,glow:bayLight(color),star:bayLight(color,true)}));
  // 两轮错峰，一轮金色主花配垂柳，一轮桃粉色主花在海湾另一端绽开。
  // 时间、横纵落点、半径（画宽占比）、色号、形状、升空起点
  const shots=[
    [1.02,.345,.44,.298,0,'peony',.253],
    [1.31,.792,.658,.18,1,'willow',.692],
    [1.62,.535,.857,.081,2,'spark',.55],
    [2.97,.245,.63,.165,2,'peony',.31],
    [3.76,.656,.415,.255,1,'peony',.58],
    [4.32,.376,.769,.126,0,'willow',.314],
    [5.39,.798,.578,.164,3,'peony',.755]
  ].map(([time,x,y,r,tone,form,origin])=>{
    const willow=form==='willow',small=form==='spark';
    const rays=[],layers=small?[14,8]:willow?[20,14,9]:[26,19,13,9];
    layers.forEach((n,k)=>{
      const phase=rand(0,tau);
      for(let i=0;i<n;i++) {
        const a=phase+(i+rand(-.16,.16))*tau/n;
        const reach=rand(.82,1.015)*(1-k*.211);
        const phaseShift=rand(0,tau);
        const glitter=i%3===1;
        const dust=Array.from({length:glitter?9:4},(_,j)=>{
          const i=j+1,d=i*.066+.04*sin(phaseShift+i);
          return {d,ax:sin(i*13+phaseShift),ay:sin(i*17+phaseShift),
            phase:phaseShift+i*4.7,glow:i===2||i===5};
        });
        rays.push({
          dx:cos(a)*reach,dy:sin(a)*reach*(willow?.65:1),turn:rand(-.07,.07),
          heavy:willow?rand(.82,1.34):rand(.65,1.1),
          fast:rand(2.4,3.45),thickness:rand(.97,1.76)*(1-k*.096),
          phase:phaseShift,life:rand(1.81,2.42)-k*.08,
          glitter,dust,star:k===0&&i%5===0,
          ink:k===layers.length-1||i%8===3?tones[tone===0?1:0]:tones[tone]
        });
      }
    });
    return {time,x,y,r,origin,tone,willow,small,rays,ink:tones[tone],
      duration:small?.69:1,flight:small?.39:.63};
  });
  return {canvas,g,shots,tones,lights:new Float32Array(12)};
}
function resizeBayFireworks(f,w,h,top) {
  const dpr=Math.min(2,devicePixelRatio||1),height=Math.max(1,Math.ceil(h-top-.432*w));
  const {canvas,g}=f;
  canvas.style.top=top+'px';canvas.style.height=height+'px';
  const cw=Math.round(w*dpr),ch=Math.round(height*dpr);
  if(canvas.width!==cw)canvas.width=cw;
  if(canvas.height!==ch)canvas.height=ch;
  g.setTransform(cw/w,0,0,ch/height,0,0);
  g.lineCap='round';
  f.w=w;f.h=height;f.water=h-top-w*.432;
  const space=Math.max(0,h-top-w*.595);
  f.sky=space;
  for(const shot of f.shots) {
    shot.cx=shot.x*w;shot.cy=shot.y*space;
    shot.radius=Math.min(w*shot.r,space*(shot.y-.022),space*(1.05-shot.y)*.88);
    shot.base=f.water-w*(shot.origin<.5?.126:.072);
  }
}
function bayStamp(g,sprite,x,y,r,alpha) {
  if(alpha<=.004||r<=0)return;
  g.globalAlpha=Math.min(1,alpha);
  g.drawImage(sprite,x-r,y-r,r*2,r*2);
}
function bayLaunch(f,shot,age) {
  const {g,w}=f,{cx,cy,base,flight}=shot;
  const start=shot.origin*w;
  // 上升时减速，金粉逐粒熄灭，发射线在开花后短暂留在空中。
  const u=(age+flight)/flight;
  const light=Math.min(1,u*5,1-age/.64);
  const gold=f.tones[0];
  for(let j=0;j<=25;j++) {
    const v=u-j*.037;
    if(v<0||v>1)continue;
    const x=lerp(start,cx,v)+Math.sin(j*23)*j*.035;
    const y=lerp(base,cy,v*(1.49-.49*v))+j*.085;
    const intensity=light*(1-j/27);
    const radius=1.35-j*.035;
    bayStamp(g,gold.glow,x,y,j?4:13,intensity*(j?.64:.95));
    g.fillStyle=gold.tip;g.globalAlpha=intensity;
    g.beginPath();g.arc(x,y,radius,0,tau);g.fill();
    if(!j)bayStamp(g,gold.star,x,y,8,intensity);
  }
}
// 只把正在绽放的烟花位置、颜色和亮度送给水面，水纹由波面法线决定。
const bayRadiance=[[1,.56,.17],[1,.25,.28],[.14,.77,1],[.78,.34,1]];
function bayReflection(f,shot,shine,index) {
  const c=bayRadiance[shot.tone],p=index*4;
  f.lights[p]=shot.x;
  f.lights[p+1]=c[0]*shine;
  f.lights[p+2]=c[1]*shine;
  f.lights[p+3]=c[2]*shine;
}
function bayBurst(f,shot,age) {
  const {g,w}=f,{cx,cy,radius:r,ink,willow,small}=shot;
  const t=age/shot.duration;
  const light=clamp((2.14-t)*.91,0,1),flash=Math.exp(-t*6);
  const scale=clamp(r/100,.59,1.28);
  bayStamp(g,ink.glow,cx,cy,r*(.8+.85*(1-flash)),(.32+flash*.29)*light);
  const drop=r*(willow?.295:.074)*t*t;
  const fade=clamp((1.74-t)*1.33,0,1);
  for(const ray of shot.rays) {
    if(t>=ray.life)continue;
    const shine=.79+.21*sin(13*t+ray.phase);
    const spread=1-Math.exp(-ray.fast*t);
    const dx=r*ray.dx,dy=r*ray.dy;
    const drift=ray.turn*r*t,fall=ray.heavy*drop;
    const x=cx+dx*spread+drift,y=cy+dy*spread+fall;
    const ink=ray.ink;
    const room=f.sky-y+((x/w>.126&&x/w<.24)?-.033:.024)*w;
    const alpha=clamp((ray.life-t)*1.46,0,1)*clamp(room/(.055*w),0,1);
    if(alpha<=.005)continue;
    // 火星受阻力逐渐变慢，尾迹从炸点向外消散，末端受重力下落。
    if(fade>0) {
      const trail=clamp(t*(ray.glitter?.69:.425)-.135+ray.turn,0,1);
      const q=trail*trail;
      const sx=cx+dx*spread*trail+drift*q,sy=cy+dy*spread*trail+fall*q;
      // 把尾迹画成由细到粗的弧形。不同长度的明暗两层保留绣线般的颗粒感。
      const mx=(x+sx)*.5-drift*.5;
      const my=(y+sy)*.5-(willow?.21:.028)*r*spread-(1-trail)*fall*.55;
      const width=ray.thickness*scale*(small?1:1.2);
      g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(mx,my,x,y);
      g.lineWidth=width*2.7;g.strokeStyle=ink.line;
      g.globalAlpha=alpha*fade*(ray.glitter?.04:.088);g.stroke();
      if(!ray.glitter) {
        const nx=-ray.dy*width,ny=ray.dx*width;
        g.beginPath();g.moveTo(sx,sy);
        g.quadraticCurveTo(mx+nx*.43,my+ny*.43,x+nx,y+ny);
        g.quadraticCurveTo(mx-nx*.43,my-ny*.43,sx,sy);
        g.fillStyle=ink.line;g.globalAlpha=alpha*fade*.82;g.fill();
      }
    }
    const tip=ray.thickness*scale*(.74+.57*alpha);
    bayStamp(g,ray.star?ink.star:ink.glow,x,y,tip*(ray.star?5.55:4.75),alpha*shine);
    g.fillStyle=ink.tip;g.globalAlpha=alpha*shine;
    g.beginPath();g.arc(x,y,tip*.86,0,tau);g.fill();
    if(t>.09) {
      const fuzz=(ray.glitter?4.3:2.4)*scale*t;
      for(const dust of ray.dust) {
        const k=1-dust.d;
        const px=cx+dx*spread*k+drift*k*k+dust.ax*fuzz;
        const py=cy+dy*spread*k+fall*k*k+(willow?-.72:-.05)*r*spread*k*dust.d+dust.ay*fuzz;
        const twinkle=.55+.45*cos(dust.phase+t*9);
        const s=scale*(.57+twinkle)*(.74+.26*ray.thickness);
        const opacity=twinkle*alpha*k*Math.min(1,(t-.09)*5);
        if(opacity<.08)continue;
        if(dust.glow)bayStamp(g,ink.glow,px,py,s*3.2,opacity*.57);
        g.globalAlpha=opacity;
        g.beginPath();g.arc(px,py,s*.52,0,tau);g.fill();
      }
    }
  }
  bayStamp(g,ink.glow,cx,cy,r*.58,flash*.79);
  bayStamp(g,ink.star,cx,cy,r*(.115+flash*.17),light*(.7+.3*flash));
}
function paintBayFireworks(f,time) {
  const {g,w,h}=f;
  g.clearRect(0,0,w,h);
  g.globalCompositeOperation='lighter';
  f.lights.fill(0);
  let count=0;
  for(const shot of f.shots) {
    const start=shot.time-shot.flight;
    if(time<start||shot.radius<2)continue;
    const age=(time-start)%5.93-shot.flight;
    if(age>2.42*shot.duration)continue;
    if(age<.64)bayLaunch(f,shot,age);
    if(age>=0) {
      bayBurst(f,shot,age);
      const shine=clamp(age*4,0,1)*clamp((1.96-age/shot.duration)*.9,0,1);
      if(shine>0&&count<3)bayReflection(f,shot,shine*(shot.small?.46:1),count++);
    }
  }
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
}

// highlight/water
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

// highlight/page
// 单日平台纪录按亿度传入，用户电量按度传入。纪录日未充电与全年无订单分开处理。
function makeHighlightPreview(params) {
  const input=params.get('contribution');
  const value=/^\d{1,8}(?:\.\d+)?$/.test(input) ? Number(formatBillAmount(input)) : 32;
  return {
    scenes:['纪录日有充电','纪录日未充电'],
    selected:params.get('record')==='none'||!value ? 1 : 0,
    create(i,long,view) {
      const contribution=long?1234567.89:value||32;
      return createHighlight({date:'2026-11-19',recordYi:1,personalKwh:i===1?0:contribution},view);
    }
  };
}
// 展开、停留、收拢独立计时。停留期间 8 个 0 和“度”都保持在展开位置。
const recordReadyAt=800,recordHoldMs=200;
const recordFoldAt=recordReadyAt+recordHoldMs,recordDuration=recordFoldAt+900;
function highlightReveal(animateRecord) {
  const follow=animateRecord?recordDuration:255;
  return [
    ['.highlight-date',25,38,580],['h1',75,44,560],['.highlight-record',120,33,460],
    ['.highlight-personal',follow,55,755],['.highlight-thanks',follow+123,42,730]
  ];
}

function createHighlight({date,recordYi,personalKwh},view) {
  if(view)return updateHighlightNumbers(view,personalKwh);
  const page=document.importNode($('#highlight').content.firstElementChild,true);
  const el=selector=>page.querySelector(selector);
  const [year,month,day]=date.split('-').map(Number);
  el('time').dateTime=date;
  el('time').textContent=year+'年'+month+'月'+day+'日';
  // 真实 DOM 和读屏保留终值，只有 1 亿这个里程碑展开八个零。
  const record=el('.highlight-record .value');
  setDigits(record,formatBillAmount(recordYi));
  const isOne=Number(recordYi)===1;
  const animateRecord=isOne&&!reduce;
  // 按「1」的竖笔和汉字下沿做光学校正。375 画板定格时左移 5px、下移 3px，字格不动。
  if(isOne)record.firstElementChild.style.transform='translate(-10.6%,3.7%)';
  const personal=el('.highlight-personal');
  if(!personalKwh) {
    personal.textContent='未来的每一次出发';
    el('.highlight-thanks').textContent='期待继续与你同行';
  }
  for(const image of page.querySelectorAll('img[data-src]'))image.src=assets[image.dataset.src];
  el('.bay-grain').style.backgroundImage='url("'+assets['summer-grain']+'")';
  const stars=document.createElement('div');
  stars.className='bay-stars';
  for(const [x,y] of [[11,4],[47,6],[76,10],[92,16],[79,21],[90,26],[7,42],[84,41],[56,53],[90,60]]) {
    const star=document.createElement('i');
    // 展开九位数字的区域留给文字，收拢后再点亮右侧星点。
    const delay=rand(.15,2.25)+(animateRecord&&y>=20&&y<=26?recordDuration/1000:0);
    star.style.cssText='left:'+x+'%;top:'+y+'%;--dot:'+rand(1.2,2.1)+'px;--period:'+rand(2.8,5)+'s;animation-delay:'+delay+'s';
    stars.append(star);
  }
  el('.art').append(stars);
  return updateHighlightNumbers({kind:'highlight',page,copy:el('.highlight-copy'),stage:el('.bay-stage'),
    boat:el('.bay-boat'),hull:new Float32Array(3),dark:new Float32Array(12),
    personal,fireworks:createBayFireworks(el('.bay-show')),
    animateRecord,reveal:highlightReveal(animateRecord),counterDelayMs:animateRecord?recordDuration+185:undefined},personalKwh);
}
function updateHighlightNumbers(s,personalKwh) {
  s.counters=[];
  if(personalKwh>0){
    const counter=billAmountCounter(s.page.querySelector('.highlight-kwh .value'),personalKwh);
    setDigits(counter.element,counter.value);
    s.counters.push(counter);
    s.kwhEm=counter.em;
  }
  return s;
}

function sizeHighlight(s) {
  if(s.kwhEm) {
    // 给长电量保留数字与单位的空间，过长时整组自然换行。
    const rest=s.copy.clientWidth-((s.personal.firstChild.length*17.68)+18.72*2+8.32)*unit;
    s.page.style.setProperty('--kwh-size',clamp(rest/s.kwhEm,20.8*unit,29.12*unit)+'px');
  }
  if(!reduce) {
    if(!s.waterReady){initBaySurface(s);s.waterReady=true;}
    baySurface?.resize(W);
  }
  if(!s.fireworks)return;
  const top=Math.ceil(s.copy.offsetTop+s.copy.offsetHeight+W*.022);
  resizeBayFireworks(s.fireworks,W,H,top);
  drawHighlight(s,clock);
}
// 在同一条时间线上展开 100000000，短暂停留后收拢为 1 亿度。
function animateHundredMillion(row) {
  const value=row.querySelector('.value'),one=value.firstElementChild;
  const yi=row.querySelector('.record-yi'),degree=row.querySelector('.record-unit');
  const start=value.getBoundingClientRect(),end=degree.getBoundingClientRect();
  const width=row.getBoundingClientRect().right-start.left;
  // 位移量按自身字格的百分比表示。字号变化时仍以首位数字的左侧为锚点。
  const gap=end.width*.119;
  const scale=Math.min(.64,(width-gap-1)/(9*start.width+end.width));
  const degreeShift=(9*start.width*scale+gap-(end.left-start.left))/end.width;
  const merge=(yi.getBoundingClientRect().left-start.left+end.width/2)/start.width;
  const move=(cells,size,rise=0)=>'translate('+(100*cells)+'%,'+rise+'%) scale('+size+')';
  const frame=(ms,style,easing='linear')=>({offset:ms/recordDuration,...style,easing});
  const play=(el,keys)=>el.animate(keys,{duration:recordDuration,fill:'backwards'});
  const settle='cubic-bezier(.22,.78,.26,1)',gather='cubic-bezier(.48,.08,.22,1)';
  const full={transform:move(0,1),opacity:1};
  const zeros=document.createElement('span'),light=document.createElement('i');
  zeros.className='record-zeros';light.className='record-glow';
  zeros.setAttribute('aria-hidden','true');light.setAttribute('aria-hidden','true');
  value.append(zeros);yi.prepend(light);

  const initial={transform:move(0,scale)};
  const motion=play(one,[
    frame(0,initial),frame(recordFoldAt+70,initial,gather),frame(recordDuration,{transform:one.style.transform})
  ]);
  for(let i=1;i<=8;i++) {
    const zero=document.createElement('span');
    zeros.append(zero);
    const fromRight=8-i;
    const ready=recordReadyAt-fromRight*43,fold=recordFoldAt+fromRight*30;
    const place={transform:move(i*scale,scale),opacity:1,filter:'blur(0px)'};
    const hidden={transform:move((i-1)*scale,scale*.76),opacity:0,filter:'blur(2px)'};
    const vanish={transform:move(merge-.125,.25,-18),opacity:0,filter:'blur(3px)'};
    play(zero,[
      frame(0,hidden),frame(ready-194,hidden,settle),
      ...(ready<fold?[frame(ready,place)]:[]),
      frame(fold,place,gather),frame(recordFoldAt+580+fromRight*9,vanish),frame(recordDuration,vanish)
    ]);
  }
  const far={transform:move(degreeShift,scale),opacity:1};
  const waiting={transform:move(degreeShift-.26,scale*.92),opacity:0};
  play(degree,[
    frame(0,waiting),frame(recordReadyAt-145,waiting,settle),frame(recordReadyAt,far),
    frame(recordFoldAt,far,gather),frame(recordFoldAt+650,full),frame(recordDuration,full)
  ]);
  const seed={opacity:0,transform:'scale(.47)',filter:'blur(4px)'};
  play(yi.lastElementChild,[
    frame(0,seed),frame(recordFoldAt+435,seed,settle),
    frame(recordDuration,{opacity:1,transform:'scale(1)',filter:'blur(0px)'})
  ]);
  const dark={opacity:0,transform:'scale(.42)'};
  play(light,[
    frame(0,dark),frame(recordFoldAt+210,dark,'ease-in'),frame(recordFoldAt+490,{opacity:.83,transform:'scale(1.02)'},'ease-out'),
    frame(recordFoldAt+820,{opacity:0,transform:'scale(1.24)'}),frame(recordDuration,{opacity:0})
  ]);
  motion.onfinish=()=>{zeros.remove();light.remove();};
  return motion;
}

function enterHighlight(s) {
  if(s.animateRecord)s.recordMotion=animateHundredMillion(s.page.querySelector('.highlight-record'));
  riseForeground(s.stage,11,1040);
}
function drawHighlight(s,t) {
  drawBaySky(s,t);
  drawBaySurface(s,t-s.start);
}
function drawBaySky(s,t) {
  const f=s.fireworks;
  if(!f)return;
  if(reduce)return paintBayFireworks(f,1.93);
  if(!s.recordMotion)return paintBayFireworks(f,t-s.start);
  // 第一朵烟花在“亿”落定时绽放。开场与数字共用浏览器动画时间，之后回到可暂停的场景时钟。
  if(s.burstAt===undefined) {
    const remaining=(recordDuration-s.recordMotion.currentTime)/1000;
    if(remaining>0) {
      if(remaining<=f.shots[0].flight)paintBayFireworks(f,f.shots[0].time-remaining);
      return;
    }
    s.burstAt=t;
  }
  paintBayFireworks(f,f.shots[0].time+t-s.burstAt);
}

// member/page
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

// personality/data
const personalityThemes = [
  {"bg":[[0.0,"#5cd59d"],[0.078,"#5ed59e"],[0.165,"#62d7a0"],[0.228,"#65d8a2"],[0.31,"#71dba9"],[0.425,"#85e1b5"],[0.53,"#91e5bc"],[0.65,"#9ae8c1"],[0.82,"#a7ecc9"],[1.0,"#b2efcf"]],"body":["#def9eb","#edf9f3","#f9fdfb"],"tail":"#fafdfc","ink":"#008457","accent":"#009560","divider":"#d7e7df","label":"#63716d","number":"#33433f","unit":"#506460","hi":"124, 248, 189","lo":"0, 92, 74"},
  {"bg":[[0.0,"#68abff"],[0.078,"#69acff"],[0.165,"#6daeff"],[0.228,"#70b0ff"],[0.31,"#7bb7ff"],[0.425,"#8dc1ff"],[0.53,"#98c8ff"],[0.65,"#a0cdff"],[0.82,"#acd4ff"],[1.0,"#b6daff"]],"body":["#dfefff","#ecf5ff","#f9fcff"],"tail":"#fafcff","ink":"#1768e6","accent":"#2178f3","divider":"#dce5f2","label":"#64707f","number":"#344151","unit":"#516277","hi":"144, 229, 255","lo":"12, 62, 195"},
  {"bg":[[0.0,"#ffc344"],[0.078,"#ffc446"],[0.165,"#ffc64b"],[0.228,"#ffc74e"],[0.31,"#ffcc5b"],[0.425,"#ffd470"],[0.53,"#ffd97d"],[0.65,"#ffdd87"],[0.82,"#ffe396"],[1.0,"#ffe7a1"]],"body":["#fff1c6","#fff8e6","#fffdf7"],"tail":"#fffdf8","ink":"#c35500","accent":"#de6a00","divider":"#efe3ce","label":"#776c5f","number":"#483e32","unit":"#695b49","hi":"255, 216, 146","lo":"193, 53, 10"},
  {"bg":[[0.0,"#ff84a7"],[0.078,"#ff85a8"],[0.165,"#ff88aa"],[0.228,"#ff8bac"],[0.31,"#ff93b2"],[0.425,"#ffa1bb"],[0.53,"#ffaac1"],[0.65,"#ffb1c6"],[0.82,"#ffbacd"],[1.0,"#ffc2d2"]],"body":["#ffe3ed","#fff0f6","#fffafc"],"tail":"#fffbfc","ink":"#d52d63","accent":"#eb4075","divider":"#eedde4","label":"#76676e","number":"#473a40","unit":"#6b5860","hi":"255, 176, 180","lo":"188, 16, 74"}
];
const personalityTypes = [
  {"name":"巡游精算家","lines":["打卡过不少电站，也有偏爱的那一站","选对时段，省钱自有一套章法"],"badges":[1,2,3,4,5,6,7,8]},
  {"name":"精明游侠","lines":["走南闯北，总有你的宝藏电站","时间可以随意，省钱可不随意"],"badges":[2,4,6]},
  {"name":"巡游常客","lines":["去过那么多站，还是偏爱这一站","连充电的时间，都像约好了一样"],"badges":[5]},
  {"name":"自在漫游者","lines":["解锁过不少电站，也有自己的心头好","不拘泥于时间，怎么方便怎么充"],"badges":[]},
  {"name":"多站精算家","lines":["电站换着充，时间却很有讲究","哪个时段更划算，你心里有数"],"badges":[1,2,3,6,7,8]},
  {"name":"好价探索家","lines":["行程随时变，电站随心选","好价却总能被你找到"],"badges":[2,8]},
  {"name":"规律探索家","lines":["你喜欢在熟悉的时段充电","也爱去不同的电站尝尝鲜"],"badges":[]},
  {"name":"随性自由派","lines":["哪一站、几点充，都随心情","走到哪儿，就在哪儿补给"],"badges":[2,3,4,7]},
  {"name":"定点精算师","lines":["常去同一站，常在同一时段","省钱的诀窍，就藏在老习惯里"],"badges":[1,3,5,6,8]},
  {"name":"省钱熟客","lines":["电站有偏爱，时间随你挑","不用刻意规划，也能省下不少"],"badges":[5,6]},
  {"name":"定点常客","lines":["老时间，老地方，你又来了","仿佛那里一直给你留着个车位"],"badges":[1,3,4,5,6,7,8]},
  {"name":"随心熟客","lines":["充电没有固定的时间","想充了，就去熟悉的那一站"],"badges":[4,5,7]},
  {"name":"日常精算家","lines":["常去的几座电站，你都摸透了","几点去最划算，心里早就有数"],"badges":[1,3,6,7]},
  {"name":"灵活省钱派","lines":["附近几座电站，你换着充","时间灵活，省钱也没落下"],"badges":[]},
  {"name":"日常探索者","lines":["常走的那段路，熟悉的充电时段","沿途的电站，你喜欢换着试"],"badges":[8]},
  {"name":"随缘充电派","lines":["不必固定电站，也不必掐着时间","充电这件事，怎么方便怎么来"],"badges":[1,2,4,7,8]}
];
const personalityBadges = [
  {"name":"充电达人","rule":["全年有效充电","累计达到 *100 次*"]},
  {"name":"跨城玩家","rule":["这一年，你在至少 *3 座城市*","留下了充电足迹"]},
  {"name":"夜间充电侠","rule":["全年至少 *50%* 的有效充电订单","在 23:00 至次日 06:00 之间开始"]},
  {"name":"满电能量王","rule":["这一年，至少有一笔订单","充电量达到 *50 度*"]},
  {"name":"电站老熟人","rule":["这一年，你在同一座电站","有效充电至少 *20 次*"]},
  {"name":"省钱小能手","rule":["这一年，充电优惠","为你省下至少 *200 元*"]},
  {"name":"绿色先锋","rule":["这一年，你为爱车","累计充电至少 *1000 度*"]},
  {"name":"全年不缺席","rule":["全年 *12 个月*","每个月都有有效充电记录"]}
];

// personality/medals
// 共用同一张高清章图。开合以勋章图本身的可视边界为准，不使用整格或固定行列坐标。
function personalityDialog(s) {
  const {q,ids,badgeButtons}=s;
  const dialog=q('.p9-detail'), deck=q('.p9-deck'), dots=q('.p9-dots');
  const left=q('.p9-prev'),right=q('.p9-next'),close=q('.p9-detail .p9-close');
  const info=q('.p9-details'),back=q('.p9-back');
  const count=ids.length,mod=x=>(x%count+count)%count;
  const items=[],pages=[];
  let selected=0,unit=1,step=0,offset=0,raf=0,drag=null,flight=null,phase='closed';
  const can=d=>count>1&&(count>2||(selected+d>=0&&selected+d<count));
  const model=i=>personalityBadges[ids[i]-1];
  const source=i=>badgeButtons[i].querySelector('img');
  const shade=q('.p9-shade'),light=q('.p9-beams');
  function init(){
    if(items.length)return;
    ids.forEach((id,i)=>{
      const img=new Image();img.alt='';img.src=p9Image('medal'+id);img.draggable=false;
      deck.append(img);items.push(img);
      if(count>1){
        const b=p9Button('',()=>go(i));b.setAttribute('aria-label','第'+(i+1)+'枚，'+model(i).name);
        dots.append(b);pages.push(b);
      }
    });
    dots.hidden=count<2;
  }
  function describe(){
    const badge=model(selected);q('#p9-badge-name').textContent=badge.name;
    const text=q('#p9-rule');text.replaceChildren();
    badge.rule.forEach((line,k)=>{
      if(k)text.append(document.createElement('br'));
      line.split('*').forEach((piece,i)=>{
        if(i%2){const strong=document.createElement('b');strong.textContent=piece;text.append(strong)}
        else text.append(piece);
      });
    });
    pages.forEach((button,i)=>button.setAttribute('aria-current',i===selected));
    left.hidden=!can(-1);right.hidden=!can(1);
  }
  function paint(delta=0){
    offset=delta;
    items.forEach((node,i)=>{
      let p=i-selected+delta;
      if(count>2)p=mod(p+count/2)-count/2;
      const n=Math.abs(p),t=Math.min(1,n);
      node.hidden=n>=1.45;
      if(node.hidden)return;
      node.style.opacity=(1-t*.64)*Math.max(0,1-Math.max(0,n-1)*2.4);
      node.style.transform='translate3d('+(p*step)+'px,0,0) scale('+(1-.36*t)+')';
    });
  }
  function resize(){
    unit=Math.min(W/375,H/752);
    step=W*.5+14*unit;
    s.page.style.setProperty('--d',unit+'px');
    s.page.style.setProperty('--dy',(H-812*unit)/2+'px');
    if(!dialog.open)return;
    if(flight)flight.finish();
    cancelAnimationFrame(raf);drag=null;paint();
  }
  function go(index,dir){
    if(phase!=='open'||count<2)return;
    cancelAnimationFrame(raf);
    const next=mod(index),changed=next!==selected;
    let gap=dir??next-selected;
    if(count>2&&Math.abs(gap)>count/2)gap-=Math.sign(gap)*count;
    const start=gap+offset;
    if(changed){
      source(selected).style.visibility='';
      selected=next;source(selected).style.visibility='hidden';describe();
      if(!reduce){
        info.getAnimations().forEach(a=>a.cancel());
        info.animate([{opacity:.08,transform:'translateX('+Math.sign(gap)*13+'px)'},{opacity:1,transform:'none'}],
          {duration:240,easing:'ease-out'});
      }
    }
    if(reduce||Math.abs(start)<.001){paint();return}
    const begin=performance.now(),ms=180+Math.min(Math.abs(start),1.8)*155;
    function frame(t){
      const f=clamp((t-begin)/ms,0,1);
      paint(start*(1-f)**3);
      if(f<1)raf=requestAnimationFrame(frame);else raf=0;
    }
    paint(start);raf=requestAnimationFrame(frame);
  }
  // 弹窗开合及配套元素共用 1.2 倍速，左右滑动保持原有节奏。
  const transitionSpeed=1.2;
  function transitionTiming(duration,delay=0,easing='ease-out'){
    return {duration:duration/transitionSpeed,delay:delay/transitionSpeed,easing,fill:'both'};
  }
  function animateSurround(opening){
    const fade=(el,delay,duration,move=0)=>{
      if(el.hidden)return;
      const from={opacity:0},to={opacity:1};
      if(move){from.translate='0 '+move+'px';to.translate='0 0'}
      const ms=opening?duration:el===shade?390:Math.min(duration,220);
      el.animate(opening?[from,to]:[to,from],transitionTiming(ms,opening?delay:0));
    };
    fade(shade,0,340);fade(light,65,420);fade(info,190,330,14);fade(dots,250,250,8);fade(back,270,290,11);fade(close,110,200);
    items.forEach((el,i)=>{
      if(i===selected||el.hidden)return;
      const a={opacity:0},b={opacity:+el.style.opacity};
      el.animate(opening?[a,b]:[b,a],transitionTiming(opening?350:170,opening?155:0));
    });
  }
  function settle(){
    const returning=phase==='closing',finished=flight;
    flight=null;
    if(returning){
      source(selected).style.visibility='';
      dialog.close();phase='closed';
      badgeButtons[selected].focus({preventScroll:true});
      dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    }else{
      phase='open';
      dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    }
    finished?.cancel();
  }
  function fly(opening){
    // 换到另一排后，先把实际回落的勋章带入可见区域。
    if(!opening){
      const box=s.scroller.getBoundingClientRect(),dest=badgeButtons[selected].getBoundingClientRect();
      const bottom=box.top+p9VisibleHeight(s.scroller);
      if(dest.bottom>bottom)s.scroller.scrollTop+=dest.bottom-bottom+12;
      else if(dest.top<box.top)s.scroller.scrollTop+=dest.top-box.top-12;
    }
    if(reduce||!Element.prototype.animate){settle();return}
    const img=items[selected],a=source(selected).getBoundingClientRect(),b=img.getBoundingClientRect();
    // 滑动吸附未结束也能从当前位置收回。偏移量以未变换的轮播中心为原点。
    const anchor=deck.getBoundingClientRect(),cx=anchor.left+anchor.width/2,cy=anchor.top+anchor.height/2;
    const base=parseFloat(getComputedStyle(img).width);
    const x=a.left+a.width/2-cx,y=a.top+a.height/2-cy;
    const startX=b.left+b.width/2-cx,startY=b.top+b.height/2-cy;
    const ratio=a.width/base,large=b.width/base,sign=x>0?1:-1;
    const frames=Array.from({length:37},(_,k)=>{
      // 轻微转身后正面落定。位置与缩放共用连续曲线，端点直接使用两端 DOM 的位置。
      const t=k/36,p=opening?1-(1-t)**3:1-(t*t*(3-2*t));
      const arc=Math.sin(Math.PI*p);
      return {transform:'translate3d('+(x*(1-p)+startX*p-sign*arc*11)+'px,'+(y*(1-p)+startY*p-arc*14)+'px,0) perspective(820px) rotateY('+(sign*arc*47)+'deg) rotateZ('+(-sign*arc*8)+'deg) scale('+(ratio+(large-ratio)*p)+')'};
    });
    animateSurround(opening);
    flight=img.animate(frames,transitionTiming(opening?625:420,0,'linear'));
    const current=flight;
    // WebKit 在切到后台时可以推迟派发 finish 事件，完成态也通过 Promise 同步。
    const complete=()=>{if(flight===current && current.playState==='finished')settle()};
    current.onfinish=complete;
    current.finished.then(complete,()=>{});
  }
  function open(i){
    if(phase!=='closed')return;
    pointer=null;selected=i;phase='opening';init();describe();
    // 快速点击时先让入场的卡片和勋章落定，再读取真实起点。
    s.card.getAnimations({subtree:true}).forEach(a=>{if(a.effect.getTiming().iterations!==Infinity)a.finish()});
    dialog.showModal();paint();
    source(i).style.visibility='hidden';fly(true);
  }
  function exit(){
    if(phase==='closed'||phase==='closing')return;
    cancelAnimationFrame(raf);drag=null;
    if(flight&&phase==='opening'){
      phase='closing';
      for(const a of dialog.getAnimations({subtree:true}))a.reverse();
      return;
    }
    phase='closing';
    if(items[selected].hidden)paint();
    dialog.getAnimations({subtree:true}).forEach(a=>a.cancel());
    fly(false);
  }
  close.onclick=back.onclick=exit;
  dialog.oncancel=e=>{e.preventDefault();exit()};
  left.onclick=()=>{if(can(-1))go(selected-1,-1)};
  right.onclick=()=>{if(can(1))go(selected+1,1)};
  dialog.onkeydown=e=>{
    const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
    if(d){e.preventDefault();if(can(d))go(selected+d,d)}
  };
  dialog.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||count<2||phase!=='open'||e.target.closest('.p9-close,.p9-back,.p9-dots'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:e.timeStamp,started:false};
  };
  dialog.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.started){
      if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
      if(Math.abs(dx)<Math.abs(dy)){drag=null;return}
      dialog.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);drag.started=true;drag.base=offset;
    }
    paint(clamp(drag.base+dx/step*(can(dx>0?-1:1)?1:.14),-1,1));
  };
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    const d=drag;drag=null;if(!d.started)return;
    const dx=e.clientX-d.x,dir=dx>0?-1:1,len=Math.abs(dx);
    const pass=e.type==='pointerup'&&can(dir)&&(len>step*.22||len>14&&len/Math.max(1,e.timeStamp-d.start)>.37);
    go(selected+(pass?dir:0),pass?dir:0);
  }
  dialog.onpointerup=release;dialog.onpointercancel=release;
  dialog.onlostpointercapture=e=>{if(e.target===dialog)release(e)};
  return {open,resize};
}

// personality/page
// P9 只读展示数据，复用全局预览开关。
const p9Image=key=>assets['p9-'+key];
function p9Button(label,action) {
  const button=document.createElement('button');
  button.type='button';button.textContent=label;button.onclick=action;
  return button;
}
function makePersonalityPreview(params) {
  const selected=clamp(parseInt(params.get('type'),10)||1,1,16)-1;
  const all=personalityBadges.map((_,i)=>i+1);
  const requested=params.get('badges');
  // 旧链接指定的勋章优先展示。增减数量只在队尾操作，不打乱已显示的勋章。
  const seed=requested===null?personalityTypes[selected].badges:all.filter(n=>requested.split(',').includes(String(n)));
  const order=[...seed,...all.filter(id=>!seed.includes(id))];
  const count=Number.parseInt(params.get('badgeCount'),10);
  const defaultCount=requested===null?4:seed.length;
  const preview={
    scenes:personalityTypes.map(p=>p.name),selected,
    badgeCount:Number.isNaN(count)?defaultCount:clamp(count,0,all.length),
    get medals(){return order.slice(0,this.badgeCount)},
    create(index=this.selected,long=false,view){
      const data=annualPreviewData(long);
      // 人格卡额外覆盖八位次数的极限排版，不修改年度小票的样例。
      return createPersonality(index,this.medals,long?{...data,count:12345678}:data,view);
    },
    countControl(){
      return debugStepper('勋章',this.badgeCount,0,all.length,count=>{
        this.badgeCount=count;
        setPersonalityMedals(state,this.medals);
        sizePersonality(state);
        const card=state,buttons=card.badgeButtons,grid=card.q('.p9-badges');
        const ready=preparePageImages(grid);
        card.onOptionsClosed=async()=>{
          card.onOptionsClosed=null;
          if(!buttons.length||reduce)return;
          grid.style.opacity='0';
          grid.inert=true;
          await ready;
          if(state===card && card.badgeButtons===buttons)stampMedals(card,60);
        };
      });
    },
    renderOptions(panel,select){
      const menu=document.createElement('div');menu.className='p9-choices';
      let group=Math.floor(this.selected/4);
      function groupBox(label){
        const el=document.createElement('div');el.className='p9-choice-grid';
        el.setAttribute('role','group');el.setAttribute('aria-label',label);menu.append(el);return el;
      }
      const tabs=groupBox('人格分组'),types=groupBox('选择充电人格');
      const sync=()=>{
        Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===group));
        Array.from(types.children).forEach((b,i)=>{
          b.textContent=this.scenes[group*4+i];b.setAttribute('aria-pressed',group*4+i===this.selected);
        });
      };
      ['第一组','第二组','第三组','第四组'].forEach((label,i)=>{
        tabs.append(p9Button(label,()=>{group=i;sync()}));
        types.append(p9Button('',()=>{this.selected=group*4+i;select()}));
      });
      sync();panel.append(menu);
    }
  };
  return preview;
}
function createPersonality(index,ids,data,view) {
  if(view)return setPersonalityNumbers(view,data);
  const page=document.importNode($('#personality').content.firstElementChild,true);
  const q=selector=>page.querySelector(selector);
  const person=personalityTypes[index],tone=index%4,theme=personalityThemes[tone];
  const s={kind:'personality',page,q,theme,index,person,
    title:person.name,themeColor:theme.bg[0][1],reveal:[],layout:q('.p9-layout'),card:q('.p9-card'),scroller:q('.p9-scroll')};
  page.dataset.type=String(index+1);
  page.style.setProperty('--p9-bg','linear-gradient(180deg,'+theme.bg.map(([p,c])=>c+' '+p*100+'%').join(',')+')');
  for(const k of ['ink','accent','divider','label','number','unit','hi','lo','tail']) page.style.setProperty('--p9-'+k,theme[k]);
  q('.p9-body').style.background='linear-gradient('+theme.body[0]+','+theme.body[1]+' 43.4%,'+theme.body[2]+')';
  function picture(selector,key){
    for(const img of page.querySelectorAll(selector)){img.src=p9Image(key);img.draggable=false;img.dataset.key=key}
  }
  picture('.p9-roads','roads');picture('.p9-top','top'+tone);picture('.p9-cut','cut'+tone);
  picture('.p9-kicker','kicker'+tone);picture('.p9-title img','title'+(index+1));picture('.p9-hero','hero'+(index+1));
  picture('.p9-heading','awards'+tone);picture('.p9-brand','brand');
  picture('.p9-share img','share');picture('.p9-replay img','replay');
  picture('.p9-close img','close');picture('.p9-beams','spotlights');
  q('.p9-title img').alt=person.name;
  page.querySelectorAll('.p9-copy span').forEach((el,i)=>el.textContent=person.lines[i]);
  for(const [sel,key] of [['.p9-share','grain-pill'],['.p9-replay','grain-disc']]){
    q(sel).style.setProperty('--grain','url("'+p9Image(key)+'")');
  }
  setPersonalityNumbers(s,data);
  setPersonalityMedals(s,ids);
  enableCardScroll(s);
  const act=action=>page.dispatchEvent(new CustomEvent('bill-action',{bubbles:true,cancelable:true,detail:{action}}));
  q('.p9-replay').onclick=()=>{if(act('replay'))show(firstReport,-1)};
  return s;
}

function setPersonalityNumbers(s,data){
  const {page}=s;
  // 与 P3 复用格式化规则、计时和预估字宽。长值只改变两栏分配与字号。
  const values=[data.cost,data.kwh,data.count,data.saved];
  s.counters=Array.from(page.querySelectorAll('.p9-stats .value'),(el,i)=>
    i===2?billCounter(el,values[i]):billAmountCounter(el,values[i]));
  const maxEm=Math.max(...s.counters.slice(1).map(f=>f.em));
  const extra=clamp(Math.ceil(maxEm*14-53),0,38);
  page.style.setProperty('--p9-extra',extra+'px');
  page.style.setProperty('--p9-lead',Math.min(31,(123-extra*.52)/s.counters[0].em)+'px');
  page.style.setProperty('--p9-detail-size',Math.min(15,(53+extra)/maxEm)+'px');
  return s;
}
function setPersonalityMedals(s,ids){
  const {q,scroller}=s;
  if(s.checkMedalVisibility){
    scroller.removeEventListener('scroll',s.checkMedalVisibility);
    s.checkMedalVisibility=null;
  }
  s.ids=[...ids];
  s.rows=Math.ceil(ids.length/4);
  s.page.dataset.rows=s.rows;
  // 勋章详情按当前数量建立索引。调节数量时重置缩略图与详情，不打断卡片和数字动画。
  q('.p9-deck').querySelectorAll('img').forEach(img=>img.remove());
  q('.p9-dots').replaceChildren();
  q('.p9-awards').hidden=!ids.length;
  // 调试切换到零枚时，不再等待上一批勋章。
  if(!ids.length)q('.p9-actions').hidden=false;
  const grid=q('.p9-badges');
  grid.style.opacity='';
  grid.inert=false;
  grid.replaceChildren();
  s.badgeButtons=ids.map((id,i)=>{
    const label=personalityBadges[id-1].name;
    const b=p9Button('',()=>s.dialog.open(i));b.setAttribute('aria-haspopup','dialog');
    const img=new Image();img.alt='';img.draggable=false;img.dataset.key='medal'+id;img.src=p9Image(img.dataset.key);
    const text=document.createElement('span');text.textContent=label;
    b.append(img,text);grid.append(b);return b;
  });
  s.dialog=personalityDialog(s);
}

// 原生滚动会取消 pointer 事件。只有手指从顶部开始下拉，才允许回到会员页。
function enableCardScroll(s){
  let start=null;
  s.scroller.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&s.scroller.scrollTop<=0&&!e.target.closest('button')
      ?e.touches[0]:null;
  },{passive:true});
  s.scroller.addEventListener('touchcancel',()=>{start=null},{passive:true});
  s.scroller.addEventListener('touchend',e=>{
    const from=start;start=null;
    if(!from||state!==s||s.scroller.scrollTop>0||e.touches.length)return;
    const touch=e.changedTouches[0],dy=touch.clientY-from.clientY;
    if(dy>34&&dy>Math.abs(touch.clientX-from.clientX))change(-1);
  },{passive:true});
}

// 人格卡使用 375 宽的标准版式，屏幕高度只决定是否出现滚动。
function p9Geometry(rows,index){
  const full=rows===2;
  // 四套主题、所有勋章数量共用短挂绳和相同的标题位置。
  const strap=-28,heading=65,title=95;
  const copy=full?323:357;
  const heroTop=title+(full?(index===0?26:21):24);
  const heroSize=full?215:235;
  const stats=copy+88,badgeY=stats+75+(full?3:9);
  // 手写标题以原中心等比缩小，保留原来的勋章位置。
  const awardWidth=115.2*.8,awardHeight=28.8*.8;
  const end=rows?badgeY+34+rows*80+8:stats+96;
  return {strap,heading,title,copy,heroTop,heroSize,stats,badgeY,awardWidth,awardHeight,end};
}
function sizePersonality(s) {
  const scale=W/375;
  const g=p9Geometry(s.rows,s.index);
  s.page.style.setProperty('--p9-screen',scale+'px');
  // 票底至胶囊 8px，胶囊 24px，末尾留 12px 给固定操作栏。
  s.page.style.setProperty('--sheet-height',(g.end+8+24+12)*scale+'px');
  s.geometry=g;
  s.counterScale=scale;
  s.page.style.setProperty('--p9-scale',scale);
  s.layout.style.height=g.end+32+'px';
  const prop=(key,value)=>s.layout.style.setProperty('--'+key,value+'px');
  for(const key of ['strap','heading','title','copy','heroTop','heroSize','awardWidth','awardHeight','end'])prop(key,g[key]);
  prop('footGap',s.rows===2?3:9);
  prop('textInset',s.index===2?3:0);
  // 详情弹层独立适配，旋转屏幕时同步更新位置。
  s.dialog.resize();
  s.checkMedalVisibility?.();
}
// 按操作栏落位后的可视高度判断落章和详情回落，避免按钮移入时改变判断结果。
function p9VisibleHeight(scroller){
  return scroller.clientHeight-parseFloat(getComputedStyle(scroller).paddingBottom);
}
// 只变换章图，点击区域和下面的文字始终占据原来的位置。
function stampMedals(s,lead=520){
  const buttons=s.badgeButtons;
  if(!buttons.length||reduce)return;
  const grid=s.q('.p9-badges'),actions=s.q('.p9-actions');
  // 节拍、下落和收稳同步放慢，文字淡入和详情开合独立计时。
  const rate=.7,beat=160/rate,fall=150/rate,settle=110/rate,duration=fall+settle;
  const impact=fall/duration;
  const tilt=[-8,6,-5,8,5,-7,7,-5];
  function play(delay,waitForMedals){
    if(waitForMedals){
      actions.getAnimations().forEach(a=>a.cancel());
      actions.hidden=true;
    }
    grid.style.opacity='';
    grid.inert=false;
    const namesAt=delay+(buttons.length-1)*beat+duration;
    const finished=[];
    buttons.forEach((button,i)=>{
      const img=button.querySelector('img'),label=button.querySelector('span');
      // 等待时只禁用点击，不切换 visibility。让章图在首帧就能参与合成。
      button.inert=true;
      // 投影取自同一张图的透明轮廓，只在章面显现后、接近落点时加深。
      const stamp=img.animate([
        {offset:0,opacity:0,filter:'none',transform:'translateY(-5px) rotate('+tilt[i]+'deg) scale(2.18)'},
        {offset:.22,opacity:1,filter:'none',transform:'translateY(-4px) rotate('+tilt[i]*.88+'deg) scale(2.04)',easing:'cubic-bezier(.36,.06,.74,.4)'},
        {offset:impact,opacity:1,filter:'drop-shadow(0 3px 3px rgba(25,33,64,.22))',transform:'translateY(2px) rotate(0deg) scale(.93)',easing:'cubic-bezier(.12,.65,.25,1)'},
        {offset:.79,opacity:1,filter:'drop-shadow(0 2px 2px rgba(25,33,64,.07))',transform:'translateY(-.5px) rotate(0deg) scale(1.025)',easing:'ease-out'},
        {offset:1,opacity:1,filter:'none',transform:'none'}
      ],{id:'medal-stamp',delay:delay+i*beat,duration,fill:'backwards'});
      stamp.onfinish=()=>{button.inert=false};
      const name=label.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
        {delay:namesAt,duration:225,easing:'cubic-bezier(.18,.78,.28,1)',fill:'backwards'});
      finished.push(stamp.finished,name.finished);
    });
    // 只等当前这批章图和名称，用户切换人格或勋章数量后忽略旧回调。
    Promise.allSettled(finished).then(()=>{
      if(waitForMedals && state===s && s.badgeButtons===buttons)s.showActions();
    });
  }
  // 短屏若连第一枚章都看不到，滚到勋章区时再开始。
  const visible=()=>s.scroller.scrollTop+p9VisibleHeight(s.scroller)>=(s.geometry.badgeY+34+26)*s.counterScale;
  if(visible()){play(lead,true);return}
  // 屏外的勋章不阻塞按钮。调试时上一批可能还未播放完。
  if(actions.hidden)s.showActions();
  grid.style.opacity='0';
  grid.inert=true;
  s.checkMedalVisibility=()=>{
    if(!visible())return;
    s.scroller.removeEventListener('scroll',s.checkMedalVisibility);
    s.checkMedalVisibility=null;
    // 若用户很快滑到勋章区，按钮还未开始显现，则等落章结束。已显示的按钮保持原位。
    const waiting=actions.getAnimations().some(a=>a.currentTime<a.effect.getTiming().delay);
    play(40,waiting);
  };
  s.scroller.addEventListener('scroll',s.checkMedalVisibility,{passive:true});
}
function enterPersonality(s) {
  const ease='cubic-bezier(.18,.79,.22,1)';
  const appear=(el,delay,dy,ms,angle=0)=>{
    if(!el)return;
    el.animate([{opacity:0,transform:'translateY('+dy+'px) rotate('+angle+'deg)'},{opacity:1,transform:'none'}],
      {delay,duration:ms,easing:ease,fill:'backwards'});
  };
  appear(s.card,20,-36,700,-1.9);
  appear(s.q('.p9-kicker'),100,12,480);
  appear(s.q('.p9-title'),140,24,590);
  appear(s.q('.p9-hero'),230,40,720,-6);
  appear(s.q('.p9-copy'),320,16,490);
  appear(s.q('.p9-stats'),390,16,540);
  appear(s.q('.p9-heading'),440,13,480);
  appear(s.q('.p9-brand'),590,10,460);
  s.showActions=(delay=0)=>{
    const actions=s.q('.p9-actions');
    actions.hidden=false;
    // 整栏从屏幕外上移。按钮进入画面时底色已经实显，避免胶囊文字透过按钮。
    actions.animate([
      {transform:'translateY(100%)',opacity:0},
      {offset:.2,opacity:1},
      {transform:'none',opacity:1}
    ],{delay,duration:510,easing:ease,fill:'backwards'});
  };
  stampMedals(s);
  if(!s.q('.p9-actions').hidden)s.showActions(580);
}

// shared/controls
// 场景与数量逐页保留，超长适配跨页共用。兼容原有数字和站名预览链接。
const query = new URLSearchParams(location.search);
let longPreview = query.get('digits')==='long' || query.get('scene')==='long' || query.get('stations')==='long';
// 示例数据由授权后的数据请求提供，其余场景示例也随内页代码延迟加载。
const journeyData=companionData(billLoader.data.companion);
const totalData=billLoader.data.annual;
const longTotalData=billLoader.data.longAnnual;
const totalSamples=[
  {label:'全年有充电订单',data:totalData},
  {label:'全年无充电订单',empty:true,data:stationData}
];
// 保留之前的单项电量预览链接，并让常规场景始终可以还原。
const kWhOverride=query.get('kwh');
if (/^\d{1,10}(?:\.\d{1,10})?$/.test(kWhOverride)) {
  totalSamples.push({label:'指定电量',custom:true,data:{...totalData,kwh:formatBillAmount(kWhOverride)}});
}
const customSample=totalSamples.findIndex(item=>item.custom);
function annualPreviewData(long,index=totalPreview.selected) {
  return long ? longTotalData : totalSamples[index].data;
}
const totalPreview={
  create(i,long,view) {
    const sample=totalSamples[i];
    if(sample.empty)return createStation(long?{usersWan:123456,terminalsWan:12345,cities:1234}:sample.data,view);
    return createTotal(annualPreviewData(long,i),view);
  },
  scenes:totalSamples.map(sample=>sample.label),
  // 旧的构图对比链接也直接打开已选定的无订单页。
  selected:['empty','planet'].includes(query.get('scene')) ? totalSamples.findIndex(s=>s.empty) :
    Math.max(0,customSample)
};
const carbonPreview = {
  create:(i,long,view)=>createCarbon(i,long?longTotalData.kwh:carbonBands[i].sampleKWh,view),
  scenes: carbonBands.map(band => band.label),
  selected: clamp(parseInt(query.get('level'),10) || 2,1,carbonBands.length)-1
};
const monthlyPreview=makeMonthlyPreview(query);
const rhythmPreview=makeRhythmPreview(query);
const highlightPreview=makeHighlightPreview(query);
const memberPreview=makeMemberPreview(query);
const personalityPreview=makePersonalityPreview(query);
const coverPreview={create:createCover};
const pages = [
  coverPreview,
  ...(journeyData ? [{create:(_,long,view)=>createJourney(long?{...journeyData,days:123456}:journeyData,view)}] : []),
  totalPreview,
  monthlyPreview,
  rhythmPreview,
  highlightPreview,
  carbonPreview,
  memberPreview,
  personalityPreview
];
// 首次进入需要用户主动开启。已打开报告后，重播仍从第一张数据页开始。
const firstReport=pages.indexOf(coverPreview)+1;
const requestedPage=query.get('page');
let active=requestedPage==='journey' ? firstReport :
  requestedPage==='personality' ? pages.indexOf(personalityPreview) :
  requestedPage==='member' ? pages.indexOf(memberPreview) :
  requestedPage==='total' ? pages.indexOf(totalPreview) :
  requestedPage==='highlight' ? pages.indexOf(highlightPreview) :
  requestedPage==='rhythm' ? pages.indexOf(rhythmPreview) :
  requestedPage==='monthly' ? pages.indexOf(monthlyPreview) :
  query.has('level')||requestedPage==='carbon' ? pages.indexOf(carbonPreview) : firstReport;
// 无订单用户直接访问后续页时也停留在年度无订单场景。
if (totalSamples[totalPreview.selected].empty && active>pages.indexOf(totalPreview)) active=pages.indexOf(totalPreview);
const pageInfo={
  cover:['封面','#69b5fb'],
  personality:['充电人格','#5cd59d'],
  member:['黑钻会员','#111434'],
  highlight:['特来电高光','#101438'],
  rhythm:['习惯节奏','#ffe0d5'],
  monthly:['月度充电','#ffabb9'],
  station:['这一站，为你留盏灯','#1e128e'],
  journey:['陪伴起点','#daf7f2'],total:['年度总量','#d6f3f3'],carbon:['节能减排','#cef4d8']
};
const debugPanel=$('.scene-debug'), toggle=$('.debug-toggle'), options=$('#scene-options');

function closeScenes({restoreFocus=true,replacingPage=false}={}) {
  if (options.hidden) return;
  options.hidden=true;
  debugPanel.classList.remove('open');
  if (!replacingPage) state?.onOptionsClosed?.();
  toggle.setAttribute('aria-expanded','false');
  if (restoreFocus) toggle.focus({preventScroll:true});
}
// 数量调节只更新对应区域，保留当前菜单和页面动画。
function debugStepper(name,count,min,max,onChange) {
  const row=document.createElement('div');
  row.className='debug-count-row';
  row.textContent=name+'数量';
  const group=document.createElement('div');
  group.className='debug-stepper';
  group.setAttribute('role','group');
  group.setAttribute('aria-label',name+'数量');
  const value=document.createElement('output');
  value.setAttribute('aria-label','展示'+name+'数');
  function button(delta){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=delta<0?'−':'+';
    b.setAttribute('aria-label',(delta<0?'减少':'增加')+name);
    b.onclick=()=>{
      const next=clamp(count+delta,min,max);
      if(next===count)return;
      count=next;
      sync();
      onChange(count);
    };
    return b;
  }
  const minus=button(-1),plus=button(1);
  function sync(){
    value.value=String(count);
    minus.disabled=count<=min;
    plus.disabled=count>=max;
  }
  sync();
  group.append(minus,value,plus);
  row.append(group);
  return row;
}
function openScenes() {
  if(pending)return;
  const current=pages[active];
  pointer=null;
  options.replaceChildren();
  // 选择场景立即收起并播放入场。分组导航、计数器和开关不触发切场。
  const select=()=>show(active);
  current.renderOptions?.(options,select);
  if(!current.renderOptions) current.scenes?.forEach((label,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label;
    button.setAttribute('aria-pressed',String(current.selected===i));
    button.onclick=()=>{
      current.selected=i;
      select();
    };
    options.append(button);
  });
  if(current.countControl)options.append(current.countControl());
  // 数值、站名共用一个开关。选项和背景保留在原位。
  const longSwitch=document.createElement('button');
  longSwitch.type='button';
  longSwitch.className='debug-long';
  longSwitch.setAttribute('role','switch');
  longSwitch.setAttribute('aria-checked',String(longPreview));
  longSwitch.textContent='超长适配';
  const track=document.createElement('i');
  track.setAttribute('aria-hidden','true');
  longSwitch.append(track);
  longSwitch.onclick=()=>{
    longPreview=!longPreview;
    longSwitch.setAttribute('aria-checked',String(longPreview));
    // 复用当前视图，只更新示例数据与排版。背景、滚动位置和菜单均不重建。
    state.stopCounters?.();
    current.create(current.selected,longPreview,state);
    for(const {element,value} of state.counters||[])setDigits(element,value);
    state.counters=null;
    size();
  };
  options.append(longSwitch);
  toggle.setAttribute('aria-expanded','true');
  debugPanel.classList.add('open');
  options.hidden=false;
  (options.querySelector('[aria-pressed=true]') || longSwitch).focus({preventScroll:true});
}
toggle.onclick=()=>options.hidden?openScenes():closeScenes();
debugPanel.addEventListener('click',e=>{
  // 点气泡外空白处也重播当前页，保留本次预览选择。
  if (e.target===debugPanel && !options.hidden) show(active);
});
debugPanel.addEventListener('focusout',e=>{
  if(e.relatedTarget && !debugPanel.contains(e.relatedTarget)) closeScenes({restoreFocus:false});
});

// 新图准备期间保留当前页。快速连续滑动只提交最后一次选择，避免过期页面回闪。
let pending=null;
async function show(index,direction=0) {
  closeScenes({replacingPage:true});
  const item=pages[index];
  const next=item.create(item.selected,longPreview);
  const request={index,kind:next.kind};
  pending=request;
  await preparePageImages(next.page);
  if(pending!==request)return;
  pending=null;
  const old=state?.page;
  active=index;
  debugPanel.hidden=next.kind==='cover';
  const journey=next.kind==='journey';
  root.dataset.page=next.kind;
  $('.next').hidden=next.kind==='cover'||next.kind==='station'||next.kind==='personality';
  const [name,color]=pageInfo[next.kind];
  document.title=(next.title||name)+' · 2026 年度充电报告';
  $('meta[name=theme-color]').content=next.themeColor||color;
  if(next.page.dataset.season) root.dataset.season=next.page.dataset.season;
  else delete root.dataset.season;
  if(next.kind==='rhythm')root.dataset.period=next.page.dataset.period;
  else delete root.dataset.period;
  state=next;
  state.start=clock;
  mount.append(next.page);
  size();
  if(journey) journeyMotion(next.stage,reduce);
  startCounters(next);
  enterPage(next.page,old,direction);
  startLoop();
}
function change(direction) {
  const current=pending||state;
  if (!current || current.kind==='cover' || document.querySelector('.p9-dialog[open]') ||
      (direction>0 && (current.kind==='personality'||current.kind==='station'))) return;
  show((pending?.index??active)+direction,direction);
}

$('.next').onclick = () => change(1);
root.addEventListener('pointerdown',e=>{
  if (!state || state.kind==='cover' || document.querySelector('.p9-dialog[open]') || !options.hidden || e.target.closest('button, a, .scene-debug') || !e.isPrimary) return;
  // 长卡片交给浏览器原生滚动，触屏返回手势由卡片判断起点。
  if(state.kind==='personality'&&(e.pointerType==='touch'||state.scroller.scrollTop>0))return;
  pointer = {x:e.clientX,y:e.clientY};
  root.setPointerCapture?.(e.pointerId);
});
root.addEventListener('pointercancel',()=>pointer=null);
root.addEventListener('pointerup',e=>{
  if (!pointer || !e.isPrimary) return;
  const x = e.clientX-pointer.x, y = e.clientY-pointer.y;
  pointer = null;
  if (abs(y)>34 && abs(y)>abs(x)) change(y<0?1:-1);
});
document.addEventListener('keydown',e=>{
  if (!state||state.kind==='cover'||document.querySelector('.p9-dialog[open]')) return;
  if (!options.hidden) {
    if (e.key==='Escape') closeScenes();
    if (pages[active].renderOptions) return;
    if (e.key==='ArrowUp' || e.key==='ArrowDown') {
      e.preventDefault();
      const items=Array.from(options.querySelectorAll('button:enabled'));
      const offset=e.key==='ArrowUp'?-1:1;
      items[(items.indexOf(document.activeElement)+offset+items.length)%items.length].focus();
    }
    return;
  }
  if(state?.kind==='personality'&&state.scroller.contains(e.target)&&
     state.scroller.scrollHeight>state.scroller.clientHeight)return;
  if (e.key==='ArrowUp') change(1);
  if (e.key==='ArrowDown') change(-1);
});


return {...{"groups": ["fonts", "carbon", "companion", "total", "station", "monthly", "highlight", "member", "rhythm", "personality"], "sizes": {"fonts": 2895555, "carbon": 1841590, "companion": 1075238, "total": 375703, "station": 508488, "monthly": 2097584, "highlight": 331788, "member": 3072311, "rhythm": 1246915, "personality": 3489335}, "total": 146},start:()=>show(active),replay:()=>show(firstReport,1),resize:sizeReport};
};
