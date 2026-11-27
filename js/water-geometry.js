/* V11 plumbing builders. Pipes use centre-line elevations, never tray BOT.
   Product symbols / unconfirmed envelopes remain visible but are excluded from clash review. */
'use strict';
function wpPipe(d){
 if(!(d.diameter>0))throw Error('Invalid water OD '+d.id);
 d.material=d.material||({waterCP:'PPR PN16',waterHW:'PPR PN20'}[d.layer]||'PPR PN10');
 const r=mepRecord({...d,shape:'route',water:true,elevationBasis:'CENTERLINE',diameterOuter:d.diameter,geometrySource:'Số hóa XY từ scan; cốt / D theo ghi chú nguồn'}),g=r.group,col=MEP_LAYERS[r.layer][1];
 for(let i=1;i<r.points.length;i++){
  const a=new THREE.Vector3(...r.points[i-1]),b=new THREE.Vector3(...r.points[i]),v=b.clone().sub(a),len=v.length();if(len<1e-6)continue;
  if([v.x,v.y,v.z].filter(v=>Math.abs(v)>1e-6).length!==1)throw Error('Unconfirmed diagonal water route '+r.id);
  const m=new THREE.Mesh(new THREE.CylinderGeometry(r.diameter/2,r.diameter/2,len,12),mepMat(col));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());m.userData.mepId=r.id;g.add(m);
 }
 r.pos=r.points[0].slice();r.spec=(d.spec||'')+' D bao dựng = '+Math.round(r.diameter*1000)+' mm. '+(d.sourceElevationLiteral?'Giữ nhãn nguồn '+d.sourceElevationLiteral+'; cốt tim theo W6.':'Đoạn đứng phân theo tầng, chưa có lỗ chừa xác nhận.');
 return r;
}
function wpEquipment(d){
 const r=mepRecord({...d,water:true,clashEligible:false,geometrySource:'Ký hiệu 3D / hình bao quy ước; không dùng quét va chạm hay lấy kích thước sản phẩm'}),g=r.group,[x,y,z]=r.pos,c=MEP_LAYERS[r.layer][1];
 if(r.shape==='waterCell'){
  const m=mepBox(g,x,y,z,r.size[0],r.size[1],r.size[2],r.fire?0x5babae:0x3383bc);m.material.transparent=true;m.material.opacity=.36;m.material.depthWrite=false;
 }else if(r.shape==='tankSymbol'){
  const m=mepCylinder(g,x,y+.7,z,.72,1.4,0xc5d9df);m.material.transparent=true;m.material.opacity=.55;m.material.depthWrite=false;mepCylinder(g,x,y+1.42,z,.3,.05,c);mepBox(g,x,y+.04,z,1.7,.08,1.7,0x527989);
 }else if(r.shape==='pumpSymbol'){
  mepBox(g,x,y+.07,z,.7,.14,.46,0x284c60);const m=mepCylinder(g,x,y+.32,z,.19,.5,c);m.rotation.x=Math.PI/2;mepBox(g,x,y+.3,z-.36,.3,.36,.25,0x72909d);
 }else if(r.shape==='valveSymbol'){
  mepCylinder(g,x,y,z,.048,.11,c);mepBox(g,x,y+.1,z,.22,.035,.05,0xd8c16a);
 }else if(r.shape==='heaterSymbol'){
  mepBox(g,x,y,z,.45,.34,.28,0xe8eeee);mepBox(g,x,y-.1,z+.15,.13,.06,.02,0xf69b75);
 }else if(r.shape==='basinSymbol'){
  mepBox(g,x,y+.79,z,.55,.12,.42,0xe7efef);mepBox(g,x,y+.855,z,.4,.012,.27,0x9fb9bf);mepCylinder(g,x,y+.91,z-.13,.018,.12,0xb5cbd2);
 }else if(r.shape==='toiletSymbol'){
  mepBox(g,x,y+.35,z-.16,.4,.7,.16,0xe1e9e8);const m=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),mepMat(0xebf1ed));m.scale.set(.42,.22,.6);m.position.set(x,y+.4,z+.04);g.add(m);
 }else if(r.shape==='pressureSymbol'){
  mepCylinder(g,x,y+.4,z,.23,.8,0x8dabc8);
 }else{
  const m=new THREE.Mesh(new THREE.OctahedronGeometry(.12),mepMat(c));m.position.set(x,y,z);g.add(m);
 }
 g.traverse(m=>{if(m.isMesh)m.userData.mepId=r.id;});return r;
}
function buildWater11(){
 // Remove only the inherited, unlocated water-tank placeholder, not the RC foundation system.
 for(let j=objects.length-1;j>=0;j--){const m=objects[j];if(m.userData.name==='Bể nước ngầm · hình khối sơ bộ'){m.parent?.remove(m);objects.splice(j,1);}}
 for(const t of WATER_DATA.tankCells){const id=t.code==='SH-1'?'W-SH-1':'W-'+t.code;
  wpEquipment({id,name:'Bể '+(t.code==='SH-1'?'sinh hoạt 1':t.code.replace('-',' '))+' · '+t.volumeSource.toLocaleString('vi-VN')+' m³ ghi trên W9',layer:'waterPlant',shape:'waterCell',level:0,pos:[t.x,-4.35,t.z],size:[t.w,1.3,t.d],volumeSource:t.volumeSource,waterDepthSource:1.3,pixelBounds:t.pixelBounds,fire:t.code!=='SH-1',schematic:true,refs:['W9','W7'],status:'Đã đọc dung tích; cao độ đáy / vỏ bể chờ mặt cắt',spec:'Thể tích giữ theo nhãn bản vẽ. 1,3 m là chiều sâu nước ghi trên W9; không phải chiều cao kết cấu bể.',note:'Hình nước bán trong suốt theo ô mặt bằng số hóa. Cao độ neo dưới hầm và ranh hộp bao là quy ước; chưa mô hình tường / đáy / nắp bể và các đường thông bể DN200. Không lấy dung tích từ kích thước hộp 3D. Cần các tờ chi tiết bể sau trang 15.'});
 }
 wpEquipment({id:'W-PUMP-GROUP',name:'Cụm 2 bơm sinh hoạt lên mái',layer:'waterPlant',shape:'node',level:0,pos:[18.8,-2.3,-3.1],upstream:'W-SH-1',refs:['W7','W9'],schematic:true,status:'Quan hệ nguồn theo sơ đồ',spec:'02 bơm, 01 làm việc + 01 dự phòng luân phiên; Q=20 m³/h, H=70 m.',note:'Ký hiệu quan hệ nguồn; chưa có kích thước / bản vẽ chi tiết phòng bơm để chốt hình bao sản phẩm.'});
 for(let k=1;k<=2;k++)wpEquipment({id:'W-PUMP-'+k,name:'Bơm sinh hoạt '+k+' · 20 m³/h / 70 m',layer:'waterPlant',shape:'pumpSymbol',level:0,pos:[18.1+(k-1)*1.4,-3.3,-3.1],size:[.7,.6,.8],upstream:'W-PUMP-GROUP',schematic:true,refs:['W7','W9'],status:'Thông số theo sơ đồ; thân bơm ký hiệu',spec:'Q=20 m³/h; H=70 m. Hai bơm luân phiên: 01 LV + 01 DP.',note:'Vùng phòng bơm số hóa từ W9. Thân, chân bơm và khoảng cách đặt là ký hiệu, không phải kích thước chế tạo. Không mô phỏng lệnh vận hành thật.'});
 wpEquipment({id:'W-ROOF-BANK',name:'Cụm bồn mái · 2 × 10 m³',layer:'waterPlant',shape:'node',level:13,pos:[15,45.4,.5],schematic:true,upstream:'W-CP-13',refs:['W7'],status:'Chờ mặt bằng định vị tum–mái',spec:'2 bồn inox, mỗi bồn 10 m³. Sơ đồ ghi mái +44,900; tum +43,200.',note:'Ký hiệu 3D đặt tham chiếu trên vùng mái để đọc hệ thống. Chưa có mặt bằng mái P-1008; không xác nhận vị trí, kích thước, tải trọng hay chân bồn. Không nối các ống mái thành tuyến thi công tự suy diễn.'});
 for(let k=1;k<=2;k++)wpEquipment({id:'W-ROOF-'+k,name:'Bồn mái '+k+' · 10 m³ · ký hiệu chờ định vị',layer:'waterPlant',shape:'tankSymbol',level:13,pos:[15.5+(k-1)*3,44.9,.5],size:[1.7,1.5,1.7],volumeSource:10,schematic:true,upstream:'W-ROOF-BANK',refs:['W7'],status:'Ký hiệu không theo tỷ lệ sản phẩm',spec:'Dung tích 10 m³/bồn theo W7; 2 bồn. Không suy ra kích thước sản phẩm từ thể tích.',note:'Chỉ là ký hiệu 3D tham chiếu; chiều cao / đường kính biểu diễn không có giá trị thiết kế. Cần mặt bằng mái và chi tiết chân / bồn, đường cấp–xả–tràn.'});
 wpEquipment({id:'W-BOOST-GROUP',name:'Cụm 2 bơm tăng áp mái',layer:'waterPlant',shape:'node',level:13,pos:[12.5,45.8,1],schematic:true,upstream:'W-ROOF-BANK',refs:['W7'],status:'Quan hệ nguồn tăng áp theo sơ đồ',spec:'02 bơm Q=10 m³/h, H=20 m; bình áp 100 L.',note:'Ký hiệu nhóm bơm để tra nguồn CWP, không phải thiết bị vật lý riêng.'});
 for(let k=1;k<=2;k++)wpEquipment({id:'W-BOOST-'+k,name:'Bơm tăng áp '+k+' · 10 m³/h / 20 m',layer:'waterPlant',shape:'pumpSymbol',level:13,pos:[12.5,44.9,1+(k-1)*1.3],schematic:true,upstream:'W-BOOST-GROUP',refs:['W7'],status:'Chờ định vị cụm tăng áp mái',spec:'02 bơm luân phiên / tăng cường, Q=10 m³/h, H=20 m; cấp tăng áp WC T10–12.',note:'Thông số theo nguyên lý W7. Ký hiệu đặt cạnh bồn để đọc quan hệ; chưa chốt vị trí và kích thước cụm bơm trên mái.'});
 wpEquipment({id:'W-PRESSURE-100',name:'Bình áp lực 100 L · ký hiệu',layer:'waterPlant',shape:'pressureSymbol',level:13,pos:[11,44.9,1],schematic:true,upstream:'W-ROOF-BANK',refs:['W7'],status:'Thông số dung tích; chờ cấu tạo',spec:'100 L theo W7.',note:'Hình trụ quy ước, chưa có kích thước bình, áp suất cài đặt hoặc vị trí lắp được xác nhận.'});
 // CP riser: plan W9 has a basement offset; do not bridge it to upper HKT1 with an invented diagonal.
 for(let lv=0;lv<14;lv++){
  const x=lv===0?3.3:2.75,z=lv===0?17.4:17.8,lo=lv===0?.46:LEVELS[lv].z,hi=lv===13?44.9:LEVELS[lv+1].z;
  wpPipe({id:'W-CP-'+lv,name:'CP · lên mái D75 · '+LEVELS[lv].name,layer:'waterCP',level:lv,diameter:.075,material:'PPR PN16',points:[[x,lo,z],[x,hi,z]],refs:['W7',WATER_DATA.floorRefs[lv]],upstream:lv===0?'W-PUMP-GROUP':'W-CP-'+(lv-1),flow:'up',status:'D75 theo hồ sơ; định vị ngang số hóa',spec:'CP/PPR D75 PN16 theo thuyết minh W7.',note:'Trục tại cụm HKT1: điểm đọc xấp xỉ pixel 686/1437 trên W11 (trục 1=565, 5=1605; B=1168, C=1634), quy về X≈2,75 / Z≈17,8 m. Không đặt ở tâm thang bộ. Vị trí vẫn cần chi tiết 5000 để chốt;  chưa có lỗ mở / ống lồng được chốt. Giữ cảnh báo xuyên sàn. Đoạn hầm có định vị khác; co nối giữa hầm và tầng 1 cần chi tiết, không nối chéo tự chọn.'});
 }
 for(const side of ['A','B']){
  const x=side==='A'?2.75:8.5,z=side==='A'?17.8:21.2,label=side==='A'?'WC nam · HKT1':'WC nữ · HKT2';
  for(const zone of ['LOW','HIGH'])for(let lv=zone==='LOW'?1:6;lv<14;lv++){
   wpPipe({id:'W-CW-'+side+'-'+zone+'-'+lv,name:'CW '+(zone==='LOW'?'cấp vùng dưới':'cấp vùng trên')+' · '+label+' · '+LEVELS[lv].name,layer:'waterCW',level:lv,diameter:.05,material:'PPR PN10',points:[[x+(zone==='HIGH'?.16:0),LEVELS[lv].z,z],[x+(zone==='HIGH'?.16:0),lv===13?44.9:LEVELS[lv+1].z,z]],flow:'down',upstream:'W-ROOF-BANK',refs:['W7',WATER_DATA.floorRefs[lv]],clashEligible:false,status:'Chờ xác nhận DN50 / OD và cụm trục',spec:'W7 thuyết minh PP-R 50 PN10; tag đứng ghi DN50. Bao tạm D50, chưa tự đổi thành D63.',note:'W6 có bảng DN50 ↔ PP-R OD63 trong khi bảng riêng W7 dùng DN50 / OD50. Giữ mâu thuẫn để xác nhận, không dùng bao D50 này quét xung đột. Cụm trục vùng áp lực được biểu diễn từ sơ đồ; chưa bóc đủ mọi co / liên kết cân bằng áp.'});
  }
  for(let lv=10;lv<14;lv++)wpPipe({id:'W-CWP-'+side+'-'+lv,name:'CWP tăng áp · '+label+' · '+LEVELS[lv].name,layer:'waterCWP',level:lv,diameter:.032,material:'PPR PN10',points:[[x+.32,LEVELS[lv].z,z],[x+.32,lv===13?44.9:LEVELS[lv+1].z,z]],flow:'down',upstream:'W-BOOST-GROUP',refs:['W7',WATER_DATA.floorRefs[lv]],clashEligible:false,status:'Cụm trục tăng áp số hóa sơ bộ',spec:'Dựng D32 theo nhãn CWP; cần xác nhận DN/OD và bố trí cụm ống.',note:'Phân hệ tăng áp cấp WC T10–12 theo W7; chưa chốt định vị từng ống trong hộp kỹ thuật và các co mái nên chưa đưa vào quét.'});
  wpEquipment({id:'W-PRV-'+side+'-6',name:'Cụm van giảm áp · '+label+' · vùng tầng 6',layer:'waterPlant',shape:'valveSymbol',level:6,pos:[x,19.15,z],schematic:true,refs:['W7'],status:'Vị trí sơ đồ; chờ chi tiết cụm van',spec:'Sơ đồ ghi cụm van giảm áp DN50 tại vùng tầng 6.',note:'Cao độ lắp thân van và hình bao quy ước; không đặt thông số áp suất đầu ra khi chưa có thiết kế chi tiết.'});
 }
 // Physical 25 mm main WC branches, with each floor's explicit source centre-line mark.
 for(const f of WATER_DATA.floors){const y=LEVELS[f.level].z;
  for(const side of ['A','B']){
   const h=side==='A'?f.male:f.female,pts=side==='A'?[[2.75,y+h,17.8],[2.75,y+h,18.15],[1.15,y+h,18.15],[1.15,y+h,21.75],[.55,y+h,21.75]]:[[8.5,y+h,21.2],[10.65,y+h,21.2],[10.65,y+h,18.05],[8.55,y+h,18.05]],up=f.level>=10?'W-CWP-'+side+'-'+f.level:'W-CW-'+side+'-'+(f.level<=6?'LOW':'HIGH')+'-'+f.level;
   const r=wpPipe({id:'W-BR-'+f.level+'-'+side,name:'CW D25 · '+(side==='A'?'WC nam':'WC nữ')+' · '+LEVELS[f.level].name,layer:'waterCW',level:f.level,diameter:.025,material:'PPR PN10',points:pts,heightFFL:h,sourceElevationLiteral:'BOD=+'+Math.round(h*1000),refs:[f.ref,'W6','W7'],upstream:up,status:'Đã đọc D25 / cốt; XY số hóa sơ bộ',spec:'Ống nhánh chính WC. Cốt tim FFL +'+h.toFixed(3)+' m.',note:'Nhánh chính theo mặt bằng, chưa phải toàn bộ dây ống đến từng thiết bị. Không tự lặp cốt tầng điển hình: T1 nam 2.475 / nữ 2.990; T3 nữ 2.840. W6 quy định cốt ống cấp tính theo tâm so với sàn hoàn thiện, dù mặt bằng dùng nhãn BOD. Chi tiết 5000 chưa có; chưa dựng co / lỗ xuyên được xác nhận.'});
   const p=pts[1];wpEquipment({id:'W-VALVE-'+f.level+'-'+side,name:'Van khóa D25 · '+(side==='A'?'WC nam':'WC nữ')+' · '+LEVELS[f.level].name,layer:'waterFixtures',shape:'valveSymbol',level:f.level,pos:p.slice(),upstream:r.id,refs:[f.ref],status:'Ký hiệu van; chờ kích thước sản phẩm',spec:'Van khóa PPR D25 theo mặt bằng.',note:'Hình van và tay vận hành quy ước, không dùng quét khoảng hở bảo trì.'});
  }
  // Representative sanitary fixtures follow the WC zones. Their exact counts and product bodies await enlarged detail 5000.
  for(const side of ['A','B'])for(let k=0;k<2;k++){
   const x=side==='A'?.65+k*1.15:8.9+k*1.05,z=side==='A'?18:18.3;
   wpEquipment({id:'W-WC-'+f.level+'-'+side+'-'+k,name:'Xí bệt minh họa · '+LEVELS[f.level].name+' · '+side+(k+1),layer:'waterFixtures',shape:'toiletSymbol',level:f.level,pos:[x,y,z],upstream:'W-BR-'+f.level+'-'+side,refs:[f.ref],status:'Thiết bị biểu diễn; chờ tờ chi tiết WC',spec:'Hình / số thiết bị là minh họa vùng cấp; không phải thống kê thiết bị thiết kế.',note:'Không dựng ống thoát từ ký hiệu thiết bị cấp nước. Hình bao và cao độ thiết bị chưa có mã sản phẩm; không tham gia quét.'});
   wpEquipment({id:'W-LA-'+f.level+'-'+side+'-'+k,name:'Lavabo minh họa · '+LEVELS[f.level].name+' · '+side+(k+1),layer:'waterFixtures',shape:'basinSymbol',level:f.level,pos:[side==='A'?.7:9.6+k*.7,y,side==='A'?20.1+k*.85:21.65],upstream:'W-BR-'+f.level+'-'+side,refs:[f.ref],status:'Thiết bị biểu diễn; chờ tờ chi tiết WC',spec:'Hình bao / số lượng quy ước, chưa chốt khối lượng.',note:'Cần chi tiết cấp nước vệ sinh và mã sản phẩm để xác định chân chờ, ống mềm, chiều cao lắp.'});
  }
 }
 // Main basement CP section has a source elevation; offset endpoints are retained as a review item.
 wpPipe({id:'W-CP-H-MAIN',name:'CP D75 trên trần hầm · BOD +3.760',layer:'waterCP',level:0,diameter:.075,material:'PPR PN16',points:[[16.2,.46,-.3],[7.2,.46,-.3],[7.2,.46,17.4],[3.3,.46,17.4]],heightFFL:3.76,sourceElevationLiteral:'BOD=+3760',refs:['W9','W6'],upstream:'W-PUMP-GROUP',status:'Đã đọc cốt / D; tuyến XY số hóa',spec:'Đoạn CP-D75 ghi BOD +3.760 so FFL hầm −3.300 = tim +0.460 m.',note:'Giữ đoạn ngang và điểm đổi hướng số hóa từ W9. Chưa nối manifold bơm, ống hút DN100 inox hoặc chuyển từ hầm sang HKT1 tầng 1 khi chưa có chi tiết.'});
 // Service-riser branches only where the elevation is readable. They are not extended to every room by copying a floor.
 for(const [lv,h]of [[7,2.7],[8,2.7],[10,2.7],[11,2.7],[12,2.59]]){
  wpPipe({id:'W-SERVICE-'+lv,name:'CW D20 · phòng phục vụ · '+LEVELS[lv].name,layer:'waterCW',level:lv,diameter:.02,points:[[13.7,LEVELS[lv].z+h,11.9],[13.7,LEVELS[lv].z+h,14.4],[15.1,LEVELS[lv].z+h,14.4]],heightFFL:h,sourceElevationLiteral:'BOD=+'+Math.round(h*1000),refs:[WATER_DATA.floorRefs[lv],'W6'],upstream:'W-ROOF-BANK',status:'Đã đọc cốt; còn điểm đấu trục',spec:'Ống CW-D20 tới chậu rửa / phòng phục vụ.',note:'Dựng phần nhánh đọc rõ, chưa dựng một trục CW32 liên tục qua các vùng chưa định vị. Không nối tắt qua dầm / vách để hoàn thành hình mạng.'});
 }
 // W15 explicitly labels four local 20 L heaters at T11; no central HW riser is invented.
 for(const [k,x,z,h]of [[1,1,-.7,2.69],[2,12.2,-1.1,2.59],[3,13.3,-1.1,2.59],[4,22.5,-.7,2.69]]){
  wpEquipment({id:'W-HEATER-11-'+k,name:'Bình nước nóng 20 L · T11 · '+k,layer:'waterHW',shape:'heaterSymbol',level:11,pos:[x,35.7+h,z],size:[.45,.34,.28],upstream:'W-BOOST-GROUP',refs:['W15'],status:'20 L theo W15; vị trí / thân minh họa',spec:'Bình nước nóng cục bộ 20 L theo nhãn trên mặt bằng T11.',note:'Thân và cao độ lắp bình chưa có chi tiết sản phẩm; không dùng quét. Không suy ra có trục nước nóng trung tâm từ chú thích chung.'});
  wpPipe({id:'W-HW-11-'+k,name:'HW-D20 cục bộ · T11 · '+k,layer:'waterHW',level:11,diameter:.02,points:[[x,35.7+h,z],[x+.65,35.7+h,z],[x+.65,35.7+h,z+.9]],heightFFL:h,sourceElevationLiteral:'BOD=+'+Math.round(h*1000),upstream:'W-HEATER-11-'+k,refs:['W15','W6'],clashEligible:false,status:'Cốt đọc theo vùng; chờ chi tiết ống quanh bình',spec:'HW D20, PPR PN20. Không phải mạng HW tập trung.',note:'Dạng nhánh minh họa quanh bình, chưa trích đủ dây ống chi tiết nên không đưa vào quét xung đột.'});
 }
}
