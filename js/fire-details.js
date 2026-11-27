/* Secondary equipment and source-linked interfaces. */
'use strict';
function fGauge(g,p){const m=hMesh(g,new THREE.CylinderGeometry(.045,.045,.018,12),p,0xdce4df);m.rotation.x=Math.PI/2;hRod(g,hAdd(p,[0,0,.012]),hAdd(p,[.018,.022,.012]),.004,0x424e58);}
for(const r of FIRE.records.filter(r=>r.category==='co2Bottle')){
 const p=r.pos;fGauge(r.group,hAdd(p,[0,.74,.05]));for(const h of [-.25,.3])hRing(r.group,hAdd(p,[0,h,0]),[0,1,0],.145,.009,0xb6c5c8);fTag(r);
}
for(const r of FIRE.records.filter(r=>['pumpElectric','pumpDiesel','pumpJockey'].includes(r.category))){fGauge(r.group,hAdd(r.pos,[.15,.48,.7]));fTag(r);}
for(const z of FIRE_DATA.gasZones){
 const lv=z.level,ff=LEVELS[lv].z,refs=['F'+(66+lv),'F81','F82'],panel=MEP.byId.get('F-FAEX-'+z.key),selector=MEP.byId.get('F-GAS-'+z.key+'-SELECTOR'),pilot=MEP.byId.get('F-PILOT-'+z.key);
 const start=fPort(pilot,'main',hAdd(pilot.pos,[0,.32,0]),'pilot'),release=fPort(selector,'pilot',hAdd(selector.pos,[0,.15,.07]),'pilot');fRoute('F-PILOT-LINE-'+z.key,lv,start,release,{diameter:.008,dn:6,kind:'pilot',layer:'fireGas',family:'gas',zone:z.key,refs,note:'Ống kích / van điện từ24V biểu diễn; không nối lẫn với ống phân phối CO₂.'});
 const sw=fBoxDevice({id:'F-GAS-PS-'+z.key,name:'Công tắc áp báo xả · '+z.room,shape:'gasPressureSwitch',category:'gasPressureSwitch',family:'gas',layer:'fireGasControls',level:lv,pos:hAdd(selector.pos,[.15,.12,0]),size:[.08,.1,.07],zone:z.key,refs});fLogical(sw.id+'-MON',lv,fAt(panel),fAt(sw),refs,'Giám sát áp xả · vùng CO₂');
 for(const[k,dx]of [['gasBell',-.4],['gasHorn',-.65]]){const r=fBoxDevice({id:'F-'+k+'-'+z.key,name:(k==='gasBell'?'Chuông':'Còi')+' CO₂ · '+z.room,shape:'gasSounder',category:k,family:'gas',layer:'fireGasControls',level:lv,pos:[z.bank[0]+dx,ff+2.35,z.bank[1]],size:[.13,.13,.08],zone:z.key,refs});fLogical(r.id+'-SIGNAL',lv,fAt(panel),fAt(r),refs,'Cảnh báo riêng vùng CO₂');}
 for(const [type,text]of [['gasEvacuate','DI TẢN'],['gasNoEntry','CẤM VÀO']]){const r=MEP.byId.get('F-'+type+'-'+z.key),g=fLocalGroup(r),m=fLabel(g,text,.29,.09,'#fff3dd','#a52d37');m.position.z=.08;fTag(r);}
}
for(let n=1;n<=4;n++){
 const p=[5.64+(n-1)*.18,-1.25,18.15],r=fValve('F-AV-'+n,0,p,'alarm',{category:'alarmValve',refs:['F45','F59','F60'],sourceTag:'Alarm valve '+n,spec:'Van báo cháy · DN100; bộ thử/xả/đồng hồ biểu diễn'});fGauge(r.group,hAdd(p,[.12,.15,.04]));fTag(r);
 const riser=MEP.byId.get('F-SPR'+n+'-N0'),base=MEP.byId.get('F-SPR'+n+'-BASE'),oldTo=base.to;
 // Insert the alarm valve in series. Rebuild the same registered route and
 // update both graph representations so the branch cannot bypass the valve.
 base.to=fAt(r);base.downstream=r.id;base.points[base.points.length-1]=p.slice();base.points=hClean(base.points);base.renderPartsFire=hParts(base.points,base.diameterOuter);base.lengthM=hPathLength(base.renderPartsFire);base.group.clear();base.coordinationBoxes=[];
 for(const part of base.renderPartsFire){const c=MEP_LAYERS[base.layer][1];if(part.kind==='line')hRod(base.group,part.a,part.b,base.diameterOuter,c);else hMesh(base.group,new THREE.TubeGeometry(new WP13Arc(H_V(part.center),H_V(part.radial),H_V(part.normal),part.angle),8,base.diameterOuter/2,8,false),[0,0,0],c);base.coordinationBoxes.push(hBound(hPartPoints(part),base.diameterOuter/2));}fPort(base,'end',p);fTag(base);
 const link=FIRE.links.find(l=>l.route===base.id);link.to=fAt(r);FIRE.graph.get(base.id)?.delete(oldTo.id);FIRE.graph.get(oldTo.id)?.delete(base.id);if(!FIRE.graph.has(r.id))FIRE.graph.set(r.id,new Set());FIRE.graph.get(base.id).add(r.id);FIRE.graph.get(r.id).add(base.id);
 fRoute(r.id+'-OUT',0,fAt(r),fAt(riser),{dn:100,diameter:.114,refs:['F59','F60'],name:'Van báo cháy → SPR'+n,note:'Vị trí/cao độ bộ van biểu diễn; cần đối chiếu mặt cắt lắp đặt.'});
}
// Representative supports, explicitly excluded from quantity take-off and clashes.
for(const r of FIRE.records.filter(r=>r.category==='duct'&&!r.riser&&r.lengthM>8).slice()){
 const part=r.renderPartsFire.find(p=>p.kind==='line'&&Math.abs(p.a[1]-p.b[1])<.01&&H_D(p.a,p.b)>3);if(!part)continue;
 const p=H_P(H_V(part.a).lerp(H_V(part.b),.5)),s=fRec({id:r.id+'-HANGER',name:'Giá treo ống gió PCCC · đại diện',shape:'fireSupport',category:'support',family:r.family,layer:'fireSupports',level:r.level,pos:p,physical:true,clashEligible:false,refs:['F120'],spec:'Giá và ty biểu diễn; không nhân số lượng để thay BOQ'}),w=(r.width||.5)+.2;
 hRod(s.group,hAdd(p,[-w/2,-(r.height||.3)/2-.04,0]),hAdd(p,[w/2,-(r.height||.3)/2-.04,0]),.025,0x94a9ae);for(const dx of [-w/2,w/2])hRod(s.group,hAdd(p,[dx,-(r.height||.3)/2-.04,0]),hAdd(p,[dx,.55,0]),.012,0x94a9ae);fTag(s);
}
const fireLift=fRec({id:'F-FIREFIGHTER-LIFT',name:'Thang máy chữa cháy · liên kết lõi hiện hữu',shape:'fireLiftInterface',category:'fireLiftInterface',family:'safety',layer:'fireSafety',level:1,pos:[9.7,2.5,13.7],physical:false,clashEligible:false,refs:['F62','F63'],spec:'1000kg; cabin2100×1100; cửa1100×2300 E30; hành trình39m/60s; cửa sập700×700',note:'Thuộc tính nguồn liên kết lõi thang có sẵn; không dựng thêm cabin/thang độc lập. Vị trí thang áp dụng, lệnh recall, I/O và chế độ lực lượng chữa cháy cần xác nhận.'});
const liftLabel=fLabel(fireLift.group,'THANG CHỮA CHÁY',1.2,.18,'#fff1d6','#a6323d');liftLabel.position.set(...fireLift.pos);fTag(fireLift);
FIRE.pending.push({id:'F-MOD-06',text:'Phối hợp mái: bệ PAF03 lùi0,4m về phía A so với tâm biểu diễn ban đầu; tuyến nối SEF01 đi xuống trước khi rẽ vào trục. Đầu xả SEF01/02 đề xuất tâm+47,80m. Đây là phương án mô hình để tránh bao bồn/dàn nóng và tạo khoảng thu–xả, cần duyệt mặt cắt/model trước thi công.',refs:['F114','F115','F120']});

for(const r of MEP.records.filter(r=>r.water&&r.fire))FIRE.legacyLinks.push({fire:'F-TANK-PHASES',existing:r.id,relation:'Khoang theo Q2.5, cần ánh xạ với342/54m³ CC15; không cộng tự động.',refs:['W9','F59']});
