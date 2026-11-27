/* V19: whole-building equipment lookup. The index reads existing records only. */
(function(){'use strict';
const PAGE_SIZE=40,systems={electric:'Điện',elv:'Điện nhẹ',bms:'BMS',water:'Cấp thoát nước',hvac:'Điều hòa & thông gió',fire:'PCCC'};
const S={query:'',system:'all',level:'all',kind:'equipment',limit:PAGE_SIZE,selected:null};
function normalize(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().replace(/[₀-₉]/g,c=>String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c))).replace(/\bt(?:ang)?\s*(\d{1,2})\b/g,'tang $1').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');}
function floorName(r){return LEVELS[r.level]?.name||'Liên tầng / toàn tuyến';}
function isEquipment(r){return !['route','fitting13','pending12','channel12','hvacCoupling','hvacJunction','hvacBoundary','hvacBase','hvacSupport','hvacAccess','fireJunction','fireSupport'].includes(r.shape)&&!['hvacSupports','fireSupports'].includes(r.layer);}
const aliases={camera:'camera cctv may quay',wifi:'wifi wi fi access point ap',basinSymbol:'lavabo chau rua bon rua',toiletSymbol:'bon cau xi bet',urinal12:'bon tieu',horizontalTank12:'bon nuoc inox',sprinkler:'sprinkler dau phun chua chay',fireDetector:'dau bao chay',firePump:'bom chua chay pccc',fireCabinet:'tu chua chay hop chua chay',fireSign:'exit den su co thoat hiem',hvacOutdoor:'dan nong cuc nong dieu hoa', 'hvac-cassette':'dan lanh dieu hoa am tran cassette','hvac-ducted':'dan lanh dieu hoa noi ong gio','hvac-wall':'dan lanh dieu hoa treo tuong'};
const index=MEP.records.map((r,order)=>{const system=MEP_LAYERS[r.layer]?.[2]||'',name=normalize(r.name),id=normalize(r.id),tag=normalize(r.sourceTag),location=[r.room,r.zone,r.location,r.systemKey].filter(v=>typeof v==='string').join(' '),text=normalize([r.id,r.sourceTag,r.name,r.spec,location,floorName(r),aliases[r.shape],...(r.refs||[])].filter(Boolean).join(' '));return {r,order,system,name,id,tag,text,equipment:isEquipment(r)};});
function find(query='',options={}){
 const q=normalize(query),floorMatch=q.match(/(?:^| )tang (\d{1,2})(?: |$)/),tokens=q.split(' ').filter(Boolean),system=options.system||'all',level=String(options.level??'all'),kind=options.kind||'equipment';
 const rows=[];for(const entry of index){if(system!=='all'&&entry.system!==system||level!=='all'&&String(entry.r.level)!==level||floorMatch&&entry.r.level!==Number(floorMatch[1])||kind==='equipment'&&!entry.equipment)continue;
  if(!tokens.every(t=>/^\d+$/.test(t)?entry.text.split(' ').includes(t):entry.text.includes(t)))continue;
  const rank=!q?0:entry.id===q||entry.tag===q?0:entry.name===q?1:entry.name.startsWith(q)?2:entry.name.includes(q)?3:entry.text.includes(q)?4:5;
  rows.push({entry,rank});}
 rows.sort((a,b)=>a.rank-b.rank||Number(b.entry.equipment)-Number(a.entry.equipment)||a.entry.r.level-b.entry.r.level||a.entry.order-b.entry.order);
 return rows.map(x=>x.entry.r);
}
const launcher=document.createElement('button');launcher.id='deviceSearchLaunch';launcher.type='button';launcher.className='deviceSearchLaunch';launcher.setAttribute('aria-label','Tìm thiết bị toàn công trình');launcher.title='Tìm thiết bị · Ctrl+K';launcher.innerHTML='<span aria-hidden="true">⌕</span><span class="deviceSearchLaunchText">Tìm thiết bị</span><kbd>Ctrl K</kbd>';
document.querySelector('.navContext').before(launcher);
const dialog=document.createElement('dialog');dialog.id='deviceSearchDialog';dialog.setAttribute('aria-labelledby','deviceSearchTitle');dialog.innerHTML=`<div class="deviceSearchHead"><div><h2 id="deviceSearchTitle">Tìm thiết bị trong công trình</h2><p>Nhập tên, mã hoặc thông số. Chọn kết quả để định vị trên 3D.</p></div><button id="deviceSearchClose" type="button" aria-label="Đóng tìm thiết bị">Đóng ×</button></div><div class="deviceSearchBody"><label class="deviceSearchLabel" for="deviceSearchInput">Tên hoặc mã thiết bị</label><div class="deviceSearchInputRow"><input id="deviceSearchInput" type="search" maxlength="180" autocomplete="off" spellcheck="false" placeholder="Ví dụ: bồn nước, camera tầng 3, MDB, đầu báo…" aria-describedby="deviceSearchHint"><button id="deviceSearchClear" type="button">Xóa</button></div><p id="deviceSearchHint">Tìm cả tên không dấu, trên mọi tầng và lớp đang ẩn.</p><div class="deviceSearchFilters"><label>Hệ kỹ thuật<select id="deviceSearchSystem"><option value="all">Tất cả hệ</option>${Object.entries(systems).map(([k,n])=>`<option value="${k}">${mepEscape(n)}</option>`).join('')}</select></label><label>Tầng / khu vực<select id="deviceSearchLevel"><option value="all">Toàn công trình</option>${LEVELS.map((l,i)=>`<option value="${i}">${mepEscape(l.name)}</option>`).join('')}<option value="-1">Liên tầng / toàn tuyến</option></select></label><label>Phạm vi tìm<select id="deviceSearchKind"><option value="equipment">Thiết bị</option><option value="all">Thiết bị, tuyến & đầu nối</option></select></label></div><p id="deviceSearchCount" role="status" aria-live="polite" aria-atomic="true"></p><div id="deviceSearchResults" aria-label="Kết quả tìm thiết bị"></div><button id="deviceSearchMore" type="button" class="wide">Xem thêm kết quả</button></div><div class="deviceSearchFoot">Vị trí, thông số và trạng thái đối chiếu lấy từ dữ liệu hiện có của mô hình.</div>`;
document.body.append(dialog);
function render(){
 const rows=find(S.query,S),shown=rows.slice(0,S.limit);$('deviceSearchClear').disabled=!S.query;
 $('deviceSearchCount').textContent=rows.length?`${rows.length.toLocaleString('vi')} kết quả · đang hiện ${shown.length.toLocaleString('vi')}`:'Không tìm thấy thiết bị phù hợp. Thử tên khác hoặc chọn “Thiết bị, tuyến & đầu nối”.';
 $('deviceSearchResults').replaceChildren();
 for(const r of shown){const b=document.createElement('button');b.type='button';b.className='deviceSearchResult';b.dataset.deviceId=r.id;const layer=MEP_LAYERS[r.layer],meta=[r.id,floorName(r),systems[layer?.[2]],r.room].filter(Boolean).join(' · ');b.innerHTML=`<span class="deviceSearchResultTop"><b>${mepEscape(r.name)}</b><span>${window.AVC.walkTour?.active?'Đi tới thiết bị':'Định vị 3D'}</span></span><small>${mepEscape(meta)}</small><p>${mepEscape(r.spec||'Chưa có thông số riêng; xem hồ sơ nguồn.')}</p><span class="deviceSearchStatus">${mepEscape(r.status||'Chưa xác nhận')} ${r.logicalOnly?'· Ký hiệu / quan hệ chờ đối chiếu':''}</span>`;b.onclick=()=>locate(r.id);$('deviceSearchResults').append(b);}
 $('deviceSearchMore').hidden=rows.length<=S.limit;
}
function open(){if(!dialog.open)dialog.showModal();render();$('deviceSearchInput').focus();}
function locate(id){
 const r=MEP.byId.get(id);if(!r)return false;
 if(window.AVC.walkTour?.active)return window.AVC.walkTour.walkToRecord(r);
 const system=MEP_LAYERS[r.layer]?.[2];if(!system)return false;
 window.AVC.switchWorkspace('model');window.AVC.setAutoRotate(false);if(V2.detail)closeAssembly();clearMeasure();
 // Clear view restrictions that could otherwise conceal a valid search result.
 state.cut='none';state.explode=0;state.below=false;state.plan=false;$('explodeRange').value=0;$('below').checked=false;
 mepMode(system,false);MEP.systems[system]=true;MEP.groups[r.layer]=true;MEP.context='ghost';CO.preset='all';coRelease(false);
 if(r.water){WP.showSymbols=true;WP.family='all';if(r.hasConcealed14)WP.showConcealed=true;$('wpSymbols').checked=true;}
 if(r.hvac){HVAC.selectedSystem='all';if(r.logicalOnly)HVAC.showLogical=true;if(['hvacSupport','hvacAccess'].includes(r.shape))HVAC.showSupports=true;if(r.hasConcealedHVAC)HVAC.showConcealed=true;}
 if(r.fire17){FIRE.family='all';if(r.logicalOnly)FIRE.showLogical=true;}
 state.floor=r.level>=0?r.level:-1;sync();
 document.body.classList.remove('rightClosed');$('collapseRight').textContent='»';
 if(dialog.open)dialog.close();mepSelect(r,true);
 // Existing disciplinary inspectors supply the full specification and source links.
 const box=new THREE.Box3().setFromObject(r.group);if(!box.isEmpty()&&MEP.highlight){MEP.highlight.material.color.set(0xffd166);MEP.highlight.material.depthTest=false;MEP.highlight.renderOrder=1000;}
 $('mepInspector').insertAdjacentHTML('afterbegin',`<p class="deviceLocatedNotice" role="status">Đã định vị · ${mepEscape(floorName(r))}${r.room?' · '+mepEscape(r.room):''}</p>`);
 if(r.logicalOnly||r.physical===false)$('mepInspector').insertAdjacentHTML('beforeend','<p class="deviceLocatedPending">Vị trí này là ký hiệu hoặc quan hệ chờ xác nhận trong mô hình; xem hồ sơ nguồn để đối chiếu.</p>');
 window.AVC.activateInspector('lookup');openGroup($('mepInspect'));$('mepInspect').scrollIntoView({block:'nearest'});resize();updateCamera();needsRender=true;S.selected=id;
 if(innerWidth<801){document.body.classList.add('leftClosed');$('collapseLeft').textContent='»';}
 return true;
}
function changed(){S.query=$('deviceSearchInput').value;S.system=$('deviceSearchSystem').value;S.level=$('deviceSearchLevel').value;S.kind=$('deviceSearchKind').value;S.limit=PAGE_SIZE;render();}
launcher.onclick=open;$('deviceSearchClose').onclick=()=>dialog.close();$('deviceSearchInput').oninput=changed;
for(const id of ['deviceSearchSystem','deviceSearchLevel','deviceSearchKind'])$(id).onchange=changed;
$('deviceSearchClear').onclick=()=>{$('deviceSearchInput').value='';changed();$('deviceSearchInput').focus();};
$('deviceSearchMore').onclick=()=>{S.limit+=PAGE_SIZE;render();};
$('deviceSearchInput').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();const r=find(S.query,S)[0];if(r)locate(r.id);}});
document.addEventListener('keydown',e=>{if(e.isComposing)return;const editing=e.target?.closest('input,textarea,select,[contenteditable="true"]');if((e.ctrlKey||e.metaKey)&&String(e.key).toLowerCase()==='k'){if(document.querySelector('dialog[open]')&&!dialog.open)return;e.preventDefault();open();}else if(e.key==='/'&&!editing&&!document.querySelector('dialog[open]')){e.preventDefault();open();}});
Object.assign(window.AVC,{deviceSearch:{find,locate,open,state:S,normalize,indexSize:index.length}});
})();
