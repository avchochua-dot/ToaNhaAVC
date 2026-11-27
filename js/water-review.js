/* V14 plumbing controls. Static design visualization, no live plant commands. */
'use strict';
const WP={showSymbols:true,bold:false,arrows:false,family:'all',fx:new THREE.Group(),boldMeshes:[],flowMarks:[]};
scene.add(WP.fx);WP.fx.name='Chỉ dẫn quan sát ống · ngoài bao quét';
for(const r of MEP.records.filter(r=>r.water&&r.shape==='route'&&r.physical!==false)){
 const group=new THREE.Group();group.userData.recordId=r.id;let longest=null;
 for(let i=1;i<r.points.length;i++){
  const a=new THREE.Vector3(...r.points[i-1]),b=new THREE.Vector3(...r.points[i]),v=b.clone().sub(a),len=v.length();if(len<1e-6)continue;
  
  if(!longest||len>longest.len)longest={a,b,len};
 }
 wp13Render(r,group,Math.max(.035,r.diameterOuter),false);group.traverse(m=>{if(m.isMesh){m.material.transparent=true;m.material.opacity=.25;m.material.depthWrite=false;}});WP.fx.add(group);WP.boldMeshes.push(group);
 if(r.flow&&longest){
  const {a,b,len}=longest,dir=b.clone().sub(a).normalize();if(r.flow==='down'||r.flow==='reverse')dir.negate();
  const g=new THREE.Group();g.userData.recordId=r.id;
  const arrow=new THREE.ArrowHelper(dir,a.clone().lerp(b,.5),Math.min(.65,len*.7),MEP_LAYERS[r.layer][1],.15,.09);arrow.line.material.clippingPlanes=[cutPlane];arrow.cone.material.clippingPlanes=[cutPlane];g.add(arrow);WP.fx.add(g);WP.flowMarks.push(g);
 }
}
const waterPanel=document.createElement('details');waterPanel.id='waterPanel';
waterPanel.innerHTML='<summary>Cấp thoát nước · V14</summary><div class="content">'+
 '<div class="wpLead">Cấp nước · thoát nước<span>Quyển 2.5 · đủ 56 trang · nguồn mở ngoại tuyến</span></div>'+
 '<div class="wpModes"><button data-wp-family="all" class="active">Tất cả</button><button data-wp-family="supply">Cấp nước</button><button data-wp-family="drain">Thoát nước</button></div>'+
 '<div class="grid2"><button id="wpWhole">Toàn mạng đang chọn</button><button id="wpFloor">WC tầng đang chọn</button><button id="wpBasement">Hố thu / bơm hầm</button><button id="wpRoof">Bồn / thoát mái</button><button id="wpTreatment">Bể xử lý dưới T1</button><button id="wpPlant">Phòng bơm cấp</button></div>'+
 '<div id="wpLayerChecks">'+Object.entries(MEP_LAYERS).filter(([k,v])=>v[2]==='water').map(([k,v])=>'<label class="check"><input type="checkbox" data-wp-layer="'+k+'" checked><i style="background:'+v[1]+'"></i>'+v[0]+'</label>').join('')+'</div>'+
 '<label class="check"><input id="wpSymbols" type="checkbox" checked>Hiện bể, bơm và thiết bị giản lược</label><label class="check"><input id="wpBold" type="checkbox">Phóng đậm ống để quan sát</label><label class="check"><input id="wpArrows" type="checkbox">Mũi tên chiều dòng minh họa</label>'+
 '<div class="wpStatus" id="wpStatus" role="status"></div><div class="grid2">'+
 '<button id="wpStructure">Quét ống với kết cấu</button><button id="wpWaterPairs">Quét các mạng nước</button><button id="wpCoordinate" class="wide">Phối hợp điện + nước + kết cấu</button>'+
 '<button id="wpSchema">Nguyên lý cấp</button><button id="wpWasteSchema">Nguyên lý nước thải</button><button id="wpRainSchema">Nguyên lý nước mưa</button><button id="wpSTPSource">Chi tiết bể xử lý</button>'+
 '<button id="wpSource">Cấp nước tầng</button><button id="wpDrainSource">Thoát nước tầng</button><button id="wpElevations">Cao độ / độ dốc</button><button id="wpNeeds">Điểm cần đối chiếu</button><button id="wpQuantities" class="wide">Thống kê thiết kế W45 / W50</button><button id="wpConnections" class="wide">Kiểm tra đầu nối &amp; thiết bị</button></div>'+
 '<p class="wpCaution">Ống cấp dùng cốt tim; ống thoát dùng cốt đáy rồi cộng D/2 để dựng tim. Tuyến thoát của tầng chọn nằm dưới sàn tầng đó.</p><p class="wpCaution">Phóng đậm và mũi tên phục vụ quan sát. Thiết bị giản lược, tuyến chưa chốt datum / DN được ghi riêng và loại khỏi quét.</p></div>';
