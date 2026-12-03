/* V26.10 · Chế độ xuyên thấu (X-ray) toàn tòa nhà.
   Vỏ công trình (tường, vách BTCT, sàn, dầm, cột, trần, móng, kính, cửa) mờ đi; bên trong giữ nguyên độ đặc:
   nội thất, người, thang máy, cầu thang, thiết bị vệ sinh, thiết bị kỹ thuật, MEP, biển phòng.
   Bật/tắt: nút "◌ Xuyên thấu" trên thanh công cụ hoặc phím X. Độ mờ chỉnh bằng thanh trượt hiện khi bật. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof objects==='undefined')return;
const KEY='AVC_xray26';const SHELL=new Set(['wall','rcwall','slab','beam','column','ceiling','foundation','glass','door']);
let cfg={on:false,opacity:.14};try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const saved=new Map();// material -> {opacity,transparent,depthWrite}
function shellMats(){const set=new Set();
 for(const m of objects){if(!SHELL.has(m.userData.cat)||!m.material)continue;(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>set.add(x));}
 // khuôn cửa của các module khác cũng mờ theo cửa
 scene.traverse(o=>{if(o.isMesh&&o.userData&&o.userData.cat==='doorTrim'&&o.material)set.add(o.material);});
 return set;}
function restore(){for(const [m,v] of saved){m.opacity=v.opacity;m.transparent=v.transparent;m.depthWrite=v.depthWrite;m.needsUpdate=true;}saved.clear();}
function apply(){
 if(!cfg.on){if(saved.size){restore();needsRender=true;}return;}
 for(const m of shellMats()){if(!saved.has(m))saved.set(m,{opacity:m.opacity,transparent:m.transparent,depthWrite:m.depthWrite});
  const base=saved.get(m),glassy=base.transparent&&base.opacity<.9,o=glassy?Math.min(base.opacity,cfg.opacity*.6):cfg.opacity;
  if(m.opacity!==o||!m.transparent||m.depthWrite){m.opacity=o;m.transparent=true;m.depthWrite=false;m.needsUpdate=true;}}
 needsRender=true;}
// Các module khác (SketchUp, kiểu render, sync) đặt lại vật liệu → áp lại sau mỗi lần sync
const previous=sync;sync=function(){if(cfg.on)restore();previous();apply();};
function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg));}catch(e){}}
function set(p){Object.assign(cfg,p);save();if(!cfg.on)restore();apply();ui();if(p.on!==undefined&&typeof toast==='function')toast(cfg.on?'Xuyên thấu: vỏ công trình mờ, thấy toàn bộ bên trong.':'Đã tắt xuyên thấu.');}
let btn,box;
function ui(){if(btn)btn.classList.toggle('active',cfg.on);if(box){box.style.display=cfg.on?'flex':'none';box.querySelector('input').value=Math.round(cfg.opacity*100);box.querySelector('b').textContent=Math.round(cfg.opacity*100)+'%';}}
function mount(){const bar=document.querySelector('.sceneQuickTools');if(!bar){setTimeout(mount,400);return;}
 btn=document.createElement('button');btn.type='button';btn.id='toggleXray26';btn.title='Xuyên thấu toàn tòa nhà (phím X)';btn.innerHTML='<span aria-hidden="true">◌</span><span>Xuyên thấu</span>';btn.onclick=()=>set({on:!cfg.on});bar.append(btn);
 box=document.createElement('div');box.id='xray26Opacity';box.title='Độ đặc của vỏ công trình';
 box.style.cssText='display:none;align-items:center;gap:6px;padding:4px 10px;margin-top:6px;border-radius:10px;background:rgba(14,30,40,.82);color:#d8e6ee;font:12px system-ui;width:max-content';
 box.innerHTML='Độ đặc vỏ <input type="range" min="3" max="60" step="1" style="width:110px"> <b></b>';
 box.querySelector('input').oninput=e=>set({opacity:+e.target.value/100});
 bar.parentElement.insertBefore(box,bar.nextSibling);ui();}
mount();
document.addEventListener('keydown',e=>{if((e.key!=='x'&&e.key!=='X')||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;set({on:!cfg.on});});
window.AVC_XRAY26={config:cfg,set,apply};
if(cfg.on)setTimeout(apply,0);
})();
