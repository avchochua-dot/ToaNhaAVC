/* V14 display controls do not alter the physical wall/pipe checks. */
'use strict';
WP.showConcealed=false;
const wp14Checks=document.createElement('div');wp14Checks.className='wp14Controls';wp14Checks.innerHTML='<label class="check"><input id="wpConcealed" type="checkbox">Hiện ống âm tường</label><p class="wpCaution">Mặc định chỉ thấy đầu chờ, van và đoạn nối ra thiết bị. Bật để xem tuyến trong tường mờ hoặc mặt cắt.</p><div class="grid2"><button id="wpWallView">Tường &amp; đầu chờ WC</button><button id="wpMountAudit">Kiểm tra ống trong tường</button></div>';
$('wpLayerChecks').before(wp14Checks);
function wp14ApplyView(){
 const active=MEP.active&&!V2.detail;
 for(const r of MEP.records){
  if(!r.installation14||r.shape!=='route')continue;
  for(const m of r.group.children)if(m.isMesh)m.visible=WP.showConcealed||m.userData.installation14!=='concealed';
  if(r.group.visible&&!r.group.children.some(m=>m.visible))r.group.visible=false;
 }
 if(!WP.showConcealed)for(const list of [WP.boldMeshes,WP.flowMarks])for(const g of list){const r=MEP.byId.get(g.userData.recordId);if(r?.hasConcealed14)g.visible=false;}
 if(active&&MEP.context==='ghost')for(const h of PLUMBING14.hosts){h.mesh.material.transparent=true;h.mesh.material.opacity=WP.showConcealed?.24:.42;h.mesh.material.depthWrite=false;}
 if(MEP.labelGroup)for(const s of MEP.labelGroup.children){const r=MEP.byId.get(s.userData.recordId);if(r&&!r.group.visible)s.visible=false;}
 if(MEP.highlight&&MEP.selected?.water&&!MEP.selected.group.visible)MEP.highlight.visible=false;
 const seen=MEP.records.filter(r=>r.water&&r.group.visible);if($('wpStatus'))$('wpStatus').textContent=(state.floor<0?'Toàn nhà':LEVELS[state.floor].name)+' · '+seen.length+' phần tử hiện · '+(WP.showConcealed?'Đang xem cả ống âm tường':'Đã ẩn ống âm tường');mepList();
 if($('wpConcealed'))$('wpConcealed').checked=WP.showConcealed;needsRender=true;
}
const wp14Sync=sync;sync=function(){wp14Sync();wp14ApplyView();};
$('wpConcealed').onchange=e=>{WP.showConcealed=e.target.checked;sync();};
$('wpWallView').onclick=()=>{WP.showConcealed=false;WP.showSymbols=true;$('wpSymbols').checked=true;MEP.context='ghost';state.categories.wall=true;state.categories.door=true;wpOpen(false);const lv=state.floor>=1&&state.floor<=12?state.floor:3;wpView(lv,[6.5,LEVELS[lv].z+1.1,19.4],17);sync();};
const wp14Focus=wpFocus;wpFocus=function(r){if(r?.hasConcealed14)WP.showConcealed=true;wp14Focus(r);};
function wp14OpenRecord(id){const r=MEP.byId.get(id);if(!r)return;document.querySelector('#erDialog')?.close();if(r.hasConcealed14){WP.showConcealed=true;$('wpConcealed').checked=true;}wpFocus(r);sync();}
$('wpMountAudit').onclick=()=>{
 const rows=PLUMBING14.hosting.filter(p=>p.installation==='concealed'&&mepAllowed(MEP.byId.get(p.route))),bad=rows.filter(p=>!p.valid),ids=[...new Set(rows.map(p=>p.route))];
 erShowDialog('Ống âm tường · kiểm tra vị trí','<p>'+rows.length+' đoạn thẳng / co trong phạm vi đang chọn được kiểm tra theo cả đường kính với khối tường. '+bad.length+' đoạn chưa đạt. Việc ẩn / hiện không làm thay đổi kết quả.</p><div class="wpTableWrap"><table><thead><tr><th>Tuyến</th><th>Tường đỡ</th><th>Kết quả</th></tr></thead><tbody>'+ids.map(id=>{const r=MEP.byId.get(id),parts=rows.filter(p=>p.route===id);return '<tr><td><button data-wp14-record="'+id+'">'+mepEscape(r.name)+'</button></td><td>'+[...new Set(parts.flatMap(p=>p.hostIds))].map(mepEscape).join('<br>')+'</td><td>'+(parts.every(p=>p.valid)?'Nằm trong tường':'Cần đối chiếu')+'</td></tr>';}).join('')+'</tbody></table></div><p>Phần chuyển từ trục / HKT vào tường và đầu nối ngoài tường được phân loại riêng. Tường số hóa, chiều dày biểu diễn 150 mm vẫn cần chốt với bản kiến trúc khi triển khai.</p>'+wpSourceButtons(['W17','W18','W19','W25']));
 document.querySelectorAll('[data-wp14-record]').forEach(b=>b.onclick=()=>wp14OpenRecord(b.dataset.wp14Record));
};
const wp14Select=mepSelect;mepSelect=function(r,f=false){wp14Select(r,f);if(!r?.water)return;if(r.mount14)$('mepInspector').insertAdjacentHTML('beforeend','<p class="wpCaution">Lắp tại '+mepEscape(r.mount14.room)+' · mặt tường '+r.mount14.side+'.</p>');if(r.installation14)$('mepInspector').insertAdjacentHTML('beforeend','<p class="wpCaution">'+({concealed:'Ống âm trong tường, tới đầu chờ mặt tường.',exposed:'Đoạn nối ngắn từ van / đầu chờ tới thiết bị.',mixed:'Nhánh chính theo tường; đoạn chuyển từ HKT được ghi riêng.',terminal:'Đầu chờ / van tại mặt tường.'}[r.installation14]||r.installation14)+'</p>');};
const wp14Reset=reset;reset=function(){WP.showConcealed=false;wp14Reset();$('wpConcealed').checked=false;sync();};$('reset').onclick=reset;
const wp14Needs=$('wpNeeds').onclick;$('wpNeeds').onclick=()=>{wp14Needs();document.querySelector('#erDialog .scopeBody')?.insertAdjacentHTML('beforeend','<h3>V14 · Định vị tường khu vệ sinh</h3><p>Đã sửa tuyến âm theo khối tường, các đoạn lộ được tách riêng. Tường WC bổ sung, XY và chiều dày 150 mm là số hóa / biểu diễn, cần đối chiếu chi tiết kiến trúc. Không dùng việc nằm trong tường để kết luận được phép đục cột / vách.</p>'+wpSourceButtons(['W10','W14','W15','W17','W18','W19','W25']));};
Object.assign(window.AVC,{version:'V14',PLUMBING14,wp14ApplyView,wp14OpenRecord,sync:()=>sync(),reset:()=>reset(),mepSelect:(r,f)=>mepSelect(r,f)});sync();