$('mepPanel').before(waterPanel);
waterPanel.querySelector('summary').onclick=e=>{e.preventDefault();waterPanel.open?waterPanel.open=false:openGroup(waterPanel);};waterPanel.addEventListener('toggle',()=>{if(waterPanel.open)openGroup(waterPanel);});
const wpLaunch=document.createElement('button');wpLaunch.id='waterLaunch';wpLaunch.dataset.mepMode='water';wpLaunch.innerHTML='<span>08</span>Cấp / thoát nước';wpLaunch.onclick=()=>wpOpen(true);document.querySelector('.mepJourney').append(wpLaunch);
function wpOpen(whole=false){mepMode('water',whole);MEP.systems.water=true;openGroup(waterPanel);sync();}
function wpFocus(r){wpOpen(false);erFocusRecord(r.id);MEP.mode='water';sync();openGroup(waterPanel);}
function wpFamily(name){
 WP.family=name;
 for(const[k,v]of Object.entries(MEP_LAYERS))if(v[2]==='water'){
  MEP.groups[k]=name==='all'||name==='supply'&&!k.startsWith('drain')||name==='drain'&&(k.startsWith('drain')||k==='waterFixtures');
  const el=document.querySelector('[data-mep-layer="'+k+'"]');if(el)el.checked=MEP.groups[k];
 }sync();
}
document.querySelectorAll('[data-wp-family]').forEach(b=>b.onclick=()=>{wpOpen(false);wpFamily(b.dataset.wpFamily);});
function wpView(lv,point,size){wpOpen(false);focusFloor(lv);target.set(...point);span=size;pitch=.6;yaw=.8;resize();updateCamera();openGroup(waterPanel);}
$('wpWhole').onclick=()=>{wpOpen(true);coFit();};$('wpFloor').onclick=()=>{const lv=state.floor>=1&&state.floor<=12?state.floor:3;wpView(lv,[6.5,LEVELS[lv].z+1,18.9],17);};
$('wpBasement').onclick=()=>{WP.showSymbols=true;$('wpSymbols').checked=true;wpFamily('drain');wpView(0,[-1,-3.5,8],62);};
$('wpPlant').onclick=()=>{WP.showSymbols=true;$('wpSymbols').checked=true;wpFamily('supply');wpView(0,[18,-2.6,-3.7],13);};
$('wpRoof').onclick=()=>{WP.showSymbols=true;$('wpSymbols').checked=true;wpFamily('all');wpView(13,[9,44.6,14],29);};
$('wpTreatment').onclick=()=>{WP.showSymbols=true;$('wpSymbols').checked=true;wpFamily('drain');wpView(1,[5,-.3,18.8],18);};
waterPanel.querySelectorAll('[data-wp-layer]').forEach(el=>el.onchange=()=>{MEP.groups[el.dataset.wpLayer]=el.checked;WP.family='custom';const other=document.querySelector('[data-mep-layer="'+el.dataset.wpLayer+'"]');if(other)other.checked=el.checked;sync();});
$('wpSymbols').onchange=e=>{WP.showSymbols=e.target.checked;sync();};$('wpBold').onchange=e=>{WP.bold=e.target.checked;sync();};$('wpArrows').onchange=e=>{WP.arrows=e.target.checked;sync();};
$('wpSchema').onclick=()=>mepRef('W7');$('wpWasteSchema').onclick=()=>mepRef('W28');$('wpRainSchema').onclick=()=>mepRef('W29');$('wpSTPSource').onclick=()=>mepRef('W46');
$('wpSource').onclick=()=>mepRef(state.floor<0?'W7':PLUMBING12.supplyRefs[state.floor]);$('wpDrainSource').onclick=()=>mepRef(state.floor<0?'W28':PLUMBING12.drainRefs[state.floor]);
function wpSourceButtons(refs){return refs.map(id=>'<button data-er-source="'+id+'">'+id+'</button>').join(' ');}
$('wpElevations').onclick=()=>{
 const rows=MEP.records.filter(r=>r.water&&r.shape==='route'&&r.physical!==false&&mepAllowed(r)&&MEP.groups[r.layer]);
 erShowDialog('Cao độ và độ dốc · phạm vi đang chọn','<p>Cốt trong bảng là cao độ tuyệt đối của mô hình. BOD là đáy ống thoát, CENTERLINE là tim ống cấp. XY số hóa ảnh nên chiều dài và cốt đầu suy từ độ dốc còn cần đối chiếu.</p><div class="wpTableWrap"><table><thead><tr><th>Mã</th><th>Hệ / cơ sở cốt</th><th>Đầu → cuối (m)</th><th>i (%)</th><th>Nguồn</th></tr></thead><tbody>'+rows.map(r=>{const p=r.invertPoints||r.points;return '<tr><td>'+mepEscape(r.id)+'</td><td>'+mepEscape(MEP_LAYERS[r.layer][0])+'<br>'+r.elevationBasis+'</td><td>'+p[0][1].toFixed(3)+' → '+p[p.length-1][1].toFixed(3)+'</td><td>'+(Number.isFinite(r.slope)?(r.slope*100).toFixed(2):'—')+'</td><td>'+wpSourceButtons(r.refs.slice(0,2))+'</td></tr>';}).join('')+'</tbody></table></div>');
};
$('wpNeeds').onclick=()=>erShowDialog('Những điểm cần đối chiếu trong hồ sơ','<p>Đã nhận đủ 56 trang Q2.5. Danh sách là những điểm chưa thống nhất hoặc chưa đủ để chốt hình học.</p><table><thead><tr><th>Hạng mục</th><th>Nội dung</th><th>Nguồn</th></tr></thead><tbody>'+[...PLUMBING12.issues,...PLUMBING13.pending.map(p=>({title:p.id,text:p.reason,refs:p.refs}))].map(i=>'<tr><td>'+mepEscape(i.title)+'</td><td>'+mepEscape(i.text)+'</td><td>'+wpSourceButtons(i.refs)+'</td></tr>').join('')+'</tbody></table>');
$('wpQuantities').onclick=()=>{
 const q=PLUMBING12.quantitySource,keys=[['Xí bệt','toilets'],['Lavabo lạnh','lavaboCold'],['Lavabo nóng lạnh','lavaboHotCold'],['Tiểu nam','urinals'],['Sen','showers'],['Bình nóng 20 L','heaters20L'],['Bồn inox 10 m³','roofTanks10m3'],['Bơm sinh hoạt Q20/H70','domesticPumps'],['Bơm tăng áp Q10/H20','boosterPumps'],['Bơm chìm hầm Q10/H15','rainPumps']];
 erShowDialog('Thống kê thiết kế · giữ nguyên nguồn','<p>Đây là bảng thiết kế W45, tách khỏi số phần tử 3D. Hình thiết bị / tuyến còn giản lược, chưa dùng làm khối lượng thi công. W50 là bảng riêng thiết bị xử lý.</p><table><thead><tr><th>Hạng mục</th><th>Số lượng W45</th></tr></thead><tbody>'+keys.map(([name,key])=>'<tr><td>'+name+'</td><td>'+q[key]+'</td></tr>').join('')+'</tbody></table>'+wpSourceButtons(['W45','W50','W53','W54'])+'<p>Thiết bị xử lý: 2 bơm 0,75 kW, 2 máy thổi khí 1,5 kW theo W47–50; airlift DN80 / D90 còn khác nhau giữa chi tiết và thống kê.</p>');
};
function wpReview(kind='structure'){
 coRelease(false);if(kind==='coordinate')coOpenAll(false);else wpOpen(false);
 CO.crossOnly=true;CO.preset='all';CO.mepPairs=kind!=='structure';CO.structPairs=true;CO.contacts=true;CO.kind='all';Object.keys(CO.structCats).forEach(k=>CO.structCats[k]=true);
 $('coMepPairs').checked=CO.mepPairs;$('coStructPairs').checked=$('coContacts').checked=$('coCrossOnly').checked=true;document.querySelectorAll('[data-clash-kind]').forEach(b=>b.classList.toggle('active',b.dataset.clashKind==='all'));sync();openGroup(clashPanel);$('coRun').click();
}
$('wpStructure').onclick=()=>wpReview('structure');$('wpWaterPairs').onclick=()=>wpReview('water');$('wpCoordinate').onclick=()=>wpReview('coordinate');
const wpSync=sync;sync=function(){
 wpSync();const active=MEP.active&&!V2.detail;for(const r of MEP.records)if(r.water&&r.shape!=='route'&&!WP.showSymbols)r.group.visible=false;
 for(const[list,on]of [[WP.boldMeshes,WP.bold],[WP.flowMarks,WP.arrows]])for(const g of list){const r=MEP.byId.get(g.userData.recordId);g.visible=active&&on&&r.group.visible;g.position.y=r.level>=0?state.explode*r.level:0;}
 WP.fx.visible=active;waterPanel.querySelectorAll('[data-wp-layer]').forEach(el=>el.checked=MEP.groups[el.dataset.wpLayer]);document.querySelectorAll('[data-wp-family]').forEach(b=>b.classList.toggle('active',b.dataset.wpFamily===WP.family));
 const seen=MEP.records.filter(r=>r.water&&r.group.visible),excluded=seen.filter(r=>r.clashEligible===false||r.physical===false);
 $('wpStatus').textContent=(state.floor<0?'Toàn nhà':LEVELS[state.floor].name)+' · '+seen.length+' phần tử hiện · '+(seen.length-excluded.length)+' phần tử đủ bao để quét · '+excluded.length+' hình / tuyến tham chiếu'+(WP.bold?' · ĐANG PHÓNG ĐẬM':'');
 if(MEP.labelGroup)MEP.labelGroup.children.forEach(s=>{const r=MEP.byId.get(s.userData.recordId);if(r.water&&!r.group.visible)s.visible=false;});if(MEP.highlight&&MEP.selected?.water)MEP.highlight.visible=MEP.selected.group.visible;
 if(active&&MEP.mode==='water')$('floorDesc').textContent=(state.floor<0?'Toàn nhà':LEVELS[state.floor].name)+' · cấp nước / thoát nước · ống thoát nằm dưới sàn tầng chọn';
 if(active)$('statusText').textContent=$('statusText').textContent.replace('V11','V14');mepList();needsRender=true;
};
const wpSelect=mepSelect;mepSelect=function(r,f=false){
 wpSelect(r,f);if(!r?.water)return;
 $('mepInspector').insertAdjacentHTML('afterbegin','<p class="'+(r.clashEligible===false?'erRequest':'wpCaution')+'">'+(r.clashEligible===false?'HÌNH / TUYẾN THAM CHIẾU · Không tham gia quét.':r.drainage?'ỐNG THOÁT · Dựng tim từ cốt đáy + D/2; kiểm tra độ dốc và lỗ xuyên.':'ỐNG CẤP · Dựng theo cốt tim; giữ ứng viên xuyên khi chưa chốt lỗ chừa.')+'</p>');
 if(r.drainage&&r.invertPoints)$('mepInspector').insertAdjacentHTML('beforeend','<p class="wpCaution">Đáy đầu '+r.invertPoints[0][1].toFixed(3)+' m → cuối '+r.invertPoints[r.invertPoints.length-1][1].toFixed(3)+' m'+(Number.isFinite(r.slope)?' · i='+(r.slope*100).toFixed(2)+'%':'')+'</p>');
};
const wpReset=reset;reset=function(){WP.showSymbols=true;WP.bold=WP.arrows=false;WP.family='all';$('wpSymbols').checked=true;$('wpBold').checked=$('wpArrows').checked=false;wpReset();wpFamily('all');sync();};$('reset').onclick=reset;
$('scope').querySelector('.scopeBody').insertAdjacentHTML('afterbegin','<h3>V14 · Cấp thoát nước · đủ 56 trang Q2.5</h3><p>Bổ sung trục / nhánh SP, WP, KP, RP, VP, VPDT, chi tiết WC T10–11, bể xử lý, bốn hố thu / tám bơm và điểm đấu nối. Cập nhật bồn mái W16, bơm cấp W26 và bảy bình nóng W18–19 / W45. Phần tử có nút nguồn. Xem Điểm cần đối chiếu để biết phần bị loại khỏi quét.</p>');
Object.assign(window.AVC,{version:'V14',WP,WATER_DATA,PLUMBING12,PLUMBING13,wp13Audit,wpOpen,wpReview,wpFamily,mepSelect:(r,f)=>mepSelect(r,f),sync:()=>sync(),reset:()=>reset()});sync();

