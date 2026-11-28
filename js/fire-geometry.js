/* V17 physical PCCC layers and connected, editable centre-line networks. */
'use strict';
const FIRE={records:[],links:[],nodes:[],graph:new Map(),family:'all',showLogical:false,showSupports:false,baselineIds:MEP.records.map(r=>r.id),pending:FIRE_DATA.unresolved.slice(),legacyLinks:[]};
Object.assign(MEP_LAYERS,{
 fireWater:['Chữa cháy nước · ống / van','#e85b53','fire'],fireHeads:['Sprinkler 68°C','#ffb17d','fire'],fireCabinet:['Họng / bình / trụ chữa cháy','#d33748','fire'],firePlant:['Bơm / bể PCCC','#b84748','fire'],
 fireGas:['CO₂ · bình / ống / đầu xả','#e6a9c4','fire'],fireGasControls:['CO₂ · tủ / đầu báo riêng','#efa1a7','fire'],fireAlarm:['Báo cháy / loa','#ffce6d','fire'],fireEmergency:['EXIT / SC / biển thấp','#6ee4a0','fire'],
 fireSmoke:['Hút khói · EI60','#d77862','fire'],firePressure:['Tạo áp · EI60','#91b4e5','fire'],fireMakeup:['Khí bù · EI60','#9bceb1','fire'],fireControls:['Tủ quạt / van / giám sát','#c0a4f4','fire'],fireCables:['Quan hệ loop / cáp','#dda5e8','fire'],fireSafety:['SĐTN / ngăn cháy / tiếp cận','#d9e19a','fire'],fireSupports:['Giá treo PCCC','#77939e','fire']
});MEP.systems.fire=true;
for(const[k,v]of Object.entries(MEP_LAYERS))if(v[2]==='fire'){MEP.groups[k]=k!=='fireCables'&&k!=='fireSupports';$('mepLayerChecks').insertAdjacentHTML('beforeend',`<label class="check"><input type="checkbox" data-mep-layer="${k}" ${MEP.groups[k]?'checked':''}><i style="background:${v[1]}"></i>${v[0]}</label>`);}
const F_G={sphere:new THREE.SphereGeometry(1,12,8),head:new THREE.CylinderGeometry(.034,.034,.015,12),disc:new THREE.CylinderGeometry(.062,.062,.012,16)};
function fRec(d){const r=mepRecord({fire17:true,status:'Theo scan · cần phối hợp',refs:[],note:FIRE_DATA.scope,elevationStatus:'Cao độ phối hợp biểu diễn; xem bản gốc',...d});FIRE.records.push(r);return r;}
function fTag(r){r.group.traverse(m=>{if(m.isMesh||m.isLine)m.userData.mepId=r.id;});return r;}
function fPort(r,key,p,kind='wet'){r.ports=r.ports||{};r.ports[key]={point:p.slice(),kind};return {id:r.id,port:key};}
function fAt(r,key='main'){return {id:typeof r==='string'?r:r.id,port:key};}
function fPoint(a){const p=MEP.byId.get(a.id)?.ports?.[a.port]?.point;if(!p)throw Error('PCCC missing port '+a.id+'/'+a.port);return p.slice();}
function fLink(route,from,to,kind){FIRE.links.push({route,from:{...from},to:{...to},kind});for(const[a,b]of [[route,from.id],[route,to.id]]){if(!FIRE.graph.has(a))FIRE.graph.set(a,new Set());if(!FIRE.graph.has(b))FIRE.graph.set(b,new Set());FIRE.graph.get(a).add(b);FIRE.graph.get(b).add(a);}}
function fNode(id,level,p,layer='fireWater',family='water',kind='wet',visible=true){const r=fRec({id,name:'Chạc / điểm nối '+id,shape:'fireJunction',level,pos:p,layer,family,kind,physical:visible,clashEligible:false,category:'junction',refs:[FIRE_DATA.floorRefs[Math.max(0,level)].water]});fPort(r,'main',p,kind);if(visible){const m=hMesh(r.group,F_G.sphere,p,MEP_LAYERS[layer][1]);m.scale.setScalar(.02);}FIRE.nodes.push(r.id);return fTag(r);}
function fRoute(id,level,from,to,opt={}){
 const layer=opt.layer||'fireWater',family=opt.family||'water',kind=opt.kind||'wet',D=opt.diameter||.032,ps=hClean(opt.points||hOrth(fPoint(from),fPoint(to)));
 if(ps.length<2)throw Error('PCCC zero route '+id);
 const r=fRec({id,name:opt.name||'Ống '+(opt.dn?'DN'+opt.dn+' · ':'')+id,shape:'route',category:'pipe',layer,family,level,kind,pos:ps[0],points:ps,diameterOuter:D,DN:opt.dn||Math.round(D*1000),refs:opt.refs||[FIRE_DATA.floorRefs[Math.max(0,level)].water,'F61'],...opt,from,to,upstream:from.id,downstream:to.id});
 fRenderPipe(r);
 fPort(r,'start',ps[0],kind);fPort(r,'end',ps[ps.length-1],kind);fLink(id,from,to,kind);return fTag(r);
}
function fRenderPipe(r){
 const D=r.diameterOuter;r.group.clear();r.renderPartsFire=hParts(r.points,D);r.lengthM=hPathLength(r.renderPartsFire);r.coordinationBoxes=[];
 for(const part of r.renderPartsFire){const color=MEP_LAYERS[r.layer][1];let m;if(part.kind==='line')m=hRod(r.group,part.a,part.b,D,color);else m=hMesh(r.group,new THREE.TubeGeometry(new WP13Arc(H_V(part.center),H_V(part.radial),H_V(part.normal),part.angle),8,D/2,8,false),[0,0,0],color);if(m)m.userData.fireRoute=true;r.coordinationBoxes.push(hBound(hPartPoints(part),D/2));}
 fTag(r);
}
function fDuct(id,level,from,to,w,h,opt={}){
 const layer=opt.layer||'fireSmoke',family=opt.family||'smoke',ps=hClean(opt.points||hOrth(fPoint(from),fPoint(to)));
 const r=fRec({id,name:opt.name||'Ống gió PCCC '+id,level,shape:'route',category:'duct',layer,family,kind:'duct',width:w,height:h,pos:ps[0],points:ps,refs:opt.refs||[FIRE_DATA.floorRefs[Math.max(0,level)].air,'F120'],fireRating:'EI60 theo phạm vi bản vẽ',...opt,from,to,upstream:from.id,downstream:to.id});
 r.renderPartsFire=hParts(ps,Math.max(w,h));r.lengthM=hPathLength(r.renderPartsFire);r.coordinationBoxes=[];
 for(const part of r.renderPartsFire){hRectPart(r.group,part,w,h,MEP_LAYERS[layer][1]);const pts=hPartPoints(part);const box=new THREE.Box3().setFromPoints(pts.map(H_V));box.expandByVector(new THREE.Vector3(w/2,h/2,w/2));r.coordinationBoxes.push({min:H_P(box.min),max:H_P(box.max)});}
 fPort(r,'start',ps[0],'duct');fPort(r,'end',ps[ps.length-1],'duct');fLink(id,from,to,'duct');return fTag(r);
}
function fLogical(id,level,from,to,refs,role){const a=fPoint(from),b=fPoint(to),y=LEVELS[Math.max(level,0)].z+Math.min(LEVELS[Math.max(level,0)].h-.3,3.05),pts=hClean([a,[a[0],y,a[2]],[b[0],y,a[2]],[b[0],y,b[2]],b]);const r=fRec({id,name:role,shape:'route',category:'logical',family:'alarm',layer:'fireCables',level,pos:a,points:pts,physical:false,clashEligible:false,logicalOnly:true,refs,note:'Quan hệ kết nối biểu diễn; không phải tuyến cáp thi công hoặc địa chỉ được cấp.'});const geo=new THREE.BufferGeometry().setFromPoints(pts.map(H_V));const m=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0xdda5e8,clippingPlanes:[cutPlane],transparent:true,opacity:.65}));r.group.add(m);r.from=from;r.to=to;fLink(id,from,to,'logical');return fTag(r);}
function fCeil(lv,x=10,z=10){if(lv===0)return x<0||z<0||x>23.6?3:4.4;if(lv===13)return 1.5;return HVAC_DATA.ceilings[lv]||2.7;}
// CC-16 places the floor valve / flow-switch assembly at the suspended distribution.
// CC-17 gives sprinkler offsets, not an absolute pipe elevation for every floor.
// Keep the provisional ceiling datum visible; never reuse a fixture's low mounting
// level as the horizontal distribution level. Roof piping is a separate technical zone.
function fWaterLevel(lv,x=6.4,z=18.15){
 return LEVELS[lv].z+Math.min(LEVELS[lv].h-.3,fCeil(lv,x,z)+(lv===0?-.25:.19));
}
function fWaterBasis(lv){return 'CC-16/CC-17: phân phối treo cao; tim ống phối hợp theo trần mô hình, chưa có cốt tuyệt đối được xác nhận'+(lv===13?' · khu kỹ thuật mái':'');}
function fWallPos(lv,x,z,h,yaw=0){const y=LEVELS[lv].z+h,host=hNearestWall(lv,x,z,y,yaw);if(!host||host.distance>.9)return {p:[x,y,z],host:null,yaw};const k=host.isX?0:2,p=[x,y,z],v=host.isX?x:z,side=v>=host.plane?1:-1;p[k]=(side>0?host.box.max:host.box.min)[host.isX?'x':'z']+side*.055;return {p,host:host.mesh.userData.wallHostId||host.mesh.uuid,yaw:host.isX?(side>0?Math.PI/2:-Math.PI/2):(side>0?0:Math.PI)};}
function fLocalGroup(r){const g=new THREE.Group();g.position.set(...r.pos);g.rotation.y=r.yaw||0;r.group.add(g);return g;}
function fLabel(g,text,w,h,color='#058657',bg='#f3fff6'){const cv=document.createElement('canvas');cv.width=512;cv.height=Math.round(512*h/w);const c=cv.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,cv.width,cv.height);c.fillStyle=color;c.font='bold '+Math.round(cv.height*.55)+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,cv.width/2,cv.height/2,cv.width*.94);const mat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide,clippingPlanes:[cutPlane]});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);g.add(m);return m;}
function fBoxDevice(d){const r=fRec(d),g=fLocalGroup(r),s=d.size||[.32,.4,.12];mepBox(g,0,0,0,...s,MEP_LAYERS[d.layer][1]);mepBox(g,0,0,s[2]/2+.005,s[0]*.8,s[1]*.55,.01,0x263b43);fPort(r,'main',d.pos,d.family==='water'?'wet':'signal');return fTag(r);}
function fValve(id,lv,p,type='butterfly',extra={}){const r=fRec({id,name:type==='flow'?'Công tắc dòng chảy':type==='dry'?'Họng khô DN65':'Van '+type,shape:'fireValve',level:lv,pos:p,layer:'fireWater',family:'water',category:type==='dry'?'dryOutlet':type==='flow'?'flowSwitch':'valve',refs:[FIRE_DATA.floorRefs[lv].water,'F59','F60'],...extra});hRod(r.group,[p[0]-.09,p[1],p[2]],[p[0]+.09,p[1],p[2]],.12,0xb7bfc1,true);hRing(r.group,[p[0]-.07,p[1],p[2]],[1,0,0],.09,.012);hRing(r.group,[p[0]+.07,p[1],p[2]],[1,0,0],.09,.012);hRod(r.group,p,hAdd(p,[0,.15,0]),.025,0xa4b4b9);hRing(r.group,hAdd(p,[0,.15,0]),[0,1,0],.11,.009,0xcf2e42);fPort(r,'main',p,extra.kind||'wet');return fTag(r);}
function fSprinkler(lv,s,i){const under=s.type==='underDuct',up=s.type==='upright'||under,y=LEVELS[lv].z+(under?2.05:up?(lv===0?fCeil(lv,s.x,s.z)-.12:LEVELS[lv].h-.38):fCeil(lv,s.x,s.z)-.12),p=[s.x,y,s.z],r=fRec({id:`F-SP-${lv}-${i+1}`,name:(under?'Sprinkler hướng lên dưới ống gió':up?'Sprinkler hướng lên':'Sprinkler hướng xuống')+' · 68°C',shape:'sprinkler',category:under?'headUnderDuct':up?'headUpright':'headPendant',family:'water',layer:'fireHeads',level:lv,pos:p,sourceSymbol:s,temperatureC:68,refs:['F'+(45+lv),'F61'],spec:'68°C · loại đầu theo ký hiệu scan; DN nhánh biểu diễn',elevationStatus:under?'Dưới ống gió · cốt +2,05 m kế thừa, cần đối chiếu đáy ống gió':up?'Trên trần · dưới sàn kết cấu khoảng 0,18 m theo mô hình':'Tâm phần tử nhạy nhiệt dưới trần 0,12 m · CC-17 cho phép 0,08–0,30 m; cốt trần đang phối hợp'});
 const sign=up?1:-1,port=hAdd(p,[0,-sign*.1,0]);hRod(r.group,port,hAdd(p,[0,sign*.035,0]),.021,0xcba258);const disc=hMesh(r.group,F_G.head,hAdd(p,[0,sign*.065,0]),0xc9a150);const bulb=hMesh(r.group,F_G.sphere,p,0xe82d43);bulb.scale.set(.013,.035,.013);for(const x of [-.03,.03])hRod(r.group,hAdd(p,[x,-.035,0]),hAdd(p,[x,.055,0]),.009,0xc9a150);fPort(r,'main',port,'wet');return fTag(r);}
