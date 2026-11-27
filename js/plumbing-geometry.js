/* V12 source-based plumbing. No electrical/ELV geometry is changed here.
   Drain polyline coordinates store BOTTOM elevation; meshes use centre = bottom + OD/2.
   A slope is measured in the XZ plane, not along the 3D segment length. */
'use strict';
function wpRemove12(id){
 const r=MEP.byId.get(id);if(!r)return;
 r.group.parent?.remove(r.group);r.group.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(Array.isArray(m.material))m.material.forEach(x=>x.dispose());else m.material.dispose();}});
 MEP.byId.delete(id);MEP.records.splice(MEP.records.indexOf(r),1);
}
function wpRoute12(d){
 const diameter=d.diameter;if(!Number.isFinite(diameter)||diameter<=0)throw Error('Invalid pipe OD: '+d.id);
 const invert=d.invertPoints?.map(p=>p.slice()),points=invert?invert.map(p=>[p[0],p[1]+diameter/2,p[2]]):d.points.map(p=>p.slice());
 if(points.length<2||points.some(p=>p.length!==3||p.some(v=>!Number.isFinite(v))))throw Error('Invalid pipe vertices: '+d.id);
 const basis=invert?'BOD':'CENTERLINE',r=mepRecord({...d,shape:'route',water:true,drainage:!!d.drainage,points,invertPoints:invert,elevationBasis:basis,diameterOuter:diameter,pos:points[0].slice(),geometrySource:'XY số hóa từ scan; cao độ / độ dốc giữ theo nguồn ghi trên phần tử',coordinationSystem:d.coordinationSystem||('water:'+d.layer)});
 r.segmentSlopes=[];
 for(let i=1;i<points.length;i++){
  const a=new THREE.Vector3(...points[i-1]),b=new THREE.Vector3(...points[i]),v=b.clone().sub(a),len=v.length();
  if(len<1e-7)continue;
  const horizontal=Math.hypot(v.x,v.z);
  if(horizontal>1e-7)r.segmentSlopes.push({segment:i-1,horizontalLength:horizontal,fall: -v.y,slope:-v.y/horizontal});
  const m=new THREE.Mesh(new THREE.CylinderGeometry(diameter/2,diameter/2,len,12),mepMat(MEP_LAYERS[d.layer][1]));
  m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());m.userData.mepId=r.id;r.group.add(m);
 }
 r.spec=(d.spec||'')+' · D ngoài bao '+Math.round(diameter*1000)+' mm · '+(invert?'cốt đáy ống; tim dựng = đáy + D/2.':'cốt tim ống.');
 r.flow=d.flow||'forward';
 return r;
}
function wpDrain12(d){
 const pts=d.xy,inv=d.endInvert,s=d.slope;
 if(!Array.isArray(pts)||pts.length<2||!Number.isFinite(inv)||!Number.isFinite(s)||s<0)throw Error('Invalid drainage grade '+d.id);
 let accumulated=0;const invertPoints=pts.map(p=>[p[0],0,p[1]]);
 invertPoints[pts.length-1][1]=inv;
 for(let i=pts.length-2;i>=0;i--){accumulated+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);invertPoints[i][1]=inv+accumulated*s;}
 return wpRoute12({...d,drainage:true,invertPoints,slope:s,datum:d.datum||'FFL tầng được chọn',spec:(d.spec||'')+' i='+Number((s*100).toFixed(3))+'%; đáy cuối '+inv.toFixed(3)+' m; '+(d.sourceElevationLiteral||'đọc theo nhãn nguồn')});
}
function wpBox12(d){
 const r=mepRecord({...d,water:true,clashEligible:false,schematic:d.schematic??true,elevationBasis:'REFERENCE',geometrySource:'Hình tham chiếu theo scan / chi tiết; vỏ và thiết bị chưa có khối sản phẩm'}),g=r.group,[x,y,z]=d.pos,[w,h,depth]=d.size,c=MEP_LAYERS[d.layer][1];
 const material=mepMat(c,.13),m=new THREE.Mesh(new THREE.BoxGeometry(w,h,depth),material);m.position.set(x,y+h/2,z);g.add(m);
 const line=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:.7,clippingPlanes:[cutPlane]}));line.position.copy(m.position);g.add(line);
 const water=mepBox(g,x,y+Math.min(h-.12,d.waterHeight||h*.65),z,w*.93,.025,depth*.93,c);water.material.transparent=true;water.material.opacity=.42;water.material.depthWrite=false;
 if(d.manhole){mepBox(g,x,y+h+.015,z,.6,.03,.6,0x8ca5ac);}
 g.traverse(o=>{if(o.isMesh)o.userData.mepId=r.id;});return r;
}
function wpSymbol12(d){
 const r=mepRecord({...d,water:true,clashEligible:false,schematic:true,geometrySource:'Ký hiệu thiết bị; kích thước thân quy ước'}),g=r.group,[x,y,z]=d.pos,c=MEP_LAYERS[d.layer][1];
 if(d.shape==='horizontalTank12'){
  const body=mepCylinder(g,x,y+1.12,z,.9,3.8,0xb8ced3);body.rotation.z=Math.PI/2;
  mepBox(g,x-1.2,y+.17,z,.2,.34,1.75,0x41697b);mepBox(g,x+1.2,y+.17,z,.2,.34,1.75,0x41697b);mepCylinder(g,x,y+2.04,z,.23,.08,c);
 }else if(d.shape==='verticalPump12'){
  mepBox(g,x,y+.1,z,.65,.2,.5,0x436978);mepCylinder(g,x,y+.65,z,.16,.9,0xb1c5cb);mepCylinder(g,x,y+1.25,z,.22,.4,c);
 }else if(d.shape==='submersible12'){
  mepCylinder(g,x,y+.32,z,.17,.52,0x4b8798);mepCylinder(g,x,y+.62,z,.11,.13,c);mepBox(g,x,y+.05,z,.42,.1,.35,0x234451);
 }else if(d.shape==='urinal12'){
  const m=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),mepMat(0xe5eeee));m.position.set(x,y+.8,z);m.scale.set(.38,.65,.28);g.add(m);mepCylinder(g,x,y+1.2,z,.02,.15,0xc1d3d8);
 }else if(d.shape==='shower12'){
  mepCylinder(g,x,y+1.1,z,.012,1.9,0xb6d0d4);mepCylinder(g,x,y+2.07,z+.08,.09,.025,c);
 }else if(d.shape==='drainHead12'){
  mepCylinder(g,x,y+.02,z,.09,.045,c);mepCylinder(g,x,y+.08,z,.065,.1,0xc7d6d6);
 }else if(d.shape==='blower12'){
  mepBox(g,x,y+.12,z,.9,.24,.55,0x426879);mepCylinder(g,x,y+.5,z,.23,.55,0x9eb5bd);mepCylinder(g,x+.22,y+1.03,z,.07,.75,c);
 }else if(d.shape==='manhole12'){
  mepBox(g,x,y,z,.9,.05,.9,0x728f9b);mepCylinder(g,x,y+.04,z,.25,.025,c);
 }else{
  const m=new THREE.Mesh(new THREE.OctahedronGeometry(.12),mepMat(c));m.position.set(x,y,z);g.add(m);
 }
 g.traverse(o=>{if(o.isMesh)o.userData.mepId=r.id;});return r;
}
function wpPending12(d){return wpSymbol12({...d,physical:false,status:'Cần đối chiếu chi tiết / datum',shape:'pending12'});}
function buildPlumbing12(){
 // Update received scope before model source controls and labels are created.
 WATER_DATA.version='V12';WATER_DATA.receivedPages=[1,56];WATER_DATA.floorRefs[13]='W16';
 WATER_DATA.sourceLimits=PLUMBING12.issues.map(i=>i.title+': '+i.text);
 for(const t of WATER_DATA.tankCells){
  const r=MEP.byId.get(t.code==='SH-1'?'W-SH-1':'W-'+t.code);if(!r)continue;
  r.group.children.forEach(m=>m.position.y-=.25);r.pos[1]= -4.6;r.bottomSource=-5.25;r.refs=['W9','W20','W21','W22','W23','W24'];
  r.status='Đã đọc đáy -5.250 m; ranh mặt bằng còn số hóa';
  r.spec+=' Đáy -5,250 m; chiều sâu nước 1,3 m; cao độ mặt nước biểu diễn -3,950 m.';
  r.note='Khối nước theo ô bể số hóa, cập nhật cốt đáy theo W20–24. Chưa dựng chi tiết mọi vách kết cấu / rốn / ống thông bể. Không tính dung tích từ hộp bao 3D. Cao độ ống thông trên có ghi 1 m và 1,2 m ở các tờ khác nhau.';
 }
 // Replace misplaced V11 roof symbols with W16 plan positions (product dimensions remain symbolic).
 for(const id of ['W-ROOF-BANK','W-ROOF-1','W-ROOF-2','W-BOOST-GROUP','W-BOOST-1','W-BOOST-2','W-PRESSURE-100','W-PUMP-GROUP','W-PUMP-1','W-PUMP-2'])wpRemove12(id);
 wpSymbol12({id:'W-PUMP-GROUP',name:'Cụm 2 bơm sinh hoạt · Q20 / H70',layer:'waterPlant',level:0,pos:[17.8,-2.1,-3.7],upstream:'W-SH-1',refs:['W7','W26','W45'],spec:'2 bơm; hút DN100, đẩy DN65; chuyển sang PPR D75.',note:'Phòng bơm W26: 5.210 × 4.300 mm. Vị trí ngang số hóa; thân bơm là ký hiệu.'});
 for(let k=1;k<=2;k++){
  const z=-4.1+(k-1)*1.03;
  wpSymbol12({id:'W-PUMP-'+k,name:'Bơm sinh hoạt '+k+' · 20 m³/h / 70 m',layer:'waterPlant',shape:'verticalPump12',level:0,pos:[17.8,-3.3,z],upstream:'W-PUMP-GROUP',refs:['W26','W45'],spec:'Bệ bê tông cao 200 mm; thân / động cơ quy ước.',note:'Theo mặt bằng và mặt cắt phòng bơm. Không phải model sản phẩm.'});
  wpRoute12({id:'W-PUMP-SUCTION-'+k,name:'Ống hút inox DN100 · bơm '+k,layer:'waterCP',level:0,diameter:.114,points:[[20.5,-4.65,z],[20.5,-3,z],[18.15,-3,z]],material:'Inox DN100 / OD114 × 3,0 mm theo W45',clashEligible:false,upstream:'W-SH-1',refs:['W26','W45'],status:'Tuyến cục bộ phòng bơm; điểm đấu thân quy ước',spec:'Ống hút DN100, luppe và Y lọc; thân phụ kiện chưa chốt.',note:'Bao ống có D ngoài theo thống kê; cốt tâm manifold / đầu bơm chưa chốt nên tuyến này được loại khỏi quét.'});
 }
 wpRoute12({id:'W-PUMP-CP-LOCAL',name:'CP-D75 cục bộ phòng bơm · +1.365',layer:'waterCP',level:0,diameter:.075,points:[[17.8,-1.935,-4.1],[16.5,-1.935,-4.1],[16.5,-1.935,-.3]],upstream:'W-PUMP-GROUP',refs:['W26','W9'],clashEligible:false,sourceElevationLiteral:'BOD=+1365 trên W26',spec:'Giữ cốt cục bộ W26; khác đoạn trên trần hầm +3.760 ở W9.',note:'Cần xác nhận điểm chuyển đứng từ cục bộ phòng bơm lên cao độ trên trần hầm; không nối chéo để khép mạng.'});
 wpSymbol12({id:'W-ROOF-BANK',name:'Cụm bồn mái · 2 × 10 m³',layer:'waterPlant',level:13,pos:[5.3,45.8,15.7],upstream:'W-CP-13',refs:['W7','W16','W45'],spec:'2 bồn inox 10 m³, bố trí theo mặt bằng W16.',note:'Đã đưa về vùng bồn mái trên lõi kỹ thuật. Hình bồn nằm ngang quy ước, chưa có model và chân đỡ sản phẩm.'});
 for(let k=1;k<=2;k++)wpSymbol12({id:'W-ROOF-'+k,name:'Bồn mái '+k+' · 10 m³',layer:'waterPlant',shape:'horizontalTank12',level:13,pos:[5.3,44.9,14.7+(k-1)*2],upstream:'W-ROOF-BANK',refs:['W16','W7','W45'],volumeSource:10,spec:'Vị trí theo scan W16; chiều dài / đường kính thân là biểu diễn.',note:'Dung tích ghi nguồn 10 m³/bồn. Không suy kích thước chế tạo hoặc tải trọng từ hình trụ trong mô hình.'});
 wpSymbol12({id:'W-BOOST-GROUP',name:'Cụm tăng áp mái · 2 bơm / bình 100 L',layer:'waterPlant',level:13,pos:[9.1,45.5,15.2],upstream:'W-ROOF-BANK',refs:['W16','W45'],spec:'2 bơm Q10 m³/h, H20 m, biến tần luân phiên / tăng cường.',note:'Theo mặt bằng mái; thân thiết bị chưa theo sản phẩm.'});
 for(let k=1;k<=2;k++)wpSymbol12({id:'W-BOOST-'+k,name:'Bơm tăng áp '+k+' · 10 m³/h / 20 m',layer:'waterPlant',shape:'verticalPump12',level:13,pos:[9.1,44.9,14.8+(k-1)*1.2],upstream:'W-BOOST-GROUP',refs:['W16','W45'],spec:'Bơm mái, cấp mạng tăng áp.',note:'Vị trí số hóa, kích thước thân quy ước.'});
 wpEquipment({id:'W-PRESSURE-100',name:'Bình tích áp 100 L',layer:'waterPlant',shape:'pressureSymbol',level:13,pos:[10.6,44.9,14.5],upstream:'W-BOOST-GROUP',refs:['W16','W45'],schematic:true,spec:'100 L; chưa có thông số áp đặt / kích thước sản phẩm.',note:'Bình quy ước theo vùng bố trí W16.'});
 for(const [id,layer,d,h,pts]of [
  ['CP','waterCP',.075,.175,[[2.75,17.8],[3.5,17.8],[3.5,14.7],[5.3,14.7]]],
  ['CW','waterCW',.05,.21,[[5.3,16.7],[3.8,16.7],[3.8,17.8],[2.75,17.8]]],
  ['CWP','waterCWP',.05,.07,[[9.1,15.2],[9.1,17.2],[4.1,17.2],[4.1,17.8]]]
 ])wpRoute12({id:'W-ROOF-LINK-'+id,name:id+' mái · tuyến mặt bằng W16',layer,level:13,diameter:d,points:pts.map(p=>[p[0],44.9+h,p[1]]),clashEligible:false,refs:['W16','W6'],upstream:id==='CP'?'W-CP-13':id==='CW'?'W-ROOF-BANK':'W-BOOST-GROUP',spec:'Nhãn nguồn BOD +'+Math.round(h*1000)+'; cần mặt cắt co / đầu bồn.',note:'Mặt bằng xác định vùng tuyến và cốt ghi chú, chưa xác định hết đường lên đầu bồn / manifold. Hình tuyến không dùng chốt khoảng hở sản phẩm.'});
 // Supply drops: use each floor's main elevation, typical detail only for fixture outlets.
 for(const f of WATER_DATA.floors){
  for(const side of ['A','B']){
   const y=LEVELS[f.level].z,h=side==='A'?f.male:f.female,base='W-BR-'+f.level+'-'+side;
   const outlets=side==='A'?[[.65,18,.2],[1.8,18,.2],[.7,20.1,.6],[.7,20.95,.6],[2.6,19.35,1.2],[2.6,20.15,1.2]]:[[8.9,18.3,.2],[9.95,18.3,.2],[9.6,21.65,.6],[10.3,21.65,.6]];
   for(let k=0;k<outlets.length;k++){const[x,z,end]=outlets[k];wpRoute12({id:'W-DROP-'+f.level+'-'+side+'-'+(k+1),name:'CW-D20 chân chờ '+side+(k+1)+' · '+LEVELS[f.level].name,layer:'waterCW',level:f.level,diameter:.02,points:[[x,y+h,z],[x,y+end,z]],upstream:base,refs:[f.ref,'W17','W25'],clashEligible:false,status:'Chi tiết chân chờ; điểm chia nhánh ngang còn sơ bộ',spec:'COD chân chờ '+Math.round(end*1000)+' mm; thân van / ống mềm chưa dựng.',note:'Đoạn đứng tại thiết bị được biểu diễn; các điểm chia nhánh ngang theo chi tiết chưa số hóa đầy đủ. Giữ cốt main theo mặt bằng riêng của tầng, không thay bằng cốt điển hình đang có khác biệt.'});}
  }
  for(let k=0;k<2;k++)wpSymbol12({id:'W-UR-'+f.level+'-'+k,name:'Tiểu nam · '+LEVELS[f.level].name+' · '+(k+1),layer:'waterFixtures',shape:'urinal12',level:f.level,pos:[2.6,LEVELS[f.level].z,19.35+k*.8],upstream:'W-BR-'+f.level+'-A',refs:[f.ref,'W17','W39'],spec:'Vị trí theo vùng WC và chi tiết điển hình.',note:'Thân thiết bị quy ước; không lấy số biểu diễn thay bảng W45.'});
 }
 // Three private supply risers and the service riser are distinct from the core downfeeds.
 for(const s of PLUMBING12.stacks.filter(s=>s.id[0]==='N'))for(let lv=10;lv<=13;lv++){
  wpRoute12({id:'W-PRIVATE-FEED-'+s.id+'-'+lv,name:'CW/CWP D32 · WC riêng '+s.id+' · '+LEVELS[lv].name,layer:'waterCWP',level:lv,diameter:.032,points:[[s.x+.55,lv===13?44.9:LEVELS[lv+1].z,s.z],[s.x+.55,LEVELS[lv].z,s.z]],upstream:lv===13?'W-BOOST-GROUP':'W-PRIVATE-FEED-'+s.id+'-'+(lv+1),flow:'forward',clashEligible:false,refs:['W7','W16',PLUMBING12.supplyRefs[lv]],spec:'Tag mặt bằng CW-D32 / nguyên lý tăng áp vùng trên.',note:'Vị trí riêng từng cụm WC phía Bắc đã được tách; DN/OD, co chuyển tại mái và điểm đấu đầu bơm chưa chốt. Không dùng bao D32 xác nhận khoảng hở.'});
 }
 for(let lv=4;lv<=13;lv++)wpRoute12({id:'W-SERVICE-RISER-'+lv,name:'CW D32 · trục phục vụ · '+LEVELS[lv].name,layer:'waterCW',level:lv,diameter:.032,points:[[13.7,lv===13?44.9:LEVELS[lv+1].z,11.9],[13.7,LEVELS[lv].z,11.9]],upstream:lv===13?'W-ROOF-BANK':'W-SERVICE-RISER-'+(lv+1),flow:'forward',refs:['W7',PLUMBING12.supplyRefs[lv]],clashEligible:false,spec:'Vùng trục phục vụ theo sơ đồ và mặt bằng.',note:'Tuyến đứng số hóa; chờ chốt DN/OD, cụm van và kết nối mái. Các nhánh đã đọc riêng cốt không bị đổi sang một cao độ chung.'});
 // Private bathrooms T10/T11: seven local heaters per W18/19 and BOQ W45.
 const privateBaths=[
  {lv:10,key:'1',x:1.2,z:.1,cw:2.665,hw:2.49,ref:'W18',dr:'W40'},
  {lv:10,key:'2A',x:11.4,z:.1,cw:2.79,hw:2.49,ref:'W18',dr:'W40'},
  {lv:10,key:'2B',x:16.9,z:.1,cw:2.79,hw:2.59,ref:'W18',dr:'W40'},
  {lv:11,key:'1',x:1.2,z:.1,cw:2.505,hw:2.505,ref:'W19',dr:'W41'},
  {lv:11,key:'2A',x:11.4,z:.1,cw:2.69,hw:2.59,ref:'W19',dr:'W41'},
  {lv:11,key:'2B',x:13.3,z:.1,cw:2.69,hw:2.59,ref:'W19',dr:'W41'},
  {lv:11,key:'3',x:22.4,z:.1,cw:2.64,hw:2.59,ref:'W19',dr:'W41'}
 ];
 for(const r of MEP.records.slice())if(/^W-(HEATER|HW)-11-/.test(r.id))wpRemove12(r.id);
 for(const b of privateBaths){
  const y=LEVELS[b.lv].z,key=b.lv+'-'+b.key,north=b.x<5?'N1':b.x>20?'N3':'N2',sx=PLUMBING12.stacks.find(s=>s.id===north).x;
  wpRoute12({id:'W-PRIVATE-CW-'+key,name:'CW D25 · WC riêng '+key,layer:'waterCW',level:b.lv,diameter:.025,points:[[sx+.55,y+b.cw,-1.25],[b.x,y+b.cw,-1.25],[b.x,y+b.cw,b.z+.8]],upstream:'W-PRIVATE-FEED-'+north+'-'+b.lv,refs:[b.ref,PLUMBING12.supplyRefs[b.lv]],clashEligible:false,sourceElevationLiteral:'BOD +'+Math.round(b.cw*1000),spec:'Cốt nhánh riêng CW theo chi tiết vùng.',note:'Cốt nguồn được giữ; đầu co và ranh qua cột / vách vẫn cần đối chiếu, chưa dùng quét.'});
  wpEquipment({id:'W-HEATER-'+key,name:'Bình nóng 20 L · T'+b.lv+' · '+b.key,layer:'waterHW',shape:'heaterSymbol',level:b.lv,pos:[b.x,y+b.hw,b.z],upstream:'W-BOOST-GROUP',refs:[b.ref,'W45'],schematic:true,spec:'Bình cục bộ 20 L; hình thân và cao độ treo quy ước theo vùng nhánh.',note:'Các tờ chi tiết có cốt CW/HW khác nhau theo đoạn. Không có trục nóng trung tâm.'});
  wpRoute12({id:'W-HW-'+key,name:'HW D20 · WC riêng '+key,layer:'waterHW',level:b.lv,diameter:.02,points:[[b.x,y+b.hw,b.z],[b.x+.6,y+b.hw,b.z],[b.x+.6,y+b.hw,b.z+1.1]],upstream:'W-HEATER-'+key,refs:[b.ref,'W6'],sourceElevationLiteral:'BOD +'+Math.round(b.hw*1000),material:'PPR PN20',clashEligible:false,spec:'Nhánh nóng cục bộ có cốt nguồn.',note:'Đường đi số hóa theo vùng chi tiết; chưa đủ đầu nối thân bình / thiết bị nên không dùng quét.'});
  wpEquipment({id:'W-PRIVATE-WC-'+key,name:'Xí bệt WC riêng · '+key,layer:'waterFixtures',shape:'toiletSymbol',level:b.lv,pos:[b.x,y,b.z+.45],refs:[b.ref,b.dr],upstream:'W-BOOST-GROUP',spec:'Vùng WC riêng theo mặt bằng chi tiết.',note:'Thiết bị giản lược.'});
  wpEquipment({id:'W-PRIVATE-LA-'+key,name:'Lavabo WC riêng · '+key,layer:'waterFixtures',shape:'basinSymbol',level:b.lv,pos:[b.x+.7,y,b.z+1.1],refs:[b.ref,b.dr],upstream:'W-HEATER-'+key,spec:'Thiết bị vùng WC riêng.',note:'Hình thân giản lược, đối chiếu W45 trước khi tính khối lượng.'});
  wpDrain12({id:'D-PRIVATE-SP-'+key,name:'Thoát xí WC riêng · '+key,layer:'drainSP',level:b.lv,diameter:.11,xy:[[b.x,b.z+.45],[b.x,b.z-.7],[sx,b.z-.7],[sx,-1.25]],endInvert:y-(b.lv===11?.64:.67),slope:b.lv===11&&b.key==='3'?.01:.02,refs:[b.dr,PLUMBING12.drainRefs[b.lv]],downstream:'D-SP-'+north+'-'+b.lv,sourceElevationLiteral:'SP-D110 · cốt / i theo vùng chi tiết',note:'XY số hóa theo vùng WC riêng. Đầu trục cuối là điểm tham chiếu; các chỗ co cần kiểm tra kích thước thực.'});
  wpDrain12({id:'D-PRIVATE-WP-'+key,name:'Thoát xám WC riêng · '+key,layer:'drainWP',level:b.lv,diameter:.06,xy:[[b.x+.7,b.z+1.1],[b.x+1,b.z+1.1],[b.x+1,b.z-.6],[sx+.2,b.z-.6],[sx+.2,-1.25]],endInvert:y-(b.lv===11?.785:.785),slope:.01,refs:[b.dr,PLUMBING12.drainRefs[b.lv]],downstream:'D-WP-'+north+'-'+b.lv,sourceElevationLiteral:'WP-D60 · i=1% theo nhánh',note:'Cốt đáy đầu trục theo chi tiết vùng; chiều dài XY số hóa nên điểm đầu nhánh cần kiểm tra lại với nhãn riêng trên scan.'});
 }
 // SP, WP and two independent ventilation networks, segmented by storey.
 const typeInfo={SP:['drainSP',.11],WP:['drainWP',.11],VP:['drainVP',.09],VPDT:['drainVPDT',.11]};
 for(const s of PLUMBING12.stacks)for(const type of s.types){
  const idx=s.types.indexOf(type),x=s.x+idx*.19,diameter=s.id[0]==='N'&&type==='WP'?.09:typeInfo[type][1];
  for(let lv=1;lv<=s.top;lv++){
   const low=lv===1?-.1:LEVELS[lv].z-1,high=lv===s.top?LEVELS[lv].z+.15:LEVELS[lv+1].z-1;
   wpRoute12({id:'D-'+type+'-'+s.id+'-'+lv,name:type+' · '+s.name+' · '+LEVELS[lv].name,layer:typeInfo[type][0],level:lv,diameter,drainage:true,points:[[x,high,s.z],[x,low,s.z]],refs:[PLUMBING12.drainRefs[lv],'W28','W39'],downstream:lv===1?'D-COLLECT-'+type+'-'+s.id:'D-'+type+'-'+s.id+'-'+(lv-1),flow:type==='VP'||type==='VPDT'?'reverse':'forward',status:'Trục đứng theo sơ đồ / vùng hộp kỹ thuật',spec:'Phân đoạn theo tầng; vị trí ngang số hóa.',note:'Trục trong HKT hoặc vùng mặt đứng theo mặt bằng. Không tự khoét sàn hoặc coi lỗ mở kế thừa đã đúng vị trí. VP và VPDT là hai hệ riêng.'});
  }
  const layer=typeInfo[type][0];
  if(type==='VP'||type==='VPDT')wpRoute12({id:'D-VENT-'+type+'-'+s.id,name:type+' vượt mái 700 mm · '+s.name,layer,level:13,diameter,drainage:true,points:[[x,LEVELS[s.top].z+.15,s.z],[x,45.6,s.z]],flow:'forward',refs:['W28','W38','W44'],status:'Đầu thông hơi vượt mái theo chi tiết',spec:'Cao hơn đỉnh mái 44,9 m là 0,7 m; điểm đầu nối / co mái cần đối chiếu.',note:'Chưa dựng lưới chống côn trùng và mọi co thông hơi. Không dùng chung VP với VPDT.'});
  if(s.id[0]==='N')wpRoute12({id:'D-VENT-'+type+'-'+s.id,name:'Thông hơi D60 · đầu trục '+s.id+' / '+type,layer:'drainVP',level:12,diameter:.06,drainage:true,points:[[x,LEVELS[11].z+.15,s.z],[x,43.9,s.z]],refs:['W28','W37','W38'],note:'T12 mặt bằng ghi VP-D60 trên vùng đầu trục; phần nối co trên mái chưa bóc đầy đủ.',spec:'Đầu trục WC riêng chuyển thông hơi, không thêm thiết bị WC lên phòng hội nghị.'});
  wpPending12({id:'D-COLLECT-'+type+'-'+s.id,name:'Điểm gom '+type+' · '+s.name,layer,level:1,pos:[x,-.1,s.z],refs:['W32','W28'],downstream:type==='SP'?'D-TK01A':type==='WP'?'D-TK03':undefined,spec:'Điểm tiếp nhận tuyến gom T1; cao độ / co chuyển phải đối chiếu.',note:'Ký hiệu điểm nối tới tuyến gom, không phải kết nối vật lý đã xác nhận.'});
 }
 // Core WC drainage. W33–37 repeat the source W39 main branch elevations.
 for(let lv=1;lv<=12;lv++){
  const y=LEVELS[lv].z,ref=PLUMBING12.drainRefs[lv],tag=' · '+LEVELS[lv].name;
  const routes=[
   ['SP-A','drainSP',.11,[[.65,18.05],[.65,18.7],[1.8,18.7],[2.95,18.7],[2.95,17.6]],lv===1?.855:.71,.02,'A'],
   ['WP-A','drainWP',.09,[[.7,21.8],[1.1,21.8],[1.1,18.25],[3.14,18.25],[3.14,17.6]],lv===1?.92:.815,.01,'A'],
   ['SP-B','drainSP',.11,[[9.95,18.3],[9.95,18.9],[8.65,18.9],[8.65,21.05]],.745,.02,'B'],
   ['WP-B','drainWP',.09,[[10.3,21.65],[10.3,21.2],[8.84,21.2],[8.84,21.05]],.775,.01,'B']
  ];
  for(const[id,layer,d,xy,depth,slope,side]of routes)wpDrain12({id:'D-BR-'+lv+'-'+id,name:(layer==='drainSP'?'Thoát xí':'Thoát xám')+' WC '+(side==='A'?'nam':'nữ')+tag,layer,level:lv,diameter:d,xy,endInvert:y-depth,slope,refs:[ref,'W39','W44'],downstream:'D-'+(layer==='drainSP'?'SP':'WP')+'-'+side+'-'+lv,sourceElevationLiteral:'BOD=-'+Math.round(depth*1000),status:lv===1?'Cốt theo vùng T1; chờ đối chiếu datum W32':'Cốt nhánh chính theo mặt bằng và chi tiết',clashEligible:lv!==1,note:'Ống dưới sàn của tầng được chọn. Đáy ống không phải cốt tim. XY số hóa từ scan; cốt điểm đầu tính theo độ dốc và chiều dài số hóa, cần kiểm lại với từng nhãn đầu thiết bị.'});
  // Smaller waste branches connect to the main at exact model endpoints.
  const branchSpecs=[
   ['UR1','drainSP',.06,[[2.6,19.35],[2.6,18.7],[1.8,18.7]],'SP-A',.02],
   ['UR2','drainSP',.06,[[2.6,20.15],[2.6,18.7],[1.8,18.7]],'SP-A',.02],
   ['LA-A','drainWP',.06,[[.7,20.1],[1.1,20.1]],'WP-A',.01],
   ['LA-B','drainWP',.06,[[9.6,21.65],[10.3,21.65]],'WP-B',.01]
  ];
  for(const[id,layer,d,xy,to,slope]of branchSpecs){
   const main=MEP.byId.get('D-BR-'+lv+'-'+to),q=xy[xy.length-1];let depth=Infinity,center=0;
   for(let i=1;i<main.points.length;i++){const a=main.points[i-1],b=main.points[i],len2=(b[0]-a[0])**2+(b[2]-a[2])**2,t=Math.max(0,Math.min(1,((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[2])*(b[2]-a[2]))/len2)),dist=Math.hypot(q[0]-a[0]-t*(b[0]-a[0]),q[1]-a[2]-t*(b[2]-a[2]));if(dist<depth){depth=dist;center=a[1]+t*(b[1]-a[1]);}}
   wpDrain12({id:'D-LOCAL-'+lv+'-'+id,name:'Nhánh '+id+tag,layer,level:lv,diameter:d,xy,endInvert:center-d/2,slope,refs:[ref,'W39'],downstream:main.id,clashEligible:lv!==1,spec:'Khớp tim tại điểm nối mô hình với main.',note:'Thân co / tê là tuyến giản lược; hình nhánh không thay chi tiết nối Y45 và chân chờ thiết bị.'});
  }
  for(const side of ['A','B']){const x=side==='A'?.65:10.25,z=side==='A'?18:18.3;wpSymbol12({id:'D-TRAP-'+lv+'-'+side,name:'Phễu / thông tắc vùng WC '+side+tag,layer:'waterFixtures',shape:'drainHead12',level:lv,pos:[x,y,z],refs:[ref,'W39','W44'],downstream:'D-BR-'+lv+'-WP-'+side,spec:'Ký hiệu vị trí phễu vùng WC; xem chi tiết.',note:'Không dùng số ký hiệu này làm thống kê phễu thiết kế.'});}
 }
 // Rain stacks: five full risers. The sixth roof outlet is a short free discharge.
 for(const s of PLUMBING12.rainStacks)for(let lv=1;lv<=13;lv++){
  const lo=lv===1?0:LEVELS[lv].z,hi=lv===13?s.top:Math.min(s.top,LEVELS[lv+1].z);
  if(hi<=lo)continue;
  wpRoute12({id:'D-RP-'+s.id+'-'+lv,name:'RP D90 · '+s.name+' · '+LEVELS[lv].name,layer:'drainRP',level:lv,diameter:.09,drainage:true,points:[[s.x,hi,s.z],[s.x,lo,s.z]],downstream:lv===1?'D-RAIN-OUTLET':'D-RP-'+s.id+'-'+(lv-1),refs:[PLUMBING12.drainRefs[lv],'W29'],spec:'Trục mưa D90; có chuyển trục riêng ở T2 phía Bắc.',note:'Phân đoạn theo tầng để lọc và tách tầng. Chưa xác nhận tất cả lỗ chừa và co giảm tốc. Xem điểm chuyển trục T2, không coi tuyến đứng đơn giản đã giải quyết cấu tạo quanh cột.'});
 }
 // Source floor-2 offsets are visible separately, not silently replaced by a straight crossing.
 for(const[id,x,z,depth]of [['N1',.25,-1.25,.63],['N2',13.05,-1.25,.57],['N3',23.1,-1.25,.685]]){
  for(const[type,layer,d,off]of [['RP','drainRP',.09,0],['WP','drainWP',.09,.19],['SP','drainSP',.11,.38]]){
   wpDrain12({id:'D-OFFSET-T2-'+id+'-'+type,name:type+' chuyển trục quanh cột · T2 '+id,layer,level:2,diameter:d,xy:[[x+off,z],[x+off,z+.65],[x+off+.7,z+.65],[x+off+.7,z]],endInvert:5.7-depth,slope:id==='N2'&&type==='SP'?0:.01,clashEligible:false,refs:['W33'],sourceElevationLiteral:'Chuyển trục; '+(id==='N2'&&type==='SP'?'SP i=0% ghi trên nguồn':'i=1%'),status:'Chuyển trục đã nhận diện; chờ chốt điểm đứng',note:'Hình chuyển trục theo scan nhưng đầu đứng và độ lệch cụ thể chưa chốt. Loại khỏi quét và giữ cảnh báo tuyến đứng bên cạnh; không báo đã né cột.'});
  }
 }
 // Roof heads, branch grades read from W38; each line terminates on an appropriate main stack.
 const roofRuns=[
  ['N1',43.2,.65,-1.25,[[.65,-1.25],[5.2,-1.25]],.55,.01,'R3'],
  ['N2',43.2,13.45,-1.25,[[13.45,-1.25],[18,-1.25]],.55,.01,'R4'],
  ['N3',43.2,23.5,-1.25,[[23.5,-1.25],[23.5,8]],.665,.01,'R5'],
  ['CORE',44.85,3.95,17.6,[[1.1,12.5],[1.1,17.6],[3.95,17.6]],.52,.005,'R1'],
  ['EAST',43.2,13.35,11.85,[[23.4,11.85],[13.35,11.85]],.675,.01,'R2'],
  ['SOUTH',44.85,8.8,21.1,[[13.2,21.1],[8.8,21.1]],.565,.01,'R1']
 ];
 for(const[id,datum,x,z,xy,depth,slope,to]of roofRuns){
  const pts=xy.slice().reverse(); // endpoints on the source stack for the first two runs are at the listed start.
  const end=pts[pts.length-1];wpDrain12({id:'D-ROOF-'+id,name:'RP D90 mái · nhánh '+id,layer:'drainRP',level:13,diameter:.09,xy:pts,endInvert:datum-depth,slope,downstream:'D-RP-'+to+'-'+(to==='R1'?13:12),refs:['W38','W29'],sourceElevationLiteral:'BOD độ sâu '+Math.round(depth*1000)+' mm; cần xác nhận dấu / datum trên W38',clashEligible:false,status:'Độ dốc mặt bằng; dấu / datum cần đối chiếu',spec:'i='+slope*100+'% theo vùng mặt bằng mái.',note:'V12 giữ cấu hình mái nhưng chưa chốt dấu BOD trên mọi nhãn W38 so với sơ đồ W29. Không dùng các nhánh mái này kết luận khoảng hở; xem nguồn khi chốt cao độ.'});
  wpSymbol12({id:'D-HEAD-'+id,name:'Cầu chắn rác / phễu mưa · '+id,layer:'waterFixtures',shape:'drainHead12',level:13,pos:[xy[xy.length-1][0],datum,xy[xy.length-1][1]],refs:['W38','W44'],downstream:'D-ROOF-'+id,spec:'D90 theo chi tiết; đầu tràn D42 riêng trên mặt bằng.',note:'Ký hiệu vùng phễu; không phải toàn bộ 12 phễu / 12 cầu chắn rác của thống kê.'});
 }
 wpRoute12({id:'D-RP-FREE-6',name:'RP6 · xả tự do mái tum',layer:'drainRP',level:13,diameter:.09,drainage:true,points:[[13.2,43.2,21.3],[13.2,42.65,21.3],[13.65,42.65,21.3]],refs:['W29','W38'],clashEligible:false,spec:'Nhánh xả tự do; không phải trục đứng thứ sáu xuống T1.',note:'Chưa có cao độ đầu xả / chi tiết bảo vệ mặt dưới được chốt.'});
 // Canteen / service waste stack with source branches; its capped T6 extension remains capped.
 for(let lv=1;lv<=12;lv++)wpRoute12({id:'D-KP-'+lv,name:'KP D90 · trục chậu rửa / phục vụ · '+LEVELS[lv].name,layer:'drainKP',level:lv,diameter:.09,drainage:true,points:[[13.05,lv===12?39.2:LEVELS[lv+1].z-.6,11.85],[13.05,lv===1?-.1:LEVELS[lv].z-.6,11.85]],refs:['W28',PLUMBING12.drainRefs[lv]],downstream:lv===1?'D-TK02':'D-KP-'+(lv-1),spec:'KP D90 theo mặt bằng; tách khỏi SP / WP.',note:'Điểm gom bếp qua tách mỡ; không gộp nước bếp vào trục mưa. BMS không dùng xác định hình đường ống.'});
 for(const[lv,depth]of [[4,.82],[5,.82],[6,.83],[7,.8],[8,.8],[9,.8],[10,.8],[11,.8],[12,.8]])wpDrain12({id:'D-KP-BR-'+lv,name:'KP nhánh phục vụ · '+LEVELS[lv].name,layer:'drainKP',level:lv,diameter:lv===6?.09:.06,xy:lv===6?[[22.7,4.5],[22.7,12.3],[13.05,12.3],[13.05,11.85]]:[[14.5,12.5],[13.05,12.5],[13.05,11.85]],endInvert:LEVELS[lv].z-depth,slope:.01,refs:[PLUMBING12.drainRefs[lv],'W28'],downstream:'D-KP-'+lv,clashEligible:lv!==6,status:lv===6?'Ống chờ bịt đầu khu căn tin':'Nhánh phục vụ theo vùng mặt bằng',note:lv===6?'W34 chỉ ống chờ bịt đầu cho bếp / pha chế. Chưa dựng mạng bếp hoàn chỉnh; đường kính đoạn chờ chính D90, hình nhánh này chỉ minh họa vùng và bị loại khỏi quét.':'Cốt đáy theo vùng nhánh; XY số hóa. Không thay thế từng đầu ống của chi tiết thiết bị.'});
 // Basement sumps and eight pumps; source dimensions retained separately from pump body symbols.
 for(const s of PLUMBING12.sumps){
  wpBox12({id:'D-SUMP-'+s.id,name:s.name+' · '+s.w+' × '+s.d+' × '+(s.top-s.bottom).toFixed(2)+' m',layer:'drainPlant',shape:'sump12',level:0,pos:[s.x,s.bottom,s.z],size:[s.w,s.top-s.bottom,s.d],manhole:true,waterHeight:.45,refs:['W31',s.ref,'W29'],spec:'FL đáy '+s.bottom.toFixed(3)+' m; nắp -3,300 m. Hai bơm / hố, Q10 m³/h, H15 m.',note:'Hộp kích thước theo chi tiết hố; vị trí ngang theo scan. Thể hiện dung tích vùng hố, chưa dựng vỏ / lớp bảo vệ và model bơm chính xác.',signals:['Mô phỏng thiết kế: 1/3 mức khởi động bơm trực','Mô phỏng thiết kế: 2/3 mức khởi động tăng cường','Hai bơm luân phiên; theo W29']});
  for(let k=1;k<=2;k++)wpSymbol12({id:'D-SUMP-PUMP-'+s.id+'-'+k,name:'Bơm chìm hố '+s.id+' · số '+k,layer:'drainPlant',shape:'submersible12',level:0,pos:[s.x+(k===1?-.23:.23),s.bottom+.08,s.z],downstream:'D-SUMP-DISCHARGE-'+s.id,refs:[s.ref,'W45'],spec:'Q10 m³/h; H15 m; thân ký hiệu.',note:'Bơm thoát mưa / nước tràn hầm. Không có lệnh điều khiển thiết bị thật.'});
  wpRoute12({id:'D-SUMP-DISCHARGE-'+s.id,name:'Ống đẩy hố '+s.id+' · chờ chốt DN50 / D90',layer:'drainRP',level:0,diameter:.05,drainage:true,points:[[s.x,s.bottom+.4,s.z],[s.x,-3.65,s.z],[s.x+.8,-3.65,s.z]],clashEligible:false,refs:[s.ref,'W31','W45'],downstream:'D-RAIN-OUTLET',spec:'Chi tiết ghi WP-DN50; sơ đồ / thống kê còn D90 và D110.',note:'Bao D50 chỉ là tuyến tham chiếu cục bộ; không dùng phép quét để khẳng định kích thước chưa thống nhất.'});
 }
 // Drain channels shown as reference envelopes, not pipe-cylinder substitutes.
 for(const[id,x,z,w,d]of [['WEST',-29.1,6,.3,18],['SW',-16,14.6,24,.3],['EAST',24.7,8,.3,20],['SE',19.5,25.4,10,.3]]){
  wpBox12({id:'D-CHANNEL-'+id,name:'Rãnh thu B300 · hầm '+id,layer:'drainRP',shape:'channel12',level:0,pos:[x,-3.6,z],size:[w,.3,d],refs:['W31','W44'],waterHeight:.1,spec:'B300; độ dốc theo từng đoạn mặt bằng; nắp 1000 × 400 mm.',note:'Hình bao tuyến rãnh số hóa, chưa dựng biến thiên đáy và đầy đủ 85 tấm nắp thống kê. Không dùng hình hộp này kiểm tra thủy lực hoặc khối lượng.'});
 }
 // Treatment cells below T1, source W46 sections. They remain excluded until walls/openings are coordinated.
 for(const t of PLUMBING12.treatmentCells)wpBox12({id:'D-'+t.id,name:t.id+' · '+t.name,layer:'drainTreatment',shape:'treatment12',level:1,pos:[t.x,-2.9,t.z],size:[t.w,4.25,t.d],waterHeight:3.5,manhole:true,refs:['W46','W47','W32'],volumeSource:t.volume,spec:'Đáy -2,900 m; mặt nước +0,600; dưới nắp +1,350 / nền T1 +1,500. '+(t.volume?'Nhãn dung tích '+t.volume+' m³.':'Ngăn tách mỡ theo chi tiết.'),note:'Bố cục L và ngăn theo W46, XY quy về trục nhà xấp xỉ. Vách / ô mở chưa là cấu kiện bê tông đã phối hợp. Nhãn ngăn và tổng 30 m³ W28 chưa thống nhất, không tính tổng dung tích từ hình hộp.'});
 for(let k=1;k<=2;k++){
  wpSymbol12({id:'D-STP-PUMP-'+k,name:'Bơm nước thải xử lý · '+k,layer:'drainTreatment',shape:'submersible12',level:1,pos:[1+(k===1?-.2:.2),-2.85,14.5],downstream:'D-STP-OUTLET',refs:['W47','W48','W50'],spec:'0,75 kW, 380 V; 2 bơm theo chi tiết thiết bị.',note:'Thân bơm ký hiệu. Không áp thông số bơm hầm Q10/H15 cho bơm xử lý.'});
  wpSymbol12({id:'D-STP-BLOWER-'+k,name:'Máy thổi khí · '+k,layer:'drainTreatment',shape:'blower12',level:1,pos:[4+(k-1)*1.2,1.5,17.6],refs:['W47','W48','W50'],spec:'1,5 kW; 380 V; 2 máy theo hồ sơ.',note:'Vị trí vùng thiết bị theo chi tiết, chưa xác nhận khoảng hở bảo trì / vỏ tiêu âm thực.'});
 }
 wpPending12({id:'D-STP-OUTLET',name:'Điểm nước thải sau khử trùng / đo lưu lượng',layer:'drainTreatment',level:1,pos:[.8,.6,13.1],refs:['W46','W54','W56'],downstream:'D-CITY-WASTE',spec:'Đấu nối ngoài nhà sau xử lý sơ bộ.',note:'Chờ quy đổi chính xác hệ cao độ và chi tiết tuyến đẩy ra hố đo; không nối chéo từ bể ra đường.'});
 for(const[id,name,x,z]of [['D-CITY-WASTE','Đấu nối nước thải · HTC1',-32,1],['D-RAIN-OUTLET','Đấu nối nước mưa · HTC1',-32,0],['D-WATER-METER','Đồng hồ cấp nước DN25 · cấp C',-31,-2]]){
  wpSymbol12({id,name,layer:id==='D-WATER-METER'?'waterPlant':'drainPlant',shape:'manhole12',level:1,pos:[x,0,z],refs:id==='D-WATER-METER'?['W52','W53']:['W54','W55','W56'],spec:id==='D-WATER-METER'?'DN25 cấp C; nhánh từ D200 thủy cục qua D90 / D50 theo W53.':'Hai ống D200 tách nước mưa / nước thải vào HTC1; xem cao độ bản gốc.',note:'Vị trí đấu nối ngoài nhà là ký hiệu tham chiếu. Cao độ thành phố và cốt ±0,000 chưa chốt phép quy đổi, không đặt mạng ngầm giả.'});
 }
 // All new pipe records carry explicit material and a source. Do not relabel old wiring.
 for(const r of MEP.records.filter(r=>r.water)){
  if(r.drainage&&!r.material)r.material=r.layer==='drainVP'||r.layer==='drainVPDT'?'uPVC thông hơi':'uPVC PN8 theo W45; đấu nối ngoài nhà PN10 theo W54';
  if(r.layer==='waterFixtures')r.status='Thiết bị giản lược · đối chiếu tờ chi tiết';
  if(r.id.startsWith('W-WC-')||r.id.startsWith('W-LA-')){r.refs=[...new Set([...r.refs,'W17','W39','W45'])];r.note='Hình thiết bị giản lược theo vùng WC; chân chờ tham chiếu W17/25. Đối chiếu riêng tầng 1 và bảng W45 trước khi đếm khối lượng hoặc đặt hàng.';}
  if(r.id.startsWith('W-BR-'))r.note=r.note.replace('Chi tiết 5000 chưa có; chưa dựng co / lỗ xuyên được xác nhận.','Đã nhận chi tiết W17/39; các cốt khác nhau được giữ trong danh sách đối chiếu V12. Chưa chốt mọi lỗ xuyên / kích thước co.');
  if(r.id.startsWith('W-CP-')&&!r.id.includes('H-MAIN')){r.refs=[...new Set([...r.refs,'W16','W26'])];r.note=r.note.replace('Vị trí vẫn cần chi tiết 5000 để chốt;','Đã nhận W17/26; vẫn cần đối chiếu lỗ chừa / tọa độ trục;');}
  if(/^W-SERVICE-\d+$/.test(r.id)){r.upstream='W-SERVICE-RISER-'+r.level;r.note='Nhánh theo cốt đọc trên mặt bằng từng tầng. Trục phục vụ được thêm theo vùng HKT, còn cần chốt co và DN/OD. Không nối tắt qua dầm / vách.';}
 }
}
