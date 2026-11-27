/* V16 HVAC review UI. All actions are local viewing/export; no live controls. */
'use strict';
const hPanel=document.createElement('details');hPanel.id='hvacPanel';hPanel.innerHTML=`<summary>Điều hòa & thông gió · V16</summary><div class="content"><div class="hvLead">Điều hòa · thông gió<span>Quyển 2.9 · 48 trang · 41 bản vẽ</span></div><div class="hvChips"><button data-hv-family="all" class="active">Tất cả</button><button data-hv-family="cooling">Điều hòa</button><button data-hv-family="air">Thông gió</button></div><div class="grid2"><button id="hvWhole">Toàn hệ thống</button><button id="hvFloor">Tầng đang chọn</button><button id="hvRoof">Dàn nóng mái</button><button id="hvBasement">Thông gió hầm</button><button id="hvWC">Hút vệ sinh</button><button id="hvCoord">Phối hợp các hệ</button></div><label class="hvLabel" for="hvSystem">Nhóm dàn nóng</label><select id="hvSystem"><option value="all">Tất cả các nhóm</option>${HVAC_DATA.outdoorGroups.map(g=>'<option value="'+g.key+'">'+g.sourceTag+' · '+g.capacityKW+' kW</option>').join('')}</select><div id="hvLayerChecks">${Object.entries(MEP_LAYERS).filter(([k,v])=>v[2]==='hvac').map(([k,v])=>'<label class="check"><input type="checkbox" data-hv-layer="'+k+'" checked><i style="background:'+v[1]+'"></i>'+v[0]+'</label>').join('')}</div><label class="check"><input id="hvInsulation" type="checkbox" checked>Bọc bảo ôn</label><label class="check"><input id="hvConcealed" type="checkbox">Hiện nhánh gas trong tường</label><label class="check"><input id="hvSupports" type="checkbox">Giá treo và cửa thăm</label><label class="check"><input id="hvLogical" type="checkbox">Quan hệ điện / điều khiển</label><p class="hvFine">Ống âm chỉ ẩn khi khối ống đã kiểm nằm trong tường. Bảo ôn vẫn tính vào bao quét khi ẩn. Cao độ tuyến và nozzle là biểu diễn, cần phối hợp với trần và kết cấu.</p><div id="hvStatus" role="status"></div><div class="grid2"><button id="hvA">Bản vẽ thông gió tầng</button><button id="hvB">Bản vẽ gas / ngưng tầng</button><button id="hvRisers">Mặt cắt trục</button><button id="hvDetails">Chi tiết lắp đặt</button><button id="hvConnections">Kiểm tra đầu nối</button><button id="hvQuantities">Đối chiếu số lượng</button><button id="hvIssues">Điểm cần đối chiếu</button><button id="hvClash">Quét bao với kết cấu</button><button id="hvInventory">Danh sách thiết bị</button><button id="hvExport">Xuất dữ liệu HVAC</button></div></div>`;
$('waterPanel').before(hPanel);
hPanel.querySelector('summary').onclick=e=>{e.preventDefault();hPanel.open?hPanel.open=false:openGroup(hPanel);};hPanel.addEventListener('toggle',()=>{if(hPanel.open)openGroup(hPanel);});
const hLaunch=document.createElement('button');hLaunch.id='hvacLaunch';hLaunch.dataset.mepMode='hvac';hLaunch.innerHTML='<span>09</span>Điều hòa / thông gió';hLaunch.onclick=()=>hOpen(true);document.querySelector('.mepJourney').append(hLaunch);
function hOpen(whole=false){mepMode('hvac',whole);MEP.systems.hvac=true;openGroup(hPanel);sync();}
function hView(lv,p,size){hOpen(false);focusFloor(lv);target.set(...p);span=size;pitch=.65;yaw=.7;resize();updateCamera();openGroup(hPanel);}
function hFloorRef(group){const n=state.floor;return n<0?group==='A'?'H19':group==='B'?'H6':'H7':group==='A'?(n===0?'H19':n===1?'H20':n<=3?'H21':n<=6?'H22':n<=8?'H23':n<=10?'H24':n<=12?'H25':'H26'):group==='B'?(n===0?'H19':n===1?'H38':n<=3?'H39':n<=6?'H40':n<=8?'H41':n<=10?'H42':n<=12?'H43':'H44'):n===0?'H27':n===1?'H28':n<=3?'H29':n<=6?'H30':n<=8?'H31':n<=10?'H32':n<=12?'H33':'H34';}
function hSources(refs){return refs.map(ref=>'<button data-hv-ref="'+ref+'">'+mepEscape(ref)+' · '+mepEscape(REFS.find(r=>r.mepRef===ref)?.code||(ref.startsWith('W')?'Q2.5':'Q2.9'))+'</button>').join(' ');}
function hDialog(title,html){
 let d=$('hvDialog');if(d)d.remove();d=document.createElement('dialog');d.id='hvDialog';d.innerHTML='<div class="dialogTop"><b>'+mepEscape(title)+'</b><button id="hvCloseDialog">Đóng ×</button></div><div class="scopeBody">'+html+'</div>';document.body.append(d);$('hvCloseDialog').onclick=()=>d.close();
 d.querySelectorAll('[data-hv-ref]').forEach(b=>b.onclick=()=>{d.close();mepRef(b.dataset.hvRef);});d.querySelectorAll('[data-hv-record]').forEach(b=>b.onclick=()=>{d.close();hFocusRecord(b.dataset.hvRecord);});d.showModal();return d;
}
function hFocusRecord(id){const r=MEP.byId.get(id);if(!r)return;hOpen(false);HVAC.selectedSystem='all';HVAC.filter='all';MEP.groups[r.layer]=true;if(r.logicalOnly)HVAC.showLogical=true;if(r.shape==='hvacSupport'||r.shape==='hvacAccess')HVAC.showSupports=true;if(r.hasConcealedHVAC)HVAC.showConcealed=true;coRelease(false);CO.preset='all';sync();mepSelect(r,true);openGroup(mepInspect);}
function hFamily(name){HVAC.filter=name;for(const[k,v]of Object.entries(MEP_LAYERS))if(v[2]==='hvac')MEP.groups[k]=name==='all'||name==='cooling'&&!['hvacSupply','hvacReturn','hvacFresh','hvacExhaust','hvacTerminal'].includes(k)||name==='air'&&['hvacIndoor','hvacSupply','hvacReturn','hvacFresh','hvacExhaust','hvacTerminal','hvacSupports'].includes(k);sync();}
function hInsideBox(box,p,margin=0){return p.every((v,k)=>v>=box.min[k]+margin-1e-7&&v<=box.max[k]-margin+1e-7);}
function hTagHosts(){
 for(const r of HVAC.records){if(!r.concealedSegments?.length||!r.renderPartsHVAC)continue;
  r.hostingHVAC=[];
  for(let i=0;i<r.renderPartsHVAC.length;i++){
   const part=r.renderPartsHVAC[i],samples=hPartPoints(part,24);let host=null;
   for(const seg of r.concealedSegments){const mesh=objects.find(m=>m.userData.wallHostId===seg.hostId);if(!mesh)continue;mesh.updateWorldMatrix(true,true);const b=new THREE.Box3().setFromObject(mesh),box={min:H_P(b.min),max:H_P(b.max)},D=r.diameterOuter/2+r.insulationThickness;if(samples.every(p=>hInsideBox(box,p,D))){host={id:seg.hostId,box};break;}}
   const row={part:i,concealed:!!host,hostIds:host?[host.id]:[],valid:!!host};r.hostingHVAC.push(row);
   if(host){r.coordinationBoxes[i].hostWallIds=[host.id];r.hasConcealedHVAC=true;}
  }
  // Pipe meshes are generated core/insulation per part in deterministic order.
  const factor=r.insulationThickness?2:1;r.group.children.filter(m=>m.isMesh).forEach((m,i)=>{const row=r.hostingHVAC[Math.floor(i/factor)];if(row?.concealed)m.userData.hvacConcealed=true;});
 }
}
hTagHosts();
function hAudit(){
 const bad=[],checks=[],records=HVAC.records,seen=new Set();
 for(const r of records){if(seen.has(r.id))bad.push({id:r.id,type:'duplicate'});seen.add(r.id);if(r.pos&&!r.pos.every(Number.isFinite))bad.push({id:r.id,type:'coordinate'});for(const p of Object.values(r.ports||{}))if(!p.point.every(Number.isFinite))bad.push({id:r.id,type:'port-coordinate'});for(const ref of r.refs||[])if(!REFS.some(s=>s.mepRef===ref))bad.push({id:r.id,type:'missing-source',ref});}
 for(const link of HVAC.links){
  const r=MEP.byId.get(link.route);let a,b,ea,eb;
  try{a=hPoint(link.from);b=hPoint(link.to);if(link.kind==='riser-continuity'){ea=0;eb=H_D(a,b);}else{ea=H_D(r.points[0],a);eb=H_D(r.points[r.points.length-1],b);}}catch(e){bad.push({id:link.route,type:'missing-port',detail:e.message});continue;}
  const valid=Math.max(ea,eb)<1e-5;checks.push({id:link.route,from:link.from,to:link.to,startGapMM:ea*1000,endGapMM:eb*1000,valid});if(!valid)bad.push({id:link.route,type:'connection-gap',gapMM:Math.max(ea,eb)*1000});
 }
 const flex=records.filter(r=>r.isFlexible).map(r=>({id:r.id,lengthM:r.lengthM,maxM:3,valid:r.lengthM<=3+1e-6}));for(const f of flex)if(!f.valid)bad.push({id:f.id,type:'flex-length',lengthM:f.lengthM});
 const counts={indoor:HVAC.units.length,indoorByFloor:LEVELS.map((l,i)=>HVAC.units.filter(r=>r.level===i).length),indoorByType:Object.fromEntries(['ducted','wall','cassette'].map(k=>[k,HVAC.units.filter(r=>r.type===k).length])),outdoorGroups:HVAC.outdoors.length,freshFans:records.filter(r=>r.id.startsWith('H-FAF-T')).length,knownExhaustFans:records.filter(r=>r.shape==='hvacFan'&&r.layer==='hvacExhaust').length,unlocatedFans:35};
 const nonHVAC=MEP.records.filter(r=>!r.hvac&&!r.fire17),inherited={recordsBefore:HVAC.baselineCount,recordsAfter:nonHVAC.length,waterBefore:HVAC.baselineWaterCount,waterAfter:nonHVAC.filter(r=>r.water).length,missingIds:[...HVAC.baselineIds].filter(id=>!MEP.byId.has(id))};
 return {version:'V16',counts,records:records.length,links:checks.length,connectionChecks:checks,flexChecks:flex,invalid:bad,inherited,concealedParts:records.reduce((n,r)=>n+(r.hostingHVAC||[]).filter(p=>p.concealed).length,0),unmountedWallUnits:HVAC.units.filter(r=>r.type==='wall'&&!r.wallHost).map(r=>r.id),sourcePages:REFS.filter(r=>r.hvacRef).length,architectureAdjustments:HVAC.architectureAdjustments,issues:HVAC.pending,scope:'Kiểm hình học đã dựng và đầu nối khai báo; không xác nhận BOD, model, lỗ xuyên hoặc toàn bộ quan hệ thiết kế.'};
}
function hExport(){
 return {version:'V16',units:'m',source:HVAC_DATA,inventory:HVAC.records.map(r=>{const {group,lightMesh,lightGlow,...d}=r;return d;}),connections:HVAC.links,audit:hAudit()};
}
$('hvWhole').onclick=()=>{HVAC.selectedSystem='all';hFamily('all');hOpen(true);coFit();};$('hvFloor').onclick=()=>{const lv=state.floor>=0?state.floor:3;HVAC.selectedSystem='all';hView(lv,[11.8,LEVELS[lv].z+1.7,10],33);};
$('hvRoof').onclick=()=>{HVAC.selectedSystem='all';hFamily('cooling');hView(13,[7.3,45.6,20],21);};$('hvBasement').onclick=()=>{HVAC.selectedSystem='all';hFamily('air');hView(0,[-1.0,-.3,10],55);};$('hvWC').onclick=()=>{const lv=state.floor>=1&&state.floor<=12?state.floor:3;hFamily('air');hView(lv,[6.2,LEVELS[lv].z+2.5,20],15);};
$('hvCoord').onclick=()=>{coOpenAll(false);MEP.systems.hvac=true;sync();};
hPanel.querySelectorAll('[data-hv-family]').forEach(b=>b.onclick=()=>{hOpen(false);hFamily(b.dataset.hvFamily);});hPanel.querySelectorAll('[data-hv-layer]').forEach(b=>b.onchange=()=>{MEP.groups[b.dataset.hvLayer]=b.checked;sync();});
for(const el of document.querySelectorAll('[data-mep-layer]'))if(MEP_LAYERS[el.dataset.mepLayer]?.[2]==='hvac')el.onchange=()=>{MEP.groups[el.dataset.mepLayer]=el.checked;sync();};
$('hvSystem').onchange=e=>{HVAC.selectedSystem=e.target.value;sync();if(HVAC.selectedSystem!=='all'){const group=HVAC.outdoors.find(r=>r.systemKey===HVAC.selectedSystem);if(group)showInfo(group.name,'Nhóm hệ được chọn; chọn tầng để kiểm nhánh. Công suất là công suất lạnh.','ĐIỀU HÒA');}};
$('hvInsulation').onchange=e=>{HVAC.showInsulation=e.target.checked;sync();};$('hvConcealed').onchange=e=>{HVAC.showConcealed=e.target.checked;sync();};$('hvSupports').onchange=e=>{HVAC.showSupports=e.target.checked;sync();};$('hvLogical').onchange=e=>{HVAC.showLogical=e.target.checked;sync();};
$('hvA').onclick=()=>mepRef(hFloorRef('A'));$('hvB').onclick=()=>mepRef(hFloorRef('B'));$('hvRisers').onclick=()=>mepRef('H36');$('hvDetails').onclick=()=>mepRef('H46');
$('hvConnections').onclick=()=>{const a=hAudit(),scope=new Set(HVAC.records.filter(r=>mepAllowed(r)).map(r=>r.id)),rows=a.connectionChecks.filter(r=>scope.has(r.id));hDialog('Đầu nối HVAC · phạm vi tầng', '<p>'+rows.length+' quan hệ đầu nối được kiểm tra · '+rows.filter(r=>!r.valid).length+' khe hở. Kết quả chỉ xác nhận trùng tọa độ nozzle/tuyến khai báo; chưa xác nhận đầy đủ thiết kế hay kích thước sản phẩm.</p><div class="hvTable"><table><thead><tr><th>Tuyến</th><th>Đầu vào / ra</th><th>Khe hở mm</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><button data-hv-record="'+r.id+'">'+mepEscape(r.id)+'</button></td><td>'+mepEscape(r.from.id+'/'+r.from.port)+'<br>'+mepEscape(r.to.id+'/'+r.to.port)+'</td><td>'+Math.max(r.startGapMM,r.endGapMM).toFixed(4)+'</td></tr>').join('')+'</tbody></table></div>');};
$('hvQuantities').onclick=()=>{
 const a=hAudit(),q=HVAC_DATA.sourceQuantities,rows=[['Dàn lạnh',96,a.counts.indoor],['Giấu trần nối ống gió',73,a.counts.indoorByType.ducted],['Treo tường',20,a.counts.indoorByType.wall],['Cassette',3,a.counts.indoorByType.cassette],['Nhóm dàn nóng',9,a.counts.outdoorGroups],['FAF có vị trí theo tầng',12,a.counts.freshFans],['Quạt hút đã đọc rõ vị trí',4,a.counts.knownExhaustFans],['FAF-1F-12F · 550 m³/h',35,0]];
 hDialog('Số lượng thiết kế và mô hình', '<p>Mỗi nhóm ODU có thể gồm nhiều module vật lý. Số nét/quạt trên thân là hình biểu diễn. 35 quạt chưa định vị được giữ ở dòng riêng.</p><table><thead><tr><th>Hạng mục</th><th>Nguồn</th><th>Đã dựng</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table><h3>Theo tầng</h3><table><thead><tr><th>Tầng</th><th>Dàn lạnh nguồn</th><th>Đã dựng</th></tr></thead><tbody>'+q.indoorByFloor.map((n,i)=>'<tr><td>T'+(i+1)+'</td><td>'+n+'</td><td>'+HVAC.units.filter(r=>r.level===i+1).length+'</td></tr>').join('')+'</tbody></table><p>Ống ngưng D ngoài 27/34/42: bảng ghi 202/725/198, tiêu đề đơn vị mm; chưa chuẩn hóa thành m. Chiều dài mô hình không dùng thay khối lượng thống kê.</p>'+hSources(['H48','H17']));
};
$('hvIssues').onclick=()=>hDialog('HVAC · điểm cần đối chiếu', '<table><thead><tr><th>Hạng mục</th><th>Nội dung</th><th>Nguồn</th></tr></thead><tbody>'+HVAC.pending.map(i=>'<tr><td>'+mepEscape(i.title)+'</td><td>'+mepEscape(i.text)+'</td><td>'+hSources(i.refs)+'</td></tr>').join('')+'</tbody></table>');
$('hvInventory').onclick=()=>hDialog('Dàn lạnh và nhóm dàn nóng', '<table><thead><tr><th>Thiết bị</th><th>Phòng / loại</th><th>kW lạnh</th><th>Nhóm</th></tr></thead><tbody>'+[...HVAC.units,...HVAC.outdoors].filter(r=>mepAllowed(r)).map(r=>'<tr><td><button data-hv-record="'+r.id+'">'+mepEscape(r.id)+'</button></td><td>'+mepEscape(r.room||r.name)+'<br>'+mepEscape(r.typeLabel||r.type)+'</td><td>'+r.capacityKW+'</td><td>'+mepEscape(r.systemKey)+'</td></tr>').join('')+'</tbody></table>');
$('hvClash').onclick=()=>{hOpen(false);CO.mepPairs=false;CO.structPairs=true;$('coMepPairs').checked=false;$('coStructPairs').checked=true;sync();openGroup($('clashPanel'));$('coRun').click();};
$('hvExport').onclick=()=>coDownload('AVuong_V16_HVAC.json',JSON.stringify(hExport(),null,2),'application/json');
const hOldFloorSource=$('floorSource').onclick;$('floorSource').onclick=()=>MEP.active&&MEP.mode==='hvac'?mepRef(hFloorRef('B')):hOldFloorSource();
const hOldSelect=mepSelect;mepSelect=function(r,focus=false){hOldSelect(r,focus);if(!r?.hvac)return;
 const info={'Nhãn bản vẽ':r.sourceTag||'Mã nội bộ mô hình','Nhóm':r.systemKey||'Mạng chung','Loại thân':r.typeLabel||r.kind||r.shape,'Cao độ':r.elevationStatus,'Công suất lạnh':r.capacityKW?r.capacityKW+' kW':'—','Lưu lượng quạt':r.flowM3H?r.flowM3H.toLocaleString('vi')+' m³/h':'—','Ống / tiết diện':r.diameterOuter?'D ngoài '+(r.diameterOuter*1000).toFixed(1)+' mm; bảo ôn '+(r.insulationThickness*1000).toFixed(0)+' mm':r.width?Math.round(r.width*1000)+'×'+Math.round(r.height*1000)+' mm':'Theo hình bao','Chiều dài dựng':Number.isFinite(r.lengthM)?r.lengthM.toFixed(3)+' m':'—'};
 $('mepInspector').insertAdjacentHTML('beforeend','<table>'+Object.entries(info).map(([k,v])=>'<tr><td>'+k+'</td><td>'+mepEscape(v)+'</td></tr>').join('')+'</table><div class="grid2"><button id="hvShowGroup">Xem nhóm này</button><button id="hvInspectPorts">Đầu nối thiết bị</button></div>');
 $('hvShowGroup').onclick=()=>{hOpen(false);HVAC.selectedSystem=HVAC_DATA.outdoorGroups.some(s=>s.key===r.systemKey)?r.systemKey:'all';sync();};$('hvInspectPorts').onclick=()=>hDialog('Cổng nối · '+r.id,'<table><thead><tr><th>Cổng</th><th>X / cao độ / Y, m</th></tr></thead><tbody>'+Object.entries(r.ports||{}).map(([k,v])=>'<tr><td>'+mepEscape(k)+'</td><td>'+v.point.map(x=>x.toFixed(3)).join(' / ')+'</td></tr>').join('')+'</tbody></table><p>Nozzle là hình biểu diễn đến khi xác định model sản phẩm.</p>'+hSources(r.refs));
};
const hOldSignature=coSignature;coSignature=function(){return hOldSignature()+'|HVAC:'+HVAC.selectedSystem;};
const hOldReview=coReviewNow;coReviewNow=function(){const report=hOldReview();report.hvac={selectedSystem:HVAC.selectedSystem,wallUnits:HVAC.mounts.length,unmounted:hAudit().unmountedWallUnits,sourcePages:48,notice:'Bảo ôn và nhánh âm dùng bao cố định; vị trí máy / cao độ từ scan, chưa xác nhận xung đột thi công.'};return report;};
const hOldIsShown=mepIsShown;mepIsShown=function(r){return hOldIsShown(r)&&(!r.hvac||HVAC.selectedSystem==='all'||r.systemKey===HVAC.selectedSystem);};
const hOldSync=sync;sync=function(){
 hOldSync();const active=MEP.active&&!V2.detail;
 for(const r of HVAC.records){
  if(r.logicalOnly&&!HVAC.showLogical)r.group.visible=false;
  if((r.shape==='hvacSupport'||r.shape==='hvacAccess')&&!HVAC.showSupports)r.group.visible=false;
  if(HVAC.selectedSystem!=='all'&&r.systemKey!==HVAC.selectedSystem)r.group.visible=false;
  const meshes=r.group.children.filter(m=>m.isMesh);
  for(const m of meshes){if(m.userData.hvacInsulation)m.visible=HVAC.showInsulation;if(m.userData.hvacCore)m.visible=!r.insulationThickness||!HVAC.showInsulation;if(m.userData.hvacConcealed&&!HVAC.showConcealed)m.visible=false;}
  if(meshes.length&&!meshes.some(m=>m.visible)&&!r.group.children.some(g=>!g.isMesh&&g.visible))r.group.visible=false;
 }
 if(MEP.selected?.hvac&&MEP.highlight&&!MEP.selected.group.visible)MEP.highlight.visible=false;
 if(active&&MEP.mode==='hvac'){$('statusText').textContent='V16 · Điều hòa / thông gió';$('floorDesc').textContent=(state.floor<0?'Toàn nhà':LEVELS[state.floor].name)+' · VRF · gas · nước ngưng · thông gió';}
 $('hvStatus').textContent=(state.floor<0?'Toàn nhà':LEVELS[state.floor].name)+' · '+HVAC.records.filter(r=>r.group.visible).length+' phần tử đang hiện';
 for(const e of hPanel.querySelectorAll('[data-hv-layer]'))e.checked=MEP.groups[e.dataset.hvLayer];
 $('hvSystem').value=HVAC.selectedSystem;$('hvInsulation').checked=HVAC.showInsulation;$('hvConcealed').checked=HVAC.showConcealed;$('hvSupports').checked=HVAC.showSupports;$('hvLogical').checked=HVAC.showLogical;
 hPanel.querySelectorAll('[data-hv-family]').forEach(b=>b.classList.toggle('active',b.dataset.hvFamily===HVAC.filter));hLaunch.classList.toggle('active',active&&MEP.mode==='hvac');mepList();needsRender=true;
};
const hOldStats=window.AVC.getStats;window.AVC.getStats=()=>({...hOldStats(),hvac:{indoor:HVAC.units.length,outdoorGroups:HVAC.outdoors.length,records:HVAC.records.length,sourcePages:48}});
const hOldReset=reset;reset=function(){HVAC.selectedSystem='all';HVAC.filter='all';HVAC.showInsulation=true;HVAC.showSupports=false;HVAC.showLogical=false;HVAC.showConcealed=false;hOldReset();sync();};$('reset').onclick=reset;
const hOldMode=mepMode;mepMode=function(mode,whole=true){HVAC.selectedSystem='all';hOldMode(mode,whole);if(mode==='hvac')openGroup(hPanel);sync();};
const hOldExport=mepExportData;mepExportData=function(){return {...hOldExport(),version:'V16',hvac:hExport()};};$('mepExport').onclick=()=>coDownload('AVuong_V16_MEP_model.json',JSON.stringify(mepExportData(),null,2),'application/json');
Object.assign(window.AVC,{version:'V16',HVAC,HVAC_DATA,hOpen,hAudit,hExport,hFocusRecord,buildHVAC15:()=>{throw Error('HVAC already built; reload to rebuild safely.');},mepMode:(m,w)=>mepMode(m,w),mepSelect:(r,f)=>mepSelect(r,f),mepExportData:()=>mepExportData(),sync:()=>sync(),reset:()=>reset()});
sync();