function fBuildWater(){
 const tank=fRec({id:'F-TANK-PHASES',name:'Bể PCCC · 342 m³ + 54 m³ (2 giai đoạn)',shape:'fireTankSymbol',family:'water',category:'tankSymbol',layer:'firePlant',level:0,pos:[24,-5.1,-1],physical:false,clashEligible:false,spec:'342 m³ giai đoạn 1; 54 m³ giai đoạn 2; nối đáy DN100',refs:['F59','F64'],note:'Khối ký hiệu bể, vị trí / mặt cắt cần đối chiếu. Chưa gán 396 m³ hữu dụng hiện tại.'});
 const body=mepBox(tank.group,24,-5.1,-1,4.5,1.2,4.5,0x668b9e);body.material.transparent=true;body.material.opacity=.22;fPort(tank,'main',[25,-3.8,-3.7]);fTag(tank);
 const suction=fNode('F-HEADER-SUCTION',0,[25,-2.9,-3.7],'firePlant','water'),discharge=fNode('F-HEADER-DISCHARGE',0,[25,-1.85,-.45],'firePlant','water');
 fRoute('F-TANK-LINK',0,fAt(tank),fAt(suction),{diameter:.219,dn:200,layer:'firePlant',physical:false,clashEligible:false,note:'Đường hút nối bể ký hiệu; chưa có hình học khoang bể xác nhận.'});
 for(const[k,x,cat]of [['FP1',24,'pumpElectric'],['FP2',25.35,'pumpDiesel'],['JP',26.5,'pumpJockey']]){
  const p=[x,-2.78,-2.1],small=k==='JP',r=fRec({id:'F-'+k,name:k==='FP1'?'FP1 · Bơm điện':k==='FP2'?'FP2 · Bơm diesel':'JP · Bơm bù áp',shape:'firePump',category:cat,family:'water',layer:'firePlant',level:0,pos:p,size:[small?.55:1.1,.85,1.6],flowM3H:small?5:198,headM:small?80:75,spec:small?'Q5 m³/h · H80 m (CC15), H85 m (KL01)':'Q198 m³/h · H75 m',refs:['F59','F60','F64','F135']});const g=r.group;mepBox(g,x,-3.22,-2.1,small?.7:1.2,.15,1.8,0x75878d);hRod(g,[x,-2.85,-2.6],[x,-2.85,-1.65],small?.25:.5,0xb83942);mepCylinder(g,x,-2.9,-1.48,small?.19:.32,.45,0xd0434c);mepBox(g,x,-2.82,-2.9,small?.35:.66,.6,small?.4:.75,k==='FP2'?0x343f49:0x9c3540);if(k==='FP2'){hRod(g,[x,-2.6,-2.9],[x,-1.7,-2.9],.07,0x6d7f84,true);mepBox(g,x+.3,-3.05,-2.7,.4,.22,.8,0xd9a550);}const a=fPort(r,'suction',[x,-2.9,-3]),b=fPort(r,'discharge',[x,-2.38,-1.2]);fTag(r);
  fRoute('F-'+k+'-SUCTION',0,fAt(suction),a,{diameter:small?.06:.168,dn:small?50:150,layer:'firePlant'});const v=fValve('F-'+k+'-CHECK',0,[x,-1.85,-1.2],'check',{layer:'firePlant'});fRoute('F-'+k+'-OUT',0,b,fAt(v),{diameter:small?.06:.168,dn:small?50:150,layer:'firePlant'});fRoute('F-'+k+'-HEADER',0,fAt(v),fAt(discharge),{diameter:small?.06:.168,dn:small?50:150,layer:'firePlant'});
  fBoxDevice({id:'F-CP-'+k,name:'Tủ bơm '+k,shape:'firePanel',category:'pumpPanel',family:'water',layer:'fireControls',level:0,pos:[23.2,-1.9,-3.5+(k==='FP1'?0:k==='FP2'?1:2)],size:[.2,.7,.5],refs:['F59','F64'],signals:['Điều khiển tại tủ bơm; module FIRE PUMP là giám sát, không phải lệnh khởi động từ BMS']});
 }
 const pv=fRec({id:'F-PV500',name:'Bình tích áp 500 L',shape:'fireVessel',category:'pressureVessel',family:'water',layer:'firePlant',level:0,pos:[26.4,-2.3,-.6],refs:['F59'],spec:'500 L · không phải bình tăng áp sinh hoạt'});mepCylinder(pv.group,26.4,-2.3,-.6,.36,1.4,0xb23647);fPort(pv,'main',[26.4,-2.9,-.6]);fTag(pv);fRoute('F-PV-LINK',0,fAt(discharge),fAt(pv),{diameter:.06,dn:50,layer:'firePlant'});
 const risers={};for(const n of [1,2,3,4]){
  const last=n===2||n===4?6:13,x=5.64+(n-1)*.18,z=18.15;
  for(let lv=0;lv<=last;lv++){
   const p=[x,LEVELS[lv].z+Math.min(LEVELS[lv].h-.3,3),z],node=fNode(`F-SPR${n}-N${lv}`,lv,p);node.sourceTag='SPR'+n+' DN100';risers[n+'-'+lv]=node;
   if(lv===0)fRoute(`F-SPR${n}-BASE`,0,fAt(discharge),fAt(node),{diameter:.114,dn:100,points:[fPoint(fAt(discharge)),[x,-1.85,-.45],[x,-1.85,z],p],riser:true,refs:['F45','F59']});
   else{const prev=risers[n+'-'+(lv-1)];fRoute(`F-SPR${n}-T${lv}`,lv,fAt(prev),fAt(node),{diameter:.114,dn:100,riser:true,refs:['F59',FIRE_DATA.floorRefs[lv].water]});}
  }
 }
 for(let lv=0;lv<14;lv++){
  const zoneFeeds={};for(const side of [0,1]){
   const z=18.15+side*.3,y=fWaterLevel(lv,6.4,z),basis={elevationStatus:fWaterBasis(lv),elevationBasis:'CENTERLINE',distribution:true};
   const v=fValve('F-ZONE-'+lv+'-'+side,lv,[6.4,y,z],'butterfly',basis),fs=fValve('F-FLOW-'+lv+'-'+side,lv,[6.7,y,z],'flow',basis);
   fRoute('F-ZONE-IN-'+lv+'-'+side,lv,fAt(risers[(side?3:1)+'-'+lv]),fAt(v),{dn:100,diameter:.114,points:hOrth(fPoint(fAt(risers[(side?3:1)+'-'+lv])),fPoint(fAt(v)),[1,0,2]),...basis,refs:[FIRE_DATA.floorRefs[lv].water,'F59','F60']});
   fRoute('F-ZONE-FLOW-'+lv+'-'+side,lv,fAt(v),fAt(fs),{dn:100,diameter:.114,...basis,refs:[FIRE_DATA.floorRefs[lv].water,'F60']});zoneFeeds[side]=fs;
  }
  const src=FIRE_DIGITIZED.sprinklers[45+lv]||[],heads=src.map((s,i)=>fSprinkler(lv,s,i)),buckets=new Map();
  for(const head of heads){const s=head.sourceSymbol,area=s.z<11.7?'front':s.x>13.4?'right':'core',row=Math.round(s.z/.55),key=area+'-'+row;if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(head);}
  let j=0;for(const row of buckets.values()){
   row.sort((a,b)=>a.pos[0]-b.pos[0]);const first=row[0],idx=lv>6?(first.pos[0]>13.4?3:1):(first.pos[2]<11.7?first.pos[0]>13.4?2:1:first.pos[0]>13.4?4:3),source=zoneFeeds[idx===2||idx===4?1:0],y=fWaterLevel(lv,first.pos[0],first.pos[2]),z=first.pos[2];
   let last=source;for(let k=0;k<row.length;k++){
    const head=row[k],p=[head.pos[0],y,z],same=H_D(fPoint(fAt(last)),p)<1e-6,node=same?last:fNode(`F-TEE-${lv}-${j}-${k}`,lv,p);if(!same)fRoute(`F-BR-${lv}-${j}-${k}`,lv,fAt(last),fAt(node),{diameter:k?.034:.048,dn:k?25:40,points:hOrth(fPoint(fAt(last)),p,[1,0,2]),distribution:true,elevationBasis:'CENTERLINE',elevationStatus:fWaterBasis(lv)});
    fRoute(`F-DROP-${lv}-${j}-${k}`,lv,fAt(node),fAt(head),{diameter:.027,dn:20,points:hOrth(p,fPoint(fAt(head)),[2,0,1])});last=node;
   }j++;
  }
  const fs=zoneFeeds[0];
  const p=[5.62,LEVELS[lv].z+1.2,17.5],cab=fRec({id:'F-CH1-'+lv,name:'CH1 · Tủ họng 2 cuộn DN50',shape:'fireCabinet',category:'hoseCabinet',family:'water',layer:'fireCabinet',level:lv,pos:p,size:[.6,1.2,.2],refs:[FIRE_DATA.floorRefs[lv].water,'F60'],spec:'600×1200×180 chi tiết; KL sâu 200 mm · 2 vòi 20 m · lăng D50×D13'});const g=cab.group;mepBox(g,...p,.6,1.2,.2,0xa92537);mepBox(g,p[0],p[1],p[2]+.11,.54,1.13,.02,0xe0c6c5);for(const dy of [-.25,.25]){hRing(g,hAdd(p,[0,dy,.14]),[0,0,1],.2,.027,0xe8dfc9);hRod(g,hAdd(p,[-.15,dy,.16]),hAdd(p,[.15,dy,.16]),.025,0xd6c9ad);}const inlet=fPort(cab,'main',hAdd(p,[-.3,0,0]));fTag(cab);fRoute('F-CH1-FEED-'+lv,lv,fAt(fs),inlet,{diameter:.06,dn:50,terminalBranch:true,elevationStatus:'Nhánh cục bộ: đi ngang trên cao rồi hạ đứng ngay tại đầu vào tủ · CC-16'});
  // HR is a drain collector, physically separate from the dry fire brigade riser.
  const hr=fNode('F-HR-'+lv,lv,[6.65,LEVELS[lv].z+.45,18.45],'fireWater','water','drain');if(lv>0)fRoute('F-HR-VERTICAL-'+lv,lv,fAt('F-HR-'+(lv-1)),fAt(hr),{diameter:.042,dn:32,kind:'drain',name:'HR · Thu xả thử DN32',riser:true});const drain=fValve('F-DRAIN-TEST-'+lv,lv,[6.6,LEVELS[lv].z+.8,18.15],'ball',{kind:'drain'});fRoute('F-TEST-HR-'+lv,lv,fAt(drain),fAt(hr),{diameter:.034,dn:25,kind:'drain',name:'DN25 xả thử → HR'});
  if(lv<13){const dry=fValve('F-DRY-OUT-'+lv,lv,[11.9,LEVELS[lv].z+1.25,15.2],'dry',{kind:'dry'});const dn=fNode('F-DRY-N'+lv,lv,[12.4,LEVELS[lv].z+1.25,15.2],'fireWater','water','dry');fRoute('F-DRY-BR-'+lv,lv,fAt(dn),fAt(dry),{dn:65,diameter:.076,kind:'dry'});if(lv)fRoute('F-DRY-RISER-'+lv,lv,fAt('F-DRY-N'+(lv-1)),fAt(dn),{dn:100,diameter:.114,kind:'dry',riser:true,refs:['F59','F60']});}
 }
 for(const[i,x,z]of [[1,-3.2,.5],[2,25,21.3]]){
  const r=fRec({id:'F-HYDRANT-'+i,name:'Trụ ngoài nhà 3 cửa DN100',shape:'fireHydrant',category:'hydrant',family:'water',layer:'fireCabinet',level:1,pos:[x,.7,z],refs:['F46','F60']});mepCylinder(r.group,x,.7,z,.09,1.2,0xc22d3e);hRod(r.group,[x-.24,.9,z],[x+.24,.9,z],.095,0xc22d3e);fPort(r,'main',[x,.1,z]);fTag(r);fRoute('F-HYDRANT-FEED-'+i,0,fAt(discharge),fAt(r),{diameter:.114,dn:100,refs:['F46','F59'],note:'Tuyến ngoài nhà nối biểu diễn; cao độ chôn / đấu nối cần kiểm tra tổng mặt bằng.'});
 }
 for(let i=0;i<3;i++){const x=i===0?-4:i===1?25.8:-1.8,z=i===0?1:i===1?21.6:1;const r=fRec({id:'F-FDC-'+i,name:i===2?'Trụ tiếp nước họng khô':'Trụ tiếp nước chữa cháy',shape:'fireFDC',category:'fdc',family:'water',layer:'fireCabinet',level:1,pos:[x,1.25,z],refs:['F46','F60'],spec:'2 cửa DN65 · cao độ theo chi tiết 1250/700 mm cần đối chiếu'});hRod(r.group,[x,.1,z],[x,1.25,z],.114,0xc52f42);hRod(r.group,[x-.22,1.25,z],[x+.22,1.25,z],.076,0xc52f42);fPort(r,'main',[x,.1,z],i===2?'dry':'wet');fTag(r);fRoute('F-FDC-CONN-'+i,0,fAt(r),i===2?fAt('F-DRY-N0'):fAt(discharge),{diameter:.114,dn:100,kind:i===2?'dry':'wet',refs:['F59','F60'],note:'Đấu nối ngoài nhà sơ bộ theo nguyên lý; không có quan hệ với tuyến HR.'});}
}
function fDetector(id,lv,p,type,refs,extra={}){const r=fRec({id,name:{smoke:'Đầu khói địa chỉ',smokeAbove:'Đầu khói trên trần',heat:'Đầu nhiệt địa chỉ',conventionalHeat:'Đầu nhiệt thường qua CZ',gasSmoke:'Khói thường · vùng CO₂',gasHeat:'Nhiệt thường · vùng CO₂'}[type],shape:'fireDetector',category:type,family:type.startsWith('gas')?'gas':'alarm',layer:type.startsWith('gas')?'fireGasControls':'fireAlarm',level:lv,pos:p,refs,...extra});const g=r.group;mepCylinder(g,...p,.095,.025,0xe4e6e0);mepCylinder(g,p[0],p[1]-.025,p[2],.067,.04,0xf2ece2);const bulb=hMesh(g,F_G.sphere,hAdd(p,[.045,-.046,0]),type.includes('Heat')||type.includes('heat')?0xef9138:0xe03545);bulb.scale.setScalar(.012);fPort(r,'main',p,'signal');return fTag(r);}
function fBuildAlarm(){
 const facp=fBoxDevice({id:'F-IRIS',name:'IRIS · Trung tâm báo cháy 4 loop',shape:'firePanel',category:'facp',family:'alarm',layer:'fireAlarm',level:1,pos:[14.15,2.9,12.4],size:[.56,.8,.2],refs:['F27','F40','F41','F43'],spec:'4×250 địa chỉ; loop4 chưa phân vùng · nguồn 24 VDC; 24 h + 1 h theo hồ sơ'});
 for(let lv=0;lv<14;lv++){
  const list=FIRE_DIGITIZED.detectors[26+lv]||[],loop=FIRE_DATA.loops.find(l=>l.floors.includes(lv)).id;let last=fAt(facp);
  for(let i=0;i<list.length;i++){
   const s=list[i],type=s.type,h=type==='smokeAbove'?LEVELS[lv].h-.28:fCeil(lv,s.x,s.z)-.055;
   const r=fDetector(`F-DET-${lv}-${i+1}`,lv,[s.x,LEVELS[lv].z+h,s.z],type,['F'+(26+lv),'F40','F41'],{loop,sourceSymbol:s,address:null,sourceTag:s.type==='heat'?'H':s.type==='smokeAbove'?'S-TR':'S',spec:(s.type==='conventionalHeat'?'H thường, qua CZ · số nhánh chưa chốt':'Loop '+loop+' · địa chỉ chưa cấp')});
   fLogical('F-LOOP-'+lv+'-'+i,lv,last,fAt(r),r.refs,'Loop '+loop+' · tuyến biểu diễn');last=fAt(r);
  }fLogical('F-LOOP-RETURN-'+lv,lv,last,fAt(facp),['F40'],'Trở về IRIS · quan hệ logic');
  if(lv<13)for(let i=0;i<2;i++){
   const p=i===0?[.8,11.1]:[12,11.5],mount=fWallPos(lv,p[0],p[1],1.25,0),m=fBoxDevice({id:`F-MCP-${lv}-${i}`,name:'MCP150 · Nút nhấn báo cháy',category:'mcp',shape:'fireMCP',family:'alarm',layer:'fireAlarm',level:lv,pos:mount.p,yaw:mount.yaw,wallHost:mount.host,size:[.12,.12,.065],loop,refs:[FIRE_DATA.floorRefs[lv].alarm,'F41','F99'],elevationStatus:'BC16:1250 mm; EX16:1500 mm · giữ BC16, cần thống nhất'});fLogical(m.id+'-LINK',lv,fAt(facp),fAt(m),['F40'],'MCP → loop');
   const sp=fWallPos(lv,p[0]+.3,p[1],Math.min(LEVELS[lv].h-.3,2.5),0),sound=fBoxDevice({id:`F-SOUNDER-${lv}-${i}`,name:'Còi / đèn báo cháy',category:'sounder',shape:'fireSounder',family:'alarm',layer:'fireAlarm',level:lv,pos:sp.p,yaw:sp.yaw,wallHost:sp.host,size:[.16,.2,.1],refs:[FIRE_DATA.floorRefs[lv].alarm,'F40'],spec:'SENSOMAG F10/SF100RSST; KL gọi địa chỉ, cần thống nhất kiểu đấu'});hMesh(sound.group,F_G.sphere,hAdd(sound.pos,[0,.12,0]),0xe94049).scale.set(.07,.05,.05);fTag(sound);
   const speaker=fBoxDevice({id:`F-PA-${lv}-${i}`,name:'Loa hướng dẫn thoát nạn',category:'speaker',shape:'fireSpeaker',family:'alarm',layer:'fireAlarm',level:lv,pos:hAdd(sp.p,[.35,0,0]),size:[.22,.18,.14],refs:[FIRE_DATA.floorRefs[lv].alarm,'F42'],spec:'Hệ loa thông báo ưu tiên; công suất / circuit chưa chốt'});fLogical(speaker.id+'-PA',lv,fAt(facp),fAt(speaker),['F42'],'Kích hoạt thông báo · PA');
  }
  const mod=fBoxDevice({id:'F-MFD-MM-'+lv,name:'Module giám sát van hút khói',category:'monitorModule',shape:'fireModule',family:'alarm',layer:'fireControls',level:lv,pos:[5.8,LEVELS[lv].z+1.6,19.1],size:[.12,.12,.06],refs:[FIRE_DATA.floorRefs[lv].alarm,'F40'],spec:'MIO22/CZ/MM theo chức năng; địa chỉ / chân đấu chưa chốt'});fLogical(mod.id+'-L',lv,fAt(facp),fAt(mod),['F40'],'Giám sát van tầng');
 }
 for(const[tag,p,signals]of [['PUMP',[24,-1.3,-.7],['MIO40 · 4 INPUT giám sát; không dựng lệnh khởi động bơm']],['LEVEL',[24,-1.3,-3.8],['Giám sát mực nước bể; ngưỡng chưa chốt']],['MSB',[4.4,3,19],['MIO22 MSB · danh sách tải giữ/cắt cần ma trận']]]){const r=fBoxDevice({id:'F-MM-'+tag,name:'Module '+tag,shape:'fireModule',category:'monitorModule',family:'alarm',layer:'fireControls',level:tag==='MSB'?1:0,pos:p,size:[.15,.15,.08],refs:['F40'],signals});fLogical(r.id+'-LINK',r.level,fAt(facp),fAt(r),r.refs,'Giám sát / giao diện theo chức năng');}
 // Associate inherited PA/BMS interfaces; do not invent a second PA rack.
 for(const id of ['PA-RACK','GW-FA'])if(MEP.byId.has(id))FIRE.legacyLinks.push({fire:'F-IRIS',existing:id,relation:'Giao diện theo sơ đồ BC15/17; chờ địa chỉ/chân I/O',refs:['F40','F42']});
}
function fBuildGas(){for(const z of FIRE_DATA.gasZones){
 const lv=z.level,ff=LEVELS[lv].z,cy=Math.min(fCeil(lv),3.3),ref='F'+(66+lv),zone=z.key,cent=[z.center[0],ff+cy-.16,z.center[1]],banks=[];
 for(const standby of [false,true]){
  const bank=[];for(let k=0;k<z.work;k++){
   const p=[z.bank[0]+k*.33,ff+.72,z.bank[1]+(standby?.4:0)],r=fRec({id:`F-GAS-${zone}-${standby?'R':'W'}${k+1}`,name:'CO₂ 45 kg · '+(standby?'dự phòng':'làm việc')+' · '+z.room,shape:'co2Cylinder',category:'co2Bottle',family:'gas',layer:'fireGas',level:lv,pos:p,zone,standby,capacityKg:45,volumeL:68,refs:[ref,'F80','F81'],spec:'45 kg / 68 L · bộ '+(standby?'dự phòng':'làm việc')});mepCylinder(r.group,p[0],p[1],p[2],.14,1.28,0xa92b39);const cap=hMesh(r.group,F_G.sphere,hAdd(p,[0,.64,0]),0x8f2633);cap.scale.set(.14,.12,.14);hRod(r.group,hAdd(p,[0,.68,0]),hAdd(p,[0,.8,0]),.028,0xb1c0c4,true);hRing(r.group,hAdd(p,[0,.84,0]),[0,1,0],.065,.009,0x3d505a);hRing(r.group,hAdd(p,[0,-.2,0]),[0,1,0],.15,.015);fPort(r,'main',hAdd(p,[0,.8,0]),'gas');fTag(r);bank.push(r);
  }
  const h=fNode(`F-GAS-${zone}-${standby?'R':'W'}-HEADER`,lv,[z.bank[0],ff+1.7,z.bank[1]+(standby?.4:0)],'fireGas','gas','gas');h.zone=zone;h.standby=standby;
  for(const b of bank)fRoute(b.id+'-FLEX',lv,fAt(b),fAt(h),{diameter:.025,dn:20,layer:'fireGas',family:'gas',kind:'gas',refs:[ref,'F81'],zone,standby});banks.push(h);
 }
 const selector=fValve('F-GAS-'+zone+'-SELECTOR',lv,[z.bank[0]+.2,ff+1.95,z.bank[1]+.2],'main/spare',{family:'gas',layer:'fireGas',kind:'gas',zone,refs:[ref,'F81'],note:'Bộ chọn làm việc/dự phòng là biểu diễn; không giả định hai bộ cùng xả.'});for(let j=0;j<2;j++)fRoute(selector.id+'-'+j,lv,fAt(banks[j]),fAt(selector),{diameter:.033,dn:25,layer:'fireGas',family:'gas',kind:'gas',zone,refs:[ref,'F81']});
 const headNode=fNode('F-GAS-'+zone+'-TOP',lv,cent,'fireGas','gas','gas');fRoute('F-GAS-'+zone+'-MAIN',lv,fAt(selector),fAt(headNode),{diameter:z.dn/1000+.006,dn:z.dn,layer:'fireGas',family:'gas',kind:'gas',zone,refs:[ref,'F80','F81'],note:'DN theo mặt bằng; T8 và máy phát khác bảng tính. Chiều cao/tuyến cần thủy lực được xác nhận.'});
 for(let k=0;k<z.nozzles;k++){const p=hAdd(cent,[(k-(z.nozzles-1)/2)*2,0,0]),r=fRec({id:`F-NOZZLE-${zone}-${k}`,name:'Đầu xả CO₂ · '+z.room,shape:'gasNozzle',category:'gasNozzle',family:'gas',layer:'fireGas',level:lv,pos:p,zone,refs:[ref,'F80','F81']});hMesh(r.group,new THREE.ConeGeometry(.075,.14,12),p,0xd3b47a);fPort(r,'main',p,'gas');fTag(r);if(H_D(p,cent)>.001)fRoute(r.id+'-BR',lv,fAt(headNode),fAt(r),{diameter:.027,dn:20,layer:'fireGas',family:'gas',kind:'gas',zone,refs:[ref]});else fLink(r.id,fAt(headNode),fAt(r),'coincident');}
 const panel=fBoxDevice({id:'F-FAEX-'+zone,name:'Tủ xả CO₂ · '+z.room,shape:'gasPanel',category:'gasPanel',family:'gas',layer:'fireGasControls',level:lv,pos:[z.bank[0]-.35,ff+1.45,z.bank[1]],size:[.25,.35,.12],zone,refs:[ref,'F80','F81','F82'],spec:'FAEX · 220 VAC/24 VDC · zone S/H · trễ tự động 30 s; ưu tiên xả tay/ABORT cần xác nhận hãng'});
 const smoke=fDetector('F-GS-'+zone,lv,hAdd(cent,[-.45,.08,0]),'gasSmoke',[ref,'F80'],{zone});fLogical(smoke.id+'-ZONE',lv,fAt(panel),fAt(smoke),[ref,'F81'],'ZONE khói · CO₂');
 for(let j=0;j<z.heat;j++){const heat=fDetector(`F-GH-${zone}-${j}`,lv,hAdd(cent,[(j-(z.heat-1)/2)*.75,.08,.55]),'gasHeat',[ref,'F80'],{zone});fLogical(heat.id+'-ZONE',lv,fAt(panel),fAt(heat),[ref,'F81'],'ZONE nhiệt · CO₂');}
 for(const[type,dx]of [['gasRelease',-.2],['gasAbort',.1],['gasEvacuate',.4],['gasNoEntry',.75]]){const r=fBoxDevice({id:'F-'+type+'-'+zone,name:{gasRelease:'Nút xả tay CO₂',gasAbort:'Nút tạm dừng CO₂',gasEvacuate:'Đèn DI TẢN',gasNoEntry:'Đèn CẤM VÀO'}[type],shape:'gasAccessory',category:type,family:'gas',layer:'fireGasControls',level:lv,pos:[z.bank[0]+dx,ff+(type.includes('gasE')||type==='gasNoEntry'?2.25:1.3),z.bank[1]-.12],size:[.16,.12,.06],zone,refs:[ref,'F81','F82']});fLogical(r.id+'-LINK',lv,fAt(panel),fAt(r),[ref,'F81'],'Phụ kiện vùng CO₂');}
 const pilot=fRec({id:'F-PILOT-'+zone,name:'Bình kích 1 L · '+z.room,shape:'pilotBottle',category:'pilotBottle',family:'gas',layer:'fireGas',level:lv,pos:[z.bank[0]-.25,ff+.5,z.bank[1]+.3],zone,refs:['F81','F135']});mepCylinder(pilot.group,...pilot.pos,.06,.6,0x333d47);fTag(pilot);
 }}