// Port audit is scoped to the model selection, and retains drawing discrepancies.
$('wpConnections').onclick=()=>{
 const audit=wp13Audit(),records=MEP.records.filter(r=>r.water&&r.ports&&mepAllowed(r)&&MEP.groups[r.layer]),ports=records.flatMap(r=>Object.entries(r.ports).map(([key,p])=>({r,key,p}))),gaps=audit.filter(a=>a.gapMetres>.001);
 const portLabel={cold:'Cấp lạnh',hot:'Cấp nóng',waste:'Đầu xả',in:'Đầu vào',out:'Đầu ra',overflow:'Tràn',drain:'Xả đáy'};
 erShowDialog('Đầu nối & thiết bị · V14','<p>'+ports.length+' đầu nối trong phạm vi đang chọn. '+audit.length+' quan hệ đấu nối toàn mạng đã kiểm tra; '+gaps.length+' mối lệch trên 1 mm. Kết quả kiểm tra sự khớp hình học, không xác nhận kích thước sản phẩm hay thủy lực.</p><div class="wpTableWrap"><table><thead><tr><th>Thiết bị</th><th>Đầu nối</th><th>Đường ống</th></tr></thead><tbody>'+ports.map(({r,key,p})=>{const links=audit.filter(a=>a.target.id===r.id&&a.target.port===key);return '<tr><td><button data-wp-record="'+r.id+'">'+mepEscape(r.name)+'</button></td><td>'+mepEscape(portLabel[key]||key)+' · '+Math.round(p.diameter*1000)+' mm</td><td>'+links.map(a=>'<button data-wp-record="'+a.route+'">Xem ống · '+(a.gapMetres*1000).toFixed(2)+' mm</button>').join(' ')+'</td></tr>';}).join('')+'</tbody></table></div><p>Thân, bán kính co và đầu nối biểu diễn theo vùng bản vẽ. Xem Điểm cần đối chiếu để rà số lượng / cao độ chưa thống nhất.</p>');
 document.querySelectorAll('[data-wp-record]').forEach(b=>b.onclick=()=>{const r=MEP.byId.get(b.dataset.wpRecord);if(r){document.querySelector('#erDialog')?.close();wpFocus(r);}});
};
$('wpQuantities').textContent='Thống kê nguồn / thiết bị 3D';
$('wpQuantities').onclick=()=>erShowDialog('Đối chiếu thiết bị · W45 / W50 và mô hình','<p>Số phần tử 3D được tính riêng; hàng khác nhau cần đối chiếu hồ sơ. Thân và tọa độ số hóa không dùng đặt hàng / nghiệm thu.</p><div class="wpTableWrap"><table><thead><tr><th>Thiết bị</th><th>Nguồn</th><th>3D</th><th>Ghi chú</th></tr></thead><tbody>'+wp13Inventory().map(([name,source,model,note])=>'<tr><td>'+mepEscape(name)+'</td><td>'+source+'</td><td'+(source!==model?' style="color:#ffce8e"':'')+'>'+model+'</td><td>'+mepEscape(note)+'</td></tr>').join('')+'</tbody></table></div>'+wpSourceButtons(['W10','W17','W18','W19','W39','W40','W41','W45','W50']));
const wp13Select=mepSelect;mepSelect=function(r,f=false){wp13Select(r,f);if(!r?.water)return;const ports=Object.entries(r.ports||{});if(ports.length)$('mepInspector').insertAdjacentHTML('beforeend','<h4>Đầu nối V14</h4><p>'+ports.map(([key,p])=>key+' · '+Math.round(p.diameter*1000)+' mm').join('<br>')+'</p>');if(r.elbowConvention)$('mepInspector').insertAdjacentHTML('beforeend','<p class="wpCaution">'+mepEscape(r.elbowConvention)+'</p>');};
window.AVC.mepSelect=(r,f)=>mepSelect(r,f);window.AVC.wp13Inventory=wp13Inventory;
