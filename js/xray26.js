/* V26.10.1 · thêm mặt dựng SketchUp "theo bản vẽ" và ẩn nét viền của vỏ khi xuyên thấu.
   V26.10 · Chế độ xuyên thấu (X-ray) toàn tòa nhà.
   Vỏ công trình (tường, vách BTCT, sàn, dầm, cột, trần, móng, kính, cửa) mờ đi; bên trong giữ nguyên độ đặc:
   nội thất, người, thang máy, cầu thang, thiết bị vệ sinh, thiết bị kỹ thuật, MEP, biển phòng.
   Bật/tắt: nút "◌ Xuyên thấu" trên thanh công cụ hoặc phím X. Độ mờ chỉnh bằng thanh trượt hiện khi bật. */
(function(){'use strict';
if(typeof THREE==='undefined'||typeof objects==='undefined')return;
const KEY='AVC_xray26';const SHELL=new Set(['wall','rcwall','slab','beam','column','ceiling','foundation','glass','door']);
let cfg={on:false,opacity:.14};try{Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'));}catch(e){}
const saved=new Map();// material -> {opacity,transparent,depthWrite}
const hiddenEdges=new Map();// edge group -> visible trước đó
let targets=null;
function isShell(o){const u=o.userData||{};return SHELL.has(u.cat)||u.cat==='facade26'||!!u.su26Facade||u.cat==='doorTrim';}
// Danh sách vỏ: cấu kiện trong objects + mặt dựng SketchUp "theo bản vẽ" + khuôn cửa (không nằm trong objects)
function collect(){const list=[];for(const m of objects)if(isShell(m))list.push(m);
 scene.traverse(o=>{if(o.isMesh&&(o.userData?.cat==='facade26'||o.userData?.su26Facade||o.userData?.cat==='doorTrim'))list.push(o);});
 return list;}
function restore(){for(const [m,v] of saved){m.opacity=v.opacity;m.transparent=v.transparent;m.depthWrite=v.depthWrite;m.needsUpdate=true;}saved.clear();
 for(const [g,v] of hiddenEdges)g.visible=v;hiddenEdges.clear();}
function fade(mat){if(!mat)return;if(!saved.has(mat))saved.set(mat,{opacity:mat.opacity,transparent:mat.transparent,depthWrite:mat.depthWrite});
 const base=saved.get(mat),glassy=base.transparent&&base.opacity<.9,o=glassy?Math.min(base.opacity,cfg.opacity*.6):cfg.opacity;
 if(mat.opacity!==o||!mat.transparent||mat.depthWrite){mat.opacity=o;mat.transparent=true;mat.depthWrite=false;mat.needsUpdate=true;return true;}return false;}
function apply(){
 if(!cfg.on){if(saved.size||hiddenEdges.size){restore();needsRender=true;}return;}
 if(!targets)targets=collect();let changed=false;
 for(const m of targets){(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{if(fade(x))changed=true;});
  // nét viền SketchUp của vỏ: ẩn, nếu không tường vẫn hiện thành khung đen dày đặc
  const eg=m.userData._su26Edges;if(eg&&eg.visible){if(!hiddenEdges.has(eg))hiddenEdges.set(eg,true);eg.visible=false;changed=true;}
  for(const c of m.children)if(c.isLineSegments&&c.userData?.su26==='facadeEdge'&&c.visible){if(!hiddenEdges.has(c))hiddenEdges.set(c,true);c.visible=false;changed=true;}}
 if(changed)needsRender=true;}
// Kiểu SketchUp / render đổi vật liệu hoặc bật lại nét ngoài sync → kiểm tra lại định kỳ khi đang bật
let tick=0;setInterval(()=>{if(cfg.on&&document.visibilityState!=='hidden'){if(++tick%5===0)targets=null;apply();}},900);
// Các module khác (SketchUp, kiểu render, sync) đặt lại vật liệu → áp lại sau mỗi lần sync
const previous=sync;sync=function(){if(cfg.on)restore();previous();targets=null;apply();};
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
