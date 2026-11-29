/* V26.3 · Hoàn thiện phần làm được không cần bản vẽ mới:
   1) Camera đang nằm trong thân cột → đặt sát mặt cột gần nhất (gắn nổi), ghi nhật ký thay đổi.
   2) Phân loại kết quả quét giao nhau: tách "Đáng xem" khỏi chồng bao cùng hệ / lỗ chừa / chạm mặt.
   3) Quét "Đáng xem" toàn nhà theo từng tầng, gộp điểm lặp theo tầng, xuất CSV (mở bằng Excel).
   Không đổi tuyến ống, cao độ hay thiết bị khác khi chưa có bản vẽ. */
(function(){'use strict';
if(typeof MEP==='undefined'||typeof CO==='undefined'||typeof coReviewNow!=='function')return;
const R={changes:[],version:'V26.3'};window.AVC_REVIEW26=R;

/* ---------- 1. Camera gắn mặt cột ---------- */
function boxOf(o){o.updateWorldMatrix(true,true);return new THREE.Box3().setFromObject(o);}
function fixCameras(){const cols=objects.filter(m=>m.userData.cat==='column');const colBoxes=cols.map(m=>({m,b:boxOf(m),lv:m.userData.level}));
 for(const r of MEP.records){if(r.layer!=='camera'||!r.group)continue;const cb=boxOf(r.group);if(cb.isEmpty())continue;
  for(const c of colBoxes){if(c.lv!==r.level)continue;const b=c.b;if(!cb.intersectsBox(b))continue;
   const ox=Math.min(cb.max.x,b.max.x)-Math.max(cb.min.x,b.min.x),oz=Math.min(cb.max.z,b.max.z)-Math.max(cb.min.z,b.min.z),oy=Math.min(cb.max.y,b.max.y)-Math.max(cb.min.y,b.min.y);
   if(ox<.01||oz<.01||oy<.01)continue;
   // đẩy ra mặt cột gần tâm camera nhất, thêm khe 10 mm
   const cc=cb.getCenter(new THREE.Vector3()),opts=[{d:new THREE.Vector3(b.max.x-cb.min.x+.01,0,0)},{d:new THREE.Vector3(b.min.x-cb.max.x-.01,0,0)},{d:new THREE.Vector3(0,0,b.max.z-cb.min.z+.01)},{d:new THREE.Vector3(0,0,b.min.z-cb.max.z-.01)}];
   const toC=new THREE.Vector3(11.8-cc.x,0,10.3-cc.z),inward=opts.filter(o=>o.d.dot(toC)>0&&o.d.length()<=.9).sort((p,q)=>p.d.length()-q.d.length()),best=(inward[0]||opts.sort((p,q)=>p.d.length()-q.d.length())[0]).d;if(best.length()>.9)continue;
   for(const ch of r.group.children)ch.position.add(best);
   const before=r.pos.slice();r.pos=[r.pos[0]+best.x,r.pos[1],r.pos[2]+best.z];
   r.note=(r.note?r.note+' ':'')+'V26.3: dời '+Math.round(best.length()*1000)+' mm ra mặt '+(c.m.userData.name||'cột')+' (gắn nổi), trước đó nằm trong thân cột.';
   R.changes.push({id:r.id,field:'pos',before,after:r.pos.slice(),reason:'Camera nằm trong thân cột → gắn nổi trên mặt cột',column:c.m.userData.name});break;}}
 if(typeof needsRender!=='undefined')needsRender=true;}
fixCameras();
// Camera treo trần chạm đáy dầm → hạ xuống sát đáy dầm (gắn dưới dầm), không dời theo mặt bằng.
function cameraUnderBeams(){const beams=objects.filter(m=>m.userData.cat==='beam').map(m=>({m,b:boxOf(m),lv:m.userData.level}));
 for(const r of MEP.records){if(r.layer!=='camera'||!r.group)continue;const cb=boxOf(r.group);if(cb.isEmpty())continue;
  for(const c of beams){if(c.lv!==r.level)continue;const b=c.b;if(!cb.intersectsBox(b))continue;
   const ox=Math.min(cb.max.x,b.max.x)-Math.max(cb.min.x,b.min.x),oz=Math.min(cb.max.z,b.max.z)-Math.max(cb.min.z,b.min.z);if(ox<.01||oz<.01)continue;
   const dy=b.min.y-cb.max.y-.01;if(dy>=0||dy<-.5)continue;for(const ch of r.group.children)ch.position.y+=dy;const before=r.pos.slice();r.pos=[r.pos[0],r.pos[1]+dy,r.pos[2]];
   r.note=(r.note?r.note+' ':'')+'V26.3: hạ '+Math.round(-dy*1000)+' mm xuống dưới đáy '+(c.m.userData.name||'dầm')+'.';
   R.changes.push({id:r.id,field:'pos',before,after:r.pos.slice(),reason:'Camera chạm dầm → gắn dưới đáy dầm',beam:c.m.userData.name});break;}}}
cameraUnderBeams();

/* ---------- 2. Phân loại kết quả ---------- */
const stype=n=>/Dầm/.test(n)?'beam':/Cột|^C\d/.test(n)?'column':/sàn/i.test(n)?'slab':/Tường|Vách/.test(n)?'wall':'other';
const depthOf=c=>Math.min(...(c.depth||[]).filter(v=>v>0).concat([9]));
const SYS={electric:'Điện',elv:'Điện nhẹ',bms:'BMS',water:'Cấp thoát nước',hvac:'Điều hòa',fire:'PCCC',structure:'Kết cấu'};
function classify(c){const a=CO.ownerMap.get(c.a),b=CO.ownerMap.get(c.b);if(!a||!b)return {cls:'other',label:'Khác'};const d=depthOf(c);
 const st=a.domain==='structure'?a:b.domain==='structure'?b:null,m=st===a?b:a;
 if(c.kind==='penetration')return {cls:'sleeve',label:'Xuyên sàn · lỗ chừa / ống lồng'};
 if(c.kind==='contact')return {cls:'contact',label:'Chạm mặt'};
 if(st){const t=stype(st.name||'');if((t==='beam'||t==='column')&&d>.05)return {cls:'review',sev:d>.15?'Cao':'Trung bình',label:'MEP xuyên '+(t==='beam'?'dầm':'cột'),st:t};
  if(t==='wall')return {cls:'sleeve',label:'Xuyên tường · lỗ chờ'};if(t==='slab')return {cls:'sleeve',label:'Xuyên sàn · lỗ chừa / ống lồng'};return {cls:'minor',label:'Sát kết cấu < 5 cm'};}
 if(a.system===b.system)return {cls:'same',label:'Cùng hệ · co/tê/đi song song'};
 if(d>.1)return {cls:'review',sev:'Cao',label:'Khác hệ chồng > 10 cm'};
 if(d>.03)return {cls:'minor',label:'Khác hệ chồng 3–10 cm · kiểm khi có bản vẽ triển khai'};
 return {cls:'minor',label:'Khác hệ sát nhau < 3 cm'};}
R.classify=classify;
CO.triage=CO.triage||'review';
const origRender=coRenderResults;
coRenderResults=function(){if(!CO.report)return origRender();
 const full=CO.report.results;full.forEach(c=>{if(!c.triage)c.triage=classify(c);});
 const counts={};for(const c of full)counts[c.triage.cls]=(counts[c.triage.cls]||0)+1;
 if(CO.triage==='review'){CO.report.results=full.filter(c=>c.triage.cls==='review').sort((p,q)=>(p.triage.sev==='Cao'?0:1)-(q.triage.sev==='Cao'?0:1)||depthOf(q)-depthOf(p));try{origRender();}finally{CO.report.results=full;}}else origRender();
 renderBar(counts,full.length);
 $('coResults').querySelectorAll('[data-clash]').forEach(btn=>{const c=full.find(x=>x.id===btn.dataset.clash);if(!c||btn.querySelector('.r26Tag'))return;const t=document.createElement('span');t.className='r26Tag r26-'+c.triage.cls+(c.triage.sev==='Cao'?' r26-high':'');t.textContent=(c.triage.sev?c.triage.sev+' · ':'')+c.triage.label;btn.prepend(t);});};
let bar=null;
function renderBar(counts,total){if(!bar){bar=document.createElement('div');bar.className='r26Bar';const host=$('coSummary');host.parentNode.insertBefore(bar,host);}
 bar.innerHTML='<div class="r26Seg"><button data-r26="review" class="'+(CO.triage==='review'?'active':'')+'">Đáng xem <b>'+(counts.review||0)+'</b></button><button data-r26="all" class="'+(CO.triage!=='review'?'active':'')+'">Tất cả <b>'+total+'</b></button></div>'+
 '<p>Đã tách riêng: cùng hệ '+(counts.same||0)+' · lỗ chừa / xuyên '+(counts.sleeve||0)+' · chạm mặt '+(counts.contact||0)+' · sát &lt; 3–5 cm '+(counts.minor||0)+'. Nhóm "Đáng xem" là MEP xuyên dầm/cột &gt; 5 cm và hai hệ khác nhau chồng &gt; 10 cm.</p>'+
 '<button id="r26All" class="wide">Quét "Đáng xem" toàn nhà &amp; xuất CSV</button>'+(R.changes.length?'<small>Đã tự gắn '+R.changes.filter(c=>c.field==='pos').length+' camera ra mặt cột (V26.3).</small>':'');
 bar.querySelectorAll('[data-r26]').forEach(b=>b.onclick=()=>{CO.triage=b.dataset.r26;CO.rowLimit=50;coRenderResults();});
 $('r26All').onclick=scanAll;}

/* ---------- 3. Quét toàn nhà theo tầng ---------- */
function rowFor(c,f){const a=CO.ownerMap.get(c.a),b=CO.ownerMap.get(c.b);return {tang:LEVELS[f].name,muc:c.triage.sev||'',loai:c.triage.label,a:a.name,heA:SYS[a.system]||a.system,b:b.name,heB:SYS[b.system]||b.system,sau:Math.round(depthOf(c)*1000),x:c.center[0].toFixed(2),y:c.center[1].toFixed(2),z:c.center[2].toFixed(2),
 key:[a.name,b.name].map(n=>n.replace(/[·\-]?\s*(T|Tầng\s*)\d+\b.*$/i,'').replace(/T\d{2}/g,'T##').trim()).sort().join(' | ')+' @'+Math.round(c.center[0]*2)/2+','+Math.round(c.center[2]*2)/2};}
function scanAll(){const btn=$('r26All');if(btn.disabled)return;btn.disabled=true;const keep={floor:state.floor};const rows=[],seen=new Set();let f=0;
 const step=()=>{if(f>=LEVELS.length){done();return;}btn.textContent='Đang quét '+LEVELS[f].name+' ('+(f+1)+'/'+LEVELS.length+')…';
  try{focusFloor(f);coOpenAll();coReviewNow();for(const c of CO.report.results){if(seen.has(c.key))continue;seen.add(c.key);if(!c.triage)c.triage=classify(c);if(c.triage.cls==='review')rows.push(rowFor(c,f));}}catch(e){console.warn('review26',e);}
  f++;setTimeout(step,30);};
 const done=()=>{const rep={};for(const r of rows)rep[r.key]=(rep[r.key]||0)+1;rows.forEach(r=>r.lap=rep[r.key]);rows.sort((p,q)=>(p.muc==='Cao'?0:1)-(q.muc==='Cao'?0:1)||q.lap-p.lap||q.sau-p.sau);
  const head=['STT','Mức','Tầng','Loại','Cấu kiện A','Hệ A','Cấu kiện B','Hệ B','Độ sâu bao (mm)','X (m)','Cao độ Y (m)','Z (m)','Số tầng lặp'];
  const esc=v=>'"'+String(v).replace(/"/g,'""')+'"';const csv='﻿'+[head.map(esc).join(','),...rows.map((r,i)=>[i+1,r.muc,r.tang,r.loai,r.a,r.heA,r.b,r.heB,r.sau,r.x,r.y,r.z,r.lap].map(esc).join(','))].join('\r\n');
  R.lastScan=rows;try{coDownload('AVuong_xung_dot_dang_xem_V26.3.csv',csv,'text/csv;charset=utf-8');}catch(e){}
  focusFloor(keep.floor);btn.disabled=false;btn.textContent='Quét "Đáng xem" toàn nhà & xuất CSV';toast(rows.length+' điểm đáng xem trên '+LEVELS.length+' cao độ · đã xuất CSV.');};
 step();}
R.scanAll=scanAll;
const stats=AVC.getStats;if(stats)AVC.getStats=()=>({...stats(),review26:{cameraMounts:R.changes.length}});
})();