function fSign(lv,i,x,z,type,dir='→',yaw=0){const low=type==='lowSign',h=low?.2+.06:2.7+.09,mount=fWallPos(lv,x,z,h,yaw),r=fRec({id:`F-${type}-${lv}-${i}`,name:type==='emergency'?'Đèn sự cố 2×5 W':low?'Biển thấp · '+dir:type==='escapeBoard'?'Sơ đồ thoát nạn':'EXIT · '+dir,shape:'fireSign',category:type,family:'exit',layer:'fireEmergency',level:lv,pos:mount.p,yaw:mount.yaw,wallHost:mount.host,direction:dir,sourcePosition:'Bố trí theo vùng cửa/thang trên EX; mặt nhìn còn cần duyệt',refs:[FIRE_DATA.floorRefs[lv].exit,'F99'],spec:low?'200 mm tới đáy; chưa gán pin/điện khi chưa xác nhận':'2700 mm tới đáy; EXIT/SC lưu điện 2 h theo hồ sơ'});const g=fLocalGroup(r);
 if(type==='emergency'){mepBox(g,0,0,0,.32,.16,.07,0xe8eee9);for(const x of [-.1,.1]){const m=hMesh(g,F_G.sphere,[x,.12,.08],0xe7f4e1);m.scale.set(.07,.06,.07);hRod(g,[x,.06,0],[x,.1,.05],.018,0x879b99);}}
 else{const w=low?.32:.4,ht=low?.12:.18;mepBox(g,0,0,0,w+.02,ht+.02,.045,0xe4eee8);const m=fLabel(g,low?dir:'EXIT '+dir,w,ht);m.position.z=.027;}
 fPort(r,'main',r.pos,'signal');return fTag(r);}
