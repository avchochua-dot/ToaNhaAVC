/* V16: combined roof review. Equipment envelopes remain illustrative, never certification. */
'use strict';
const ROOF16={version:'V16',waterIds:['W-ROOF-1','W-ROOF-2','W-BOOST-1','W-BOOST-2','W-PRESSURE-100'],refs:['W16','H44','H47'],tolerance:.001,waterRoutes:[],activeView:false};
// Formerly all these bodies were excluded as symbols. Their displayed bodies can still
// reveal model intersections, so include them in preliminary envelope review.
for(const id of ROOF16.waterIds){const r=MEP.byId.get(id);r.clashEligible=true;r.envelopeReviewStatus='V16: tham gia kiểm tra bao thân minh họa; model / khoảng bảo trì chưa chốt';}
// Preserve the declared inlet / riser endpoint and source height; reroute only the XY path.
for(const [k,zone]of ['LOW','HIGH'].entries()){
 const r=MEP.byId.get('W13-ROOF-CW-B-'+zone),oldPoints=r.points.map(p=>p.slice()),a=oldPoints[0],end=oldPoints[oldPoints.length-1],xEast=11.52+k*.08,xGap=10.82+k*.08,zCross=19.10+k*.07,zSouth=20.77+k*.08;
 const points=[a,[xEast,a[1],a[2]],[xEast,a[1],zCross],[xGap,a[1],zCross],[xGap,a[1],zSouth],[end[0],a[1],zSouth],[end[0],a[1],end[2]],end];
 ROOF16.waterRoutes.push({id:r.id,oldPoints,newPoints:points,sourceRefs:r.refs,reason:'V16: vòng theo khoảng giữa các cụm ODU; giữ điểm đầu / cuối, D50 và cao độ +45,110. Vùng tuyến từ scan cần chốt shop drawing.'});
 wp13MoveRoute(r,points);wp13Clear(r.group);PLUMBING13.elbows=PLUMBING13.elbows.filter(p=>p.route!==r.id);wp13Render(r);r.segmentSlopes=[];for(let i=1;i<r.points.length;i++){const a=r.points[i-1],b=r.points[i],h=Math.hypot(b[0]-a[0],b[2]-a[2]);if(h>1e-7)r.segmentSlopes.push({segment:i-1,horizontalLength:h,fall:a[1]-b[1],slope:(a[1]-b[1])/h});}
 r.clashEligible=true;r.roofRevision='V16: phối hợp với dàn nóng H44, giữ cao độ và cổng nối';
}
PLUMBING13.audit=wp13Audit();
function r16Box(r,includeBase=true){
 const b=coRecordBox(r);if(includeBase&&r.shape==='hvacOutdoor'){const base=MEP.byId.get(r.id+'-BASE');if(base)b.union(coRecordBox(base));}return coArrayBox(b);
}
function r16Overlap(a,b){const depth=a.min.map((_,k)=>Math.min(a.max[k],b.max[k])-Math.max(a.min[k],b.min[k]));return depth.every(v=>v>ROOF16.tolerance)?depth:null;}
function r16MeshBoxes(r){
 const boxes=[];r.group.updateWorldMatrix(true,true);r.group.traverse(m=>{if(!m.isMesh||m.userData.lightEffect||m.userData.hvacDecoration)return;const b=new THREE.Box3().setFromObject(m);if(r.level>=0)b.translate(new THREE.Vector3(0,-state.explode*r.level,0));boxes.push(coArrayBox(b));});return boxes;
}
function r16Audit(){
 const water=ROOF16.waterIds.map(id=>MEP.byId.get(id)),hvac=[...HVAC.outdoors.filter(r=>r.level===13),...HVAC.records.filter(r=>r.level===13&&r.shape==='hvacFan')],rows=[...water,...hvac].map(r=>({id:r.id,name:r.name,system:r.water?'water':'hvac',box:r16Box(r),pos:r.pos.slice(),refs:r.refs})),overlaps=[],distances=[];
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
  const a=rows[i],b=rows[j],depth=r16Overlap(a.box,b.box);if(depth)overlaps.push({a:a.id,b:b.id,depthMM:depth.map(v=>v*1000)});
  if(a.system!==b.system){const d=Math.hypot(...a.box.min.map((_,k)=>Math.max(a.box.min[k]-b.box.max[k],b.box.min[k]-a.box.max[k],0)));distances.push({a:a.id,b:b.id,gapM:d});}
 }
 // Check actual per-mesh pipe bounds, not one bounding box around an entire L-shaped route.
 const pipeHits=[],routes=MEP.records.filter(r=>r.points?.length&&(r.water||r.hvac)&&r.points.some(p=>p[1]>=44.85));
 for(const route of routes){if(route.physical===false||route.logicalOnly)continue;const targets=route.water?hvac:water;
  if(!targets.length)continue;let boxes=route.hvac&&route.coordinationBoxes?route.coordinationBoxes:r16MeshBoxes(route);
  for(const target of targets){const body=r16Box(target,false),hits=boxes.filter(b=>r16Overlap(b,body));if(hits.length)pipeHits.push({route:route.id,equipment:target.id,parts:hits.length,system:route.water?'water-to-hvac':'hvac-to-water'});}
 }
 return{version:'V16',method:'Canonical AABB of displayed equipment / bases and individual pipe pieces; independent of view filters',sourceRefs:ROOF16.refs,reroutedWaterBranches:ROOF16.waterRoutes,waterBranchConnections:wp13Audit().filter(p=>ROOF16.waterRoutes.some(r=>r.id===p.route)),rooftopEquipment:rows,overlaps,pipeHits,nearestWaterHVACGap:distances.sort((a,b)=>a.gapM-b.gapM)[0],waterTanksUnmoved:water.slice(0,2).every((r,i)=>H_D(r.pos,[5.3,44.9,14.7+i*2])<1e-8),notice:'Kiểm tra mô hình biểu diễn. Không xác nhận khoảng bảo trì, khoảng hút / thải nóng hoặc tải bệ; cần model hãng và bản vẽ phối hợp.'};
}
function r16View(){
 coRelease(false);hFamily('all');coOpenAll(false);HVAC.selectedSystem='all';MEP.systems={electric:false,elv:false,bms:false,water:true,hvac:true,fire:false};focusFloor(13);state.below=false;$('below').checked=false;MEP.context='ghost';CO.preset='all';ROOF16.activeView=true;target.set(6.65,45.8,17.8);span=22;pitch=.9;yaw=.7;resize();updateCamera();sync();openGroup($('coPanel'));
}
function r16Dialog(){
 const a=r16Audit(),pairs=a.overlaps.length?a.overlaps.map(p=>'<tr><td>'+p.a+'</td><td>'+p.b+'</td><td>'+p.depthMM.map(v=>v.toFixed(1)).join(' / ')+'</td></tr>').join(''):'<tr><td colspan="3">Không thấy bao thân / bệ thiết bị chồng nhau trong phạm vi mái đã dựng.</td></tr>';
 hDialog('Phối hợp mái · nước và điều hòa', '<p><b>'+a.rooftopEquipment.length+' thiết bị / tổ hợp</b> · '+a.overlaps.length+' cặp bao thân chồng nhau · '+a.pipeHits.length+' cặp tuyến và thiết bị cần đối chiếu.</p><p>Bồn và bơm giữ vị trí W16. Dãy dàn nóng chỉnh vùng đặt theo H-1008B. Phép kiểm không phụ thuộc các lớp đang ẩn.</p><table><thead><tr><th>Thiết bị A</th><th>Thiết bị B</th><th>Chiều giao bao, mm</th></tr></thead><tbody>'+pairs+'</tbody></table><table><thead><tr><th>Tuyến</th><th>Thiết bị</th></tr></thead><tbody>'+a.pipeHits.map(p=>'<tr><td><button data-hv-record="'+p.route+'">'+p.route+'</button></td><td><button data-hv-record="'+p.equipment+'">'+p.equipment+'</button></td></tr>').join('')+'</tbody></table><p>'+a.notice+'</p>'+hSources(ROOF16.refs));
}
for(const [parent,id]of [['coPanel','roof16View'],['hvacPanel','roof16HVAC'],['waterPanel','roof16Water']]){const content=$(parent).querySelector('.content'),b=document.createElement('button');b.id=id;b.className='wide primary';b.textContent='Mái · nước + điều hòa';b.onclick=r16View;content.prepend(b);}
const reviewButton=document.createElement('button');reviewButton.id='roof16Audit';reviewButton.className='wide';reviewButton.textContent='Kiểm tra phối hợp mái';reviewButton.onclick=r16Dialog;$('coPanel').querySelector('.content').prepend(reviewButton);
const r16OldRoof=$('hvRoof').onclick;$('hvRoof').onclick=r16View;$('wpRoof').onclick=r16View;
const r16OldExport=hExport;hExport=function(){return{...r16OldExport(),roofCoordination:r16Audit()};};
const r16BaseView=view;view=function(name){r16BaseView(name);if(ROOF16.activeView&&MEP.active&&state.floor===13){target.set(6.65,45.8,17.8);span=22;resize();updateCamera();}};
const r16OldSync=sync;sync=function(){r16OldSync();const combined=ROOF16.activeView&&MEP.active&&MEP.mode==='all'&&state.floor===13;$('mepLegend').classList.toggle('roof16Legend',combined);};
Object.assign(window.AVC,{version:'V16',ROOF16,r16Audit,r16View,hExport:()=>hExport(),sync:()=>sync()});
sync();