function fBuildExit(){
 for(let lv=0;lv<14;lv++){
  const base=lv===0?[[-.7,12.6,'←'],[12.2,15.4,'→'],[-23,3.8,'←'],[23.4,12,'→'],[7.9,22,'→']]:lv===1?[[.3,4,'←'],[.3,13.2,'←'],[12.3,14.4,'→'],[13.8,17.6,'→']]:lv===13?[[.3,13.3,'←'],[12.9,17.3,'→'],[6.9,22,'↓']]:[[.4,12.7,'←'],[12.2,14.7,'→'],[7.1,21.7,'↓'],[4.4,17.1,'←']];
  if(lv===12)base.push([13.6,5,'←'],[13.6,10.2,'←'],[13.6,15.1,'←']);
  base.forEach(([x,z,d],i)=>{const r=fSign(lv,i,x,z,'exit',d,Math.abs(x)<1||x===13.6?Math.PI/2:0);if(lv!==13)fSign(lv,i,x,z,'lowSign',d,r.yaw);});
  if(lv!==13){for(const[i,x,z,d]of [[0,3.2,10.8,'←'],[1,15,10.8,'↔']])fSign(lv,i,x,z,'exitDirection',d);}
  const em=lv===13?[[1.4,13.2],[4.4,16],[6.6,19],[10.2,20.9],[12.3,14.5],[4.4,19.7]]:[[1.4,13.2],[4.4,17.1],[6.7,14.5],[6.7,20.8],[11.9,14],[12.2,18.3],[3.2,10.8],[18.8,10.8]];
  if(lv===0)em.push([-24,3.5],[-18,7],[-10,7],[0,7],[16,5],[20,17]);if(lv===12)em.push([18,2.8],[18,9.5],[18,18]);
  em.forEach(([x,z],i)=>fSign(lv,i,x,z,'emergency','',0));
  if(lv<13){const boards=lv===0?[[-24,6],[24,13],[7,22.6]]:lv===1?[[2.3,11.2]]:lv===12?[[14,11],[6.7,21.6]]:[[4.9,11],[16,11],[6.7,21.6]];boards.forEach(([x,z],i)=>{const mount=fWallPos(lv,x,z,1.55,0),r=fRec({id:`F-SDTN-${lv}-${i}`,name:'Sơ đồ thoát nạn · '+LEVELS[lv].name,shape:'escapeBoard',category:'escapeBoard',family:'safety',layer:'fireSafety',level:lv,pos:mount.p,yaw:mount.yaw,wallHost:mount.host,refs:[FIRE_DATA.floorRefs[lv].escape],spec:'400×600 mm T1–12; hầm ngang, kích thước chưa chốt',note:'Mỗi bảng có một vị trí Bạn đang ở đây. Hướng artwork cần duyệt theo mặt nhìn lắp đặt; không hướng người thoát nạn vào thang máy.'});const g=fLocalGroup(r);mepBox(g,0,0,0,.42,.62,.03,0xf4efda);const t=fLabel(g,'SƠ ĐỒ THOÁT NẠN',.39,.075,'#087d54','#eef6dd');t.position.set(0,.24,.018);for(const dx of [-.12,.1])mepBox(g,dx,-.015,.02,.018,.35,.008,0x40996e);mepBox(g,0,.13,.02,.3,.014,.008,0x40996e);hMesh(g,F_G.sphere,[0,-.16,.026],0xe64047).scale.set(.018,.018,.006);fTag(r);});}
 }
}
function fFan(d){const layer={smoke:'fireSmoke',pressure:'firePressure',makeup:'fireMakeup'}[d.family],r=fRec({id:'F-'+d.tag.replaceAll('/','-'),name:d.tag+' · '+d.service,sourceTag:d.tag,shape:'fireFan',category:'fan'+d.family[0].toUpperCase()+d.family.slice(1),family:d.family,layer,level:d.level,pos:d.pos,size:d.size,flowM3H:d.flow,pressurePa:d.pressure,powerKW:d.power,refs:['F'+d.ref,'F116','F117','F118','F119','F120'],spec:d.flow.toLocaleString('vi')+' m³/h · '+d.pressure+' Pa'+(d.power?' · '+d.power+' kW':''),note:(d.conflict||'')+' Thân máy / bệ / cổng nối biểu diễn; không xác nhận model hoặc khoảng bảo trì.',fanData:d});const[x,y,z]=r.pos,[w,h,dep]=d.size,g=r.group;mepBox(g,x,y,z,w,h,dep,0xadc0c4);mepBox(g,x,y-h/2-.13,z,w+.18,.2,dep+.18,0x72878e);for(const s of [-1,1]){const port=[x,y,z+s*(dep/2+.22)];hRod(g,[x,y,z+s*dep/2],port,Math.min(w,h)*.7,MEP_LAYERS[layer][1]);hRing(g,port,[0,0,1],Math.min(w,h)*.38,.016);fPort(r,s<0?'in':'out',port,'duct');}const fan=hMesh(g,new THREE.CylinderGeometry(w*.32,w*.32,.04,16),[x,y+h/2+.03,z],0x314f5c);for(let i=0;i<6;i++){const a=i*Math.PI/3,m=mepBox(g,x+Math.cos(a)*w*.12,y+h/2+.055,z+Math.sin(a)*w*.12,w*.3,.018,.06,0x7997a2);m.rotation.y=-a;}return fTag(r);}
function fGrille(id,lv,p,w,h,family,extra={}){const layer={smoke:'fireSmoke',pressure:'firePressure',makeup:'fireMakeup'}[family],r=fRec({id,name:(family==='smoke'?'Miệng hút khói':family==='makeup'?'Miệng cấp bù':'Cửa tạo áp')+' '+Math.round(w*1000)+'×'+Math.round(h*1000),shape:'fireGrille',category:'grille',family,layer,level:lv,pos:p,size:[w,h,.08],refs:[FIRE_DATA.floorRefs[lv].air,'F120'],...extra});mepBox(r.group,...p,w+.04,h+.04,.06,0xc9d1cd);for(let i=0;i<5;i++)mepBox(r.group,p[0],p[1]-h*.4+i*h*.2,p[2]+.04,w,.012,.025,0x537782);fPort(r,'main',p,'duct');return fTag(r);}
function fDamper(id,lv,p,w,h,family,refs){const r=fRec({id,name:(family==='smoke'?'Van hút khói thường đóng':'Van / OBD PCCC')+' · '+id,shape:'fireDamper',category:'fireDamper',family,layer:'fireControls',level:lv,pos:p,size:[w,h,.18],refs,normalPosition:family==='smoke'?'NC · mở theo vùng hút khói':'Theo sơ đồ chức năng; không áp dụng đóng đồng loạt',spec:Math.round(w*1000)+'×'+Math.round(h*1000)+' · EI60 theo phạm vi'});mepBox(r.group,...p,w+.04,h+.04,.16,0xb78265);for(let i=0;i<4;i++)mepBox(r.group,p[0],p[1]-h*.38+i*h*.25,p[2]+.1,w,.025,.04,0x4d6370);mepBox(r.group,p[0]+w/2+.07,p[1],p[2],.1,.13,.15,0x9e7cc2);fPort(r,'main',p,'duct');return fTag(r);}
function fBuildAir(){
 const fans=Object.fromEntries(FIRE_DATA.fans.map(d=>{const r=fFan(d);return [d.tag,r];}));
 // Shafts retain their own service identity; no comfort-HVAC fan is repurposed.
 const shafts=[['SMOKE',6.8,18,1,.7,'smoke',fans['TM/SEF01'],'in'],['MAKEUP',2.55,17.65,1,.7,'makeup',fans['TM/CKB03'],'out'],['STAIR1',2.15,12.25,.9,.6,'pressure',fans['TM/PAF03'],'out'],['STAIR2',12.8,18.8,.7,.7,'pressure',fans['TM/PAF02'],'out'],['VEST',11.6,13.1,.9,.7,'pressure',fans['TM/PAF01'],'out'],['LIFT',5.85,12.5,.7,.6,'pressure',fans['TM/PAF06'],'out']];
 for(const[key,x,z,w,h,family,fan,port]of shafts){let prev=null;for(let lv=0;lv<14;lv++){
   const y=LEVELS[lv].z+(lv===13?.9:Math.min(LEVELS[lv].h-.4,2.55)),node=fNode(`F-SHAFT-${key}-${lv}`,lv,[x,y,z],{smoke:'fireSmoke',makeup:'fireMakeup',pressure:'firePressure'}[family],family,'duct',false);node.category='ductNode';node.refs=[FIRE_DATA.floorRefs[lv].air,'F117','F118'];
   if(prev)fDuct(`F-RISER-${key}-${lv}`,lv,fAt(prev),fAt(node),w,h,{family,layer:node.layer,riser:true,name:'Trục '+key+' · '+w*1000+'×'+h*1000,refs:['F116','F117','F118','F119']});prev=node;
   const gy=LEVELS[lv].z+(family==='makeup'?.35:Math.min(LEVELS[lv].h-.4,2.35));let gp=[x+.45,gy,z];if(key==='STAIR1')gp=[1.9,gy,13.5];if(key==='STAIR2')gp=[12.5,gy,19.9];if(key==='VEST')gp=[11.8,gy,14.8];if(key==='LIFT')gp=[5.8,gy,14];
   if(family==='smoke'&&lv>0&&lv<13){
    const bod=lv===1?3.42:lv===12?3.28:2.52,cy=LEVELS[lv].z+bod+.14,damper=fDamper('F-MFD-'+lv,lv,[x,cy,z-.45],1,.28,'smoke',[FIRE_DATA.floorRefs[lv].air,'F116']);damper.BODSource= bod;damper.BODDatum='Giả định tương đối FFL; cần mặt cắt xác nhận';fDuct('F-SMK-FEED-'+lv,lv,fAt(node),fAt(damper),1,.28,{family,layer:node.layer});
    const defs=lv===1?[[2,9.1],[2,5.7],[2,2.5]]:lv===12?[[6.8,12.2],[6.8,16],[6.8,20]]:[[3,10.5],[11,10.5],[20,10.5],[6.8,16]],nodes=defs.map(([gx,gz],i)=>fNode(`F-SMK-TEE-${lv}-${i}`,lv,[gx,cy,gz],node.layer,'smoke','duct',false));
    const connect=(suffix,from,to,points)=>fDuct(`F-SMK-BR-${lv}-${suffix}`,lv,fAt(from),fAt(to),1,.28,{family,layer:node.layer,BODSource:bod,...(points?{points}:{})});
    if(lv===1){connect(0,damper,nodes[0],[damper.pos,[6.8,cy,10.5],[2,cy,10.5],nodes[0].pos]);connect(1,nodes[0],nodes[1]);connect(2,nodes[1],nodes[2]);}
    else if(lv===12){connect(0,damper,nodes[1]);connect(1,nodes[1],nodes[0]);connect(2,damper,nodes[2]);}
    else{const tee=fNode(`F-SMK-MAIN-${lv}`,lv,[6.8,cy,10.5],node.layer,'smoke','duct',false);connect('STEM',damper,nodes[3]);connect('TEE',nodes[3],tee);connect(0,tee,nodes[0]);connect(1,tee,nodes[1]);connect(2,nodes[1],nodes[2]);}
    nodes.forEach((n,i)=>{const grill=fGrille(`F-SMK-GR-${lv}-${i}`,lv,hAdd(n.pos,[0,-.18,0]),.3,.3,'smoke',{sourceTag:'SEL300×300+OBD',BODSource:bod});fDuct(grill.id+'-NECK',lv,fAt(n),fAt(grill),.3,.3,{family,layer:node.layer});});
   }else if(family!=='smoke'){
    const gr=fGrille(`F-GR-${key}-${lv}`,lv,gp,.3,.3,family,{sourceTag:family==='makeup'?'SPAL300×300+OBD':'SPAL300×300',note:'Cửa theo vùng HK; vị trí và tiết diện thông thủy cần đối chiếu trục / kiến trúc.'});fDuct(gr.id+'-NECK',lv,fAt(node),fAt(gr),.3,.3,{family,layer:node.layer});
   }
  }
  const end=key==='STAIR2'||key==='VEST'?fAt('F-SHAFT-'+key+'-0'):fAt(prev);const a=fPoint(fAt(fan,port)),b=fPoint(end),roofPath=key==='SMOKE'?[a,[a[0],b[1],a[2]],[a[0],b[1],b[2]],b]:undefined;fDuct('F-FAN-CONNECT-'+key,fan.level,fAt(fan,port),end,w,h,{family,layer:fan.layer,refs:fan.refs,...(roofPath?{points:roofPath}:{})});
 }
 // Basement exhaust. Keep the two source BODs and the outside discharge separate.
 const exhaust=fans['H/SEF03'],start=fNode('F-B1-SMK-MAIN',0,[-25.8,-3.3+2.3+.275,4],'fireSmoke','smoke','duct',false);fDuct('F-B1-SEF-IN',0,fAt(exhaust,'in'),fAt(start),2,.55,{family:'smoke',BODSource:2.3,refs:['F101','F116']});
 let prev=start;for(const[i,x,y,z]of [[0,-18,-.725,4],[1,-9,-.725,4],[2,0,-.19,4],[3,13,-.19,4],[4,21,-.19,4],[5,21,-.19,19.5]]){const node=fNode('F-B1-SMK-N'+i,0,[x,y,z],'fireSmoke','smoke','duct',false);fDuct('F-B1-SMK-D'+i,0,fAt(prev),fAt(node),i<2?2:1.5,i<2?.55:.5,{family:'smoke',BODSource:i<2?2.3:2.86,refs:['F101','F116']});for(const[s,dz]of [[0,-1.2],[1,1.2]]){const gr=fGrille(`F-B1-SEL-${i}-${s}`,0,[x,y,z+dz],.8,.3,'smoke',{sourceTag:'SEL800×300+OBD'});fDuct(gr.id+'-N',0,fAt(node),fAt(gr),.8,.3,{family:'smoke'});}prev=node;}
 const out=fGrille('F-B1-SMK-OUT',1,[-27.2,3.9,11.6],2,.55,'smoke',{sourceTag:'Miệng xả hầm ra ngoài',refs:['F101','F116']});fDuct('F-B1-SEF-OUT',0,fAt(exhaust,'out'),fAt(out),2,.55,{family:'smoke',refs:['F101','F116']});
 const makeup=fans['TM/CKB01'],inlet=fGrille('F-B1-MAKEUP-IN',1,[14.8,.5,24.8],2,.55,'makeup',{refs:['F101','F119']});fDuct('F-B1-CKB-IN',0,fAt(inlet),fAt(makeup,'in'),2,.55,{family:'makeup',layer:'fireMakeup',refs:['F101','F119']});const supply=fGrille('F-B1-MAKEUP-GR',0,[20,-3.3+.55,23.5],.6,.7,'makeup',{note:'600×700 trên HK01 khác miệng ngoài 2000×550; phân bổ Q64.400 chưa chốt.'});fDuct('F-B1-CKB-OUT',0,fAt(makeup,'out'),fAt(supply),.6,.7,{family:'makeup',layer:'fireMakeup',refs:['F101','F119']});
 for(const key of ['TM/PAF04','TM/PAF05']){const f=fans[key],gp=key.endsWith('04')?[7.2,-.7,14.7]:[-.2,-.7,13.1],gr=fGrille('F-'+key.replace('/','-')+'-GR',0,gp,.3,.3,'pressure');fDuct(gr.id+'-D',0,fAt(f,'out'),fAt(gr),.7,.6,{family:'pressure',layer:'firePressure',refs:['F101','F118']});}
 // Hall T12 dedicated smoke / makeup branches, with source BODs retained.
 for(const[fam,tag,spots]of [['smoke','TM/SEF02',[[18,2,3.63],[18,8.2,3.43],[18,19,3.39]]],['makeup','TM/CKB02',[[20,3,.35],[20,11,.35],[20,20,.35]]]]){
  const fan=fans[tag],port=fam==='smoke'?'in':'out';let last=fAt(fan,port);spots.forEach(([x,z,bod],i)=>{const p=[x,39+bod+.1,z],gr=fGrille(`F-HALL-${fam}-${i}`,12,p,fam==='smoke'?.5:.3,fam==='smoke'?.2:.3,fam,{BODSource:bod,refs:['F113',fam==='smoke'?'F116':'F119']});fDuct(gr.id+'-D',12,last,fAt(gr),fam==='smoke'?.5:.3,fam==='smoke'?.2:.3,{family:fam,layer:fan.layer,BODSource:bod,refs:gr.refs});last=fAt(gr);});
 }
 // External intake / discharge terminals. Heights are proposed coordinated geometry.
 for(const tag of ['TM/SEF01','TM/SEF02','TM/CKB02','TM/CKB03','TM/PAF03','TM/PAF06']){
  const fan=fans[tag],smoke=fan.family==='smoke',p=[fan.pos[0],smoke?47.8:fan.pos[1]+.45,fan.pos[2]-.95],gr=fGrille(fan.id+'-OUTSIDE',13,p,.8,.6,fan.family,{category:'externalTerminal',role:smoke?'discharge':'intake',refs:fan.refs,note:'Cao độ/đầu miệng phối hợp biểu diễn; cần kiểm tra datum mái và khoảng cách tới cửa thu/mở.'});fDuct(fan.id+'-OUTSIDE-D',13,fAt(fan,smoke?'out':'in'),fAt(gr),.8,.6,{family:fan.family,layer:fan.layer,refs:fan.refs});
 }
 for(const f of Object.values(fans)){const r=fBoxDevice({id:f.id+'-CP',name:'Tủ quạt '+f.sourceTag,shape:'fireFanPanel',category:'fanPanel',family:f.family,layer:'fireControls',level:f.level,pos:hAdd(f.pos,[.8,-.1,0]),size:[.25,.4,.12],refs:f.refs,spec:'Nguồn ưu tiên / ATS máy phát; cáp 30 phút theo hồ sơ; I/O cần bảng chốt'});fLogical(r.id+'-CTRL',f.level,fAt('F-IRIS'),fAt(r),['F40','F116','F119'],'Giao diện quạt · ma trận chưa chốt');}
}
function fBuildSafety(){
 for(let lv=0;lv<14;lv++){
  const refs=[FIRE_DATA.floorRefs[lv].water,'F135'],spots=lv===0?[[-2,7],[13,1],[24,18]]:[[.9,1.4],[9.8,11.3]];
  spots.forEach(([x,z],i)=>{for(let k=0;k<(lv===0?3:lv===13?1:2);k++){const p=[x+k*.23,LEVELS[lv].z+.35,z],r=fRec({id:`F-EXT-${lv}-${i}-${k}`,name:'Bình xách tay · vị trí cụm trên CC',shape:'fireExtinguisher',category:'extinguisher',family:'water',layer:'fireCabinet',level:lv,pos:p,refs,spec:'Chưa chốt loại từng vị trí: bảng cũ ABC8/CO₂5, KL ABC6',note:'Hình bình là quy ước; phân bổ từng loại và khối lượng cần bảng thiết bị xác nhận.'});mepCylinder(r.group,...p,.075,.47,0xca3144);hRod(r.group,hAdd(p,[0,.24,0]),hAdd(p,[.09,.28,0]),.018,0x475963);fTag(r);}});
  if(lv<13){const p=[4.5,LEVELS[lv].z+Math.min(LEVELS[lv].h-.3,2.4),19.5],r=fRec({id:'F-ABC-BALL-'+lv,name:'Quả cầu ABC tự động 6 kg · phòng điện',shape:'automaticBall',category:'automaticBall',family:'water',layer:'fireCabinet',level:lv,pos:p,refs,spec:'ABC 6 kg · số lượng toàn nhà KL32; vị trí chưa kiểm hết'});hMesh(r.group,F_G.sphere,p,0xc73442).scale.set(.14,.17,.14);fTag(r);}
 }
 const pad=fRec({id:'F-FIRE-ACCESS',name:'Bãi xe chữa cháy 15×6 m · vị trí cần đăng ký tổng thể',shape:'fireAccessSymbol',category:'accessSymbol',family:'safety',layer:'fireSafety',level:1,pos:[29,0,9],physical:false,clashEligible:false,refs:['F7','F8'],spec:'Đường 7,5 m; bãi15×6; quay xe tam giác cạnh7 m; chưa có tải thiết kế'});const m=mepBox(pad.group,29,.035,9,6,.04,15,0xd7b067);m.material.transparent=true;m.material.opacity=.2;fTag(pad);
}
// Use a duct only when its actual horizontal footprint covers the digitized
// head. A nearby shaft / low terminal must never be guessed as the hosting duct.
function fMatchUnderDuctHeads(){
 const ducts=MEP.records.filter(r=>r.category==='duct'&&!r.riser);
 for(const head of FIRE.records.filter(r=>r.category==='headUnderDuct')){
  const candidates=[];
  for(const duct of ducts){if(duct.level!==head.level)continue;
   for(const part of duct.renderPartsFire||duct.renderPartsHVAC||[]){
    if(part.kind!=='line'||Math.abs(part.a[1]-part.b[1])>1e-7)continue;
    const axis=Math.abs(part.a[0]-part.b[0])>1e-7?0:2,side=axis===0?2:0;
    if(head.pos[axis]<Math.min(part.a[axis],part.b[axis])||head.pos[axis]>Math.max(part.a[axis],part.b[axis])||Math.abs(head.pos[side]-part.a[side])>(duct.width||0)/2)continue;
    const bod=part.a[1]-(duct.height||0)/2;if(bod-LEVELS[head.level].z<2.2)continue;
    candidates.push({duct,bod});
   }
  }
  if(!candidates.length)continue;candidates.sort((a,b)=>a.bod-b.bod);const {duct,bod}=candidates[0],y=bod-.12,dy=y-head.pos[1];
  head.pos[1]=y;head.group.children.forEach(m=>m.position.y+=dy);head.ports.main.point[1]+=dy;
  head.ductHost=duct.id;head.ductBottomM=bod;head.ductGapM=.12;head.elevationStatus='CC-17: dưới đáy ống gió mô hình 0,12 m; BOD từ '+duct.id+' · datum phối hợp';
  for(const link of FIRE.links.filter(l=>l.to.id===head.id)){
   const r=MEP.byId.get(link.route);r.points=hClean(hOrth(fPoint(link.from),fPoint(link.to),[2,0,1]));r.pos=r.points[0];fRenderPipe(r);fPort(r,'start',r.points[0],r.kind);fPort(r,'end',r.points[r.points.length-1],r.kind);
  }
 }
}
fBuildWater();fBuildAlarm();fBuildGas();fBuildExit();fBuildAir();fMatchUnderDuctHeads();fBuildSafety();
FIRE.records.forEach(fTag);
