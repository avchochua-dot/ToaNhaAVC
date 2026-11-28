/* V16 HVAC geometry. Coordinates in metres; design tags retained separately.
 * Connected illustration from Q2.9, not manufacturer solids or construction approval.
 * Insulation envelopes remain in clash geometry when their display is switched off.
 */
'use strict';
const HVAC={version:'V16',records:[],links:[],nodes:[],mounts:[],pending:HVAC_DATA.issues.slice(),selectedSystem:'all',showInsulation:true,showSupports:false,showLogical:false,showConcealed:false,filter:'all',baselineIds:new Set(MEP.records.map(r=>r.id)),baselineCount:MEP.records.length,graph:new Map(),baselineWaterCount:MEP.records.filter(r=>r.water).length};
Object.assign(MEP_LAYERS,{
 hvacIndoor:['Dàn lạnh','#e3edf0','hvac'],hvacOutdoor:['Dàn nóng','#b1c4cd','hvac'],hvacLiquid:['Môi chất lỏng','#f4b665','hvac'],hvacVapour:['Môi chất hơi','#a99dff','hvac'],hvacCondensate:['Nước ngưng · CDP','#60d5e0','hvac'],hvacSupply:['Gió cấp · SAD','#55bce5','hvac'],hvacReturn:['Gió hồi · RAD','#95b7e4','hvac'],hvacFresh:['Gió tươi · FAD','#70d5a2','hvac'],hvacExhaust:['Gió thải · TED / EAD','#e79d78','hvac'],hvacTerminal:['Miệng gió / louver','#d7e8dc','hvac'],hvacControls:['Tủ / điều khiển','#ecce78','hvac'],hvacSupports:['Giá treo / bệ máy','#8cabb9','hvac']
});
MEP.systems.hvac=true;
for(const[k,v]of Object.entries(MEP_LAYERS))if(v[2]==='hvac'){
 MEP.groups[k]=true;
 $('mepLayerChecks').insertAdjacentHTML('beforeend','<label class="check"><input type="checkbox" data-mep-layer="'+k+'" '+(MEP.groups[k]?'checked':'')+'><i style="background:'+v[1]+'"></i>'+v[0]+'</label>');
}
const H_V=p=>new THREE.Vector3(...p),H_P=v=>v.toArray(),H_D=(a,b)=>H_V(a).distanceTo(H_V(b));
function hAdd(a,b){return a.map((n,i)=>n+b[i]);}
function hScale(p,k){return p.map(n=>n*k);}
function hClean(points){return points.map(p=>p.slice()).filter((p,i,a)=>!i||H_D(p,a[i-1])>1e-7);}
function hRec(d){
 const r=mepRecord({hvac:true,elevationStatus:'Cao độ biểu diễn · cần phối hợp BOD / trần',geometryStatus:HVAC_DATA.geometryStatus,status:'Theo scan · cần phối hợp',refs:[],note:HVAC_DATA.geometryStatus,...d});
 HVAC.records.push(r);return r;
}
function hMeshTag(r){r.group.traverse(m=>{if(m.isMesh||m.isLine)m.userData.mepId=r.id;});return r;}
function hMesh(g,geometry,p,color,metal=false){return wp13Mesh(g,geometry,p,color,metal);}
function hRod(g,a,b,d,color,metal=false){return wp13Rod(g,a,b,d,color,metal);}
function hRing(g,p,axis,r,t=.008,color=0xb4c6cd){return wp13Ring(g,p,axis,r,t,true,color);}
function hLocal(r,p){const v=H_V(p).applyAxisAngle(new THREE.Vector3(0,1,0),r.yaw||0);return H_P(v.add(H_V(r.pos)));}
function hAxis(r,p){return H_P(H_V(p).applyAxisAngle(new THREE.Vector3(0,1,0),r.yaw||0));}
function hPort(r,key,p,axis,D,kind,visible=true){
 r.ports=r.ports||{};r.ports[key]={point:p.slice(),axis:axis.slice(),diameter:D,kind,illustrative:true};
 if(visible){hRod(r.group,hAdd(p,hScale(axis,-.12)),p,D,0xbfcdd3,true);hRing(r.group,p,axis,D*.62,Math.min(.006,D*.18));}
 return {id:r.id,port:key};
}
function hAt(r,key){return {id:typeof r==='string'?r:r.id,port:key};}
function hPoint(t){const r=MEP.byId.get(t.id);if(!r||!r.ports?.[t.port])throw Error('Missing HVAC port '+t.id+'/'+t.port);return r.ports[t.port].point.slice();}
function hEdges(r,from,to){
 r.from=from;r.to=to;r.upstream=from.id;r.downstream=to.id;
 HVAC.links.push({route:r.id,from:{...from},to:{...to},kind:r.kind||r.layer,systemKey:r.systemKey||null});
 for(const [a,b]of [[r.id,from.id],[r.id,to.id]]){if(!HVAC.graph.has(a))HVAC.graph.set(a,new Set());if(!HVAC.graph.has(b))HVAC.graph.set(b,new Set());HVAC.graph.get(a).add(b);HVAC.graph.get(b).add(a);}
}
function hParts(points,D){
 const ps=hClean(points).map(H_V),parts=[];let cursor=ps[0];
 const line=(a,b)=>{if(a.distanceTo(b)>1e-7)parts.push({kind:'line',a:H_P(a),b:H_P(b)});};
 for(let i=1;i<ps.length-1;i++){
  const p=ps[i],u=p.clone().sub(ps[i-1]).normalize(),v=ps[i+1].clone().sub(p).normalize(),ang=Math.acos(THREE.MathUtils.clamp(u.dot(v),-1,1));
  if(ang<.01||ang>Math.PI-.01){line(cursor,p);cursor=p;continue;}
  const trim=Math.min(Math.max(.055,D*1.8)*Math.tan(ang/2),p.distanceTo(ps[i-1])*.4,p.distanceTo(ps[i+1])*.4),R=trim/Math.tan(ang/2),a=p.clone().addScaledVector(u,-trim),b=p.clone().addScaledVector(v,trim),normal=u.clone().cross(v).normalize(),radial=u.clone().cross(normal).multiplyScalar(R),center=a.clone().sub(radial);
  line(cursor,a);parts.push({kind:'arc',a:H_P(a),b:H_P(b),center:H_P(center),normal:H_P(normal),radial:H_P(radial),angle:ang,radius:R});cursor=b;
 }
 line(cursor,ps[ps.length-1]);return parts;
}
function hPartPoints(part,n=16){if(part.kind==='line')return [part.a,part.b];return Array.from({length:n+1},(_,i)=>H_P(H_V(part.radial).applyAxisAngle(H_V(part.normal),part.angle*i/n).add(H_V(part.center))));}
function hPathLength(parts){return parts.reduce((s,p)=>s+(p.kind==='line'?H_D(p.a,p.b):p.radius*p.angle),0);}
function hBound(points,radius){const b=new THREE.Box3().setFromPoints(points.map(H_V)).expandByScalar(radius);return {min:H_P(b.min),max:H_P(b.max)};}
function hPipe(d){
 const D=d.diameterOuter||.025,I=d.insulationThickness??0,pts=hClean(d.points||[hPoint(d.from),hPoint(d.to)]);
 const r=hRec({...d,shape:'route',points:pts,pos:pts[0],diameterOuter:D,insulationThickness:I,elevationBasis:'CENTERLINE',kind:d.kind||'pipe'});
 r.renderPartsHVAC=hParts(pts,D+2*I);r.lengthM=hPathLength(r.renderPartsHVAC);r.coordinationBoxes=r.renderPartsHVAC.map(p=>hBound(hPartPoints(p),D/2+I));
 const color=MEP_LAYERS[d.layer][1];
 for(const p of r.renderPartsHVAC){
  const draw=(rad,insulation)=>{
   let m;if(p.kind==='line')m=hRod(r.group,p.a,p.b,rad*2,color);else m=hMesh(r.group,new THREE.TubeGeometry(new WP13Arc(H_V(p.center),H_V(p.radial),H_V(p.normal),p.angle),10,rad,8,false),[0,0,0],color);
   m.userData.hvacInsulation=insulation;m.userData.hvacCore=!insulation;if(insulation){m.material.color.multiplyScalar(.7);m.visible=HVAC.showInsulation;}else m.visible=!I||!HVAC.showInsulation;
  };
  draw(D/2,false);if(I)draw(D/2+I,true);
 }
 hPort(r,'start',pts[0],[0,1,0],D,r.kind,false);hPort(r,'end',pts[pts.length-1],[0,1,0],D,r.kind,false);
 if(d.from&&d.to)hEdges(r,d.from,d.to);
 return hMeshTag(r);
}
function hOrth(a,b,axes=[0,2,1]){let p=a.slice(),out=[p.slice()];for(const k of axes)if(Math.abs(p[k]-b[k])>1e-7){p[k]=b[k];out.push(p.slice());}return out;}
function hRoute(id,layer,level,D,from,to,extra={}){
 return hPipe({id,name:extra.name||id,layer,level,diameterOuter:D,from,to,points:hOrth(hPoint(from),hPoint(to)),refs:extra.refs||['H6','H35','H47'],...extra});
}
// General three-port fitting. Main axis and branch axis are orthogonal.
function hJunction(id,level,p,axis,branch,D,layer,systemKey){
 const r=hRec({id,name:'Bộ chia / chạc nối · '+id,sourceTag:'Y / T · vị trí biểu diễn',shape:'hvacJunction',level,pos:p,layer,systemKey,kind:'junction',refs:['H6','H17','H47'],size:[.24,.24,.24]});
 const a=hAdd(p,hScale(axis,-.10)),b=hAdd(p,hScale(axis,.10)),c=hAdd(p,hScale(branch,.14));
 hRod(r.group,a,b,D,0xbfa575,true);
 const curve=new THREE.QuadraticBezierCurve3(H_V(p),H_V(hAdd(p,hScale(axis,.055))),H_V(c));
 hMesh(r.group,new THREE.TubeGeometry(curve,8,D/2,8,false),[0,0,0],0xbfa575,true);
 hPort(r,'in',a,hScale(axis,-1),D,'refrigerant');hPort(r,'out',b,axis,D,'refrigerant');hPort(r,'branch',c,branch,D,'refrigerant');
 HVAC.nodes.push(r.id);return hMeshTag(r);
}
function hAddTap(route,key,p){
 const dist=Math.min(...route.renderPartsHVAC.map(t=>{if(t.kind==='line'){const a=H_V(t.a),v=H_V(t.b).sub(a),q=H_V(p).sub(a),s=THREE.MathUtils.clamp(q.dot(v)/v.lengthSq(),0,1);return a.addScaledVector(v,s).distanceTo(H_V(p));}return Math.min(...hPartPoints(t,32).map(q=>H_D(p,q)));}));
 if(dist>1e-5)throw Error('Tap is off route '+route.id+' '+dist);
 hPort(route,key,p,[1,0,0],route.diameterOuter,'tap',false);return hAt(route,key);
}
// Rectangular sweeps form continuous elbows on horizontal routes; vertical shafts are straight.
function hRectPart(g,part,w,h,color){
 if(part.kind==='line'){
  const a=H_V(part.a),b=H_V(part.b),v=b.clone().sub(a),m=mepBox(g,...H_P(a.clone().lerp(b,.5)),w,h,v.length(),color);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v.normalize());return m;
 }
 const pts=hPartPoints(part,12).map(H_V),pos=[],idx=[],normal=H_V(part.normal).normalize();
 for(let i=0;i<pts.length;i++){
  const radial=pts[i].clone().sub(H_V(part.center)).normalize(),along=normal.clone().cross(radial).normalize(),up=Math.abs(normal.y)>.99?normal.clone().multiplyScalar(Math.sign(normal.y)):radial.clone(),side=along.clone().cross(up).normalize();
  for(const[s,t]of [[-1,-1],[1,-1],[1,1],[-1,1]])pos.push(...H_P(pts[i].clone().addScaledVector(side,s*w/2).addScaledVector(up,t*h/2)));
  if(i)for(let k=0;k<4;k++){const a=(i-1)*4+k,b=(i-1)*4+(k+1)%4,c=i*4+(k+1)%4,d=i*4+k;idx.push(a,b,c,a,c,d);}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return hMesh(g,geo,[0,0,0],color);
}
function hDuct(d){
 const raw=hClean(d.points||[hPoint(d.from),hPoint(d.to)]),pts=hClean(raw.flatMap((p,i)=>i?hOrth(raw[i-1],p).slice(1):[p])),w=d.width||.2,h=d.height||.2,I=d.insulationThickness||0;
 const r=hRec({...d,shape:'route',points:pts,pos:pts[0],width:w,height:h,insulationThickness:I,kind:'duct',elevationBasis:'CENTERLINE · BOD biểu diễn'});
 r.renderPartsHVAC=hParts(pts,Math.max(w,h)*.8);r.lengthM=hPathLength(r.renderPartsHVAC);r.coordinationBoxes=[];
 for(const p of r.renderPartsHVAC){
  const m=hRectPart(r.group,p,w,h,MEP_LAYERS[r.layer][1]);m.material.roughness=.45;m.material.metalness=.4;
  m.updateWorldMatrix(true,true);const bb=new THREE.Box3().setFromObject(m).expandByScalar(I);r.coordinationBoxes.push({min:H_P(bb.min),max:H_P(bb.max)});
  // Flanges belong to the same route; decoration does not grow the clash envelope.
  if(p.kind==='line'&&H_D(p.a,p.b)>.6){const a=H_V(p.a),v=H_V(p.b).sub(a).normalize(),len=H_D(p.a,p.b);for(let t=.35;t<len;t+=1.5){const pos=a.clone().addScaledVector(v,t),f=mepBox(r.group,...H_P(pos),w+.025,h+.025,.018,0xc4d3d8);f.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),v);f.userData.hvacDecoration=true;}}
 }
 hPort(r,'start',pts[0],[0,0,1],Math.min(w,h),'air',false);hPort(r,'end',pts[pts.length-1],[0,0,1],Math.min(w,h),'air',false);
 if(d.from&&d.to)hEdges(r,d.from,d.to);return hMeshTag(r);
}
function hFlex(id,layer,level,D,from,to,refs,systemKey){
 const a=hPoint(from),b=hPoint(to),d=H_D(a,b);
 // Branches are intentionally short; long distances must use a rigid duct.
 const bend=[a[0],a[1],b[2]],r=hPipe({id,name:'Ống mềm '+Math.round(D*1000)+' · '+id,layer,level,diameterOuter:D,insulationThickness:layer==='hvacExhaust'?0:.015,points:[a,bend,b],from,to,systemKey,refs,kind:'flex',note:'Ống mềm ngắn theo vùng mặt bằng; đầu nối và chiều dài đo từ hình học biểu diễn. Giới hạn mỗi đoạn mềm 3 m theo H-0011.'});
 r.isFlexible=true;r.maximumLengthM=3;
 for(const part of r.renderPartsHVAC){const ps=hPartPoints(part,12);for(let i=0;i<ps.length;i+=part.kind==='line'?1:3){const q=ps[i],next=ps[Math.min(i+1,ps.length-1)]||part.b;let ax=H_V(next).sub(H_V(q));if(ax.length()<.001)ax=H_V(part.b).sub(H_V(part.a));if(ax.length()<.001)continue;const ring=hRing(r.group,q,H_P(ax.normalize()),D/2+.016,.006);ring.userData.hvacDecoration=true;}}
 return r;
}
function hSupport(id,lv,p,spanWidth,baseY){
 const r=hRec({id,name:'Giá treo độc lập · '+id,layer:'hvacSupports',shape:'hvacSupport',level:lv,pos:p,refs:['H46','H47'],clashEligible:false,note:'Giá treo biểu diễn theo chi tiết; chưa tính tải, khoảng neo, vùng cốt thép và vị trí khoan.'});
 for(const s of [-1,1])hRod(r.group,[p[0]+s*spanWidth/2,p[1],p[2]],[p[0]+s*spanWidth/2,baseY,p[2]],.01,0x9bacb5,true);
 mepBox(r.group,p[0],p[1]-.04,p[2],spanWidth+.1,.03,.035,0x8eabb7);return hMeshTag(r);
}
function hNearestWall(lv,x,z,y,wantedYaw){
 const vertical=Math.abs(Math.sin(wantedYaw))>.7,candidates=[];
 for(const m of objects){if(m.userData.level!==lv||m.userData.cat!=='wall')continue;m.updateWorldMatrix(true,true);const b=new THREE.Box3().setFromObject(m),size=b.getSize(new THREE.Vector3());if(y<b.min.y+.05||y>b.max.y-.05)continue;
  const isX=size.x<size.z;if(isX!==vertical)continue;
  const along=isX?z:x,lo=isX?b.min.z:b.min.x,hi=isX?b.max.z:b.max.x,endClearance=m.userData.interior24&&b.min.y>LEVELS[lv].z+2?.015:.12;if(along<lo+endClearance||along>hi-endClearance)continue;
  const plane=isX?(b.min.x+b.max.x)/2:(b.min.z+b.max.z)/2,delta=Math.abs((isX?x:z)-plane);if(delta<1.6)candidates.push({mesh:m,box:b,plane,distance:delta,isX});
 }
 candidates.sort((a,b)=>a.distance-b.distance);return candidates[0]||null;
}
function hIndoor(spec){
 const lv=spec.level,ffl=LEVELS[lv].z,cy=HVAC_DATA.ceilings[lv],yaw=spec.yawDegrees*Math.PI/180,type=spec.type;
 let p=[spec.xz[0],ffl+(type==='wall'?2.35:cy+.22),spec.xz[1]],host=null;
 if(type==='wall'){
  host=hNearestWall(lv,p[0],p[2],p[1],yaw);
  if(host){const forward=hAxis({yaw},[0,0,1]),coord=host.isX?0:2;p[coord]=host.plane+forward[coord]*((host.isX?host.box.max.x-host.box.min.x:host.box.max.z-host.box.min.z)/2+.105+.005);}
  else HVAC.pending.push({id:'HOST-'+spec.id,title:'Tường lắp máy cần đối chiếu · '+spec.id,text:'Chưa khớp được tường kiến trúc ở vị trí ký hiệu nguồn; thân máy giữ vùng scan, chưa xác nhận ống âm.',refs:spec.refs});
 }
 const r=hRec({...spec,pos:p,yaw,shape:'hvac-'+type,layer:'hvacIndoor',systemKey:spec.system,capacityKW:spec.capacityKW,name:spec.room+' · '+spec.capacityKW+' kW',typeLabel:{ducted:'Giấu trần nối ống gió',wall:'Treo tường',cassette:'Cassette âm trần'}[type]});
 const g=r.group,local=new THREE.Group();local.position.set(...p);local.rotation.y=yaw;g.add(local);
 const w=type==='wall'?(spec.capacityKW>=11?1.2:.95):type==='cassette'?.88:1.2,h=type==='wall'?.31:type==='cassette'?.26:.24,dep=type==='wall'?.21:type==='cassette'?.88:.7;r.size=[w,h,dep];
 mepBox(local,0,0,0,w,h,dep,0xe4eaec);
 if(type==='wall'){
  mepBox(local,0,-.08,dep/2+.009,w*.92,.055,.025,0x597783);
  for(let k=0;k<5;k++)mepBox(local,0,-.085+k*.011,dep/2+.025,w*.88,.004,.006,0xc6d5d9);
  mepBox(local,w*.36,.055,dep/2+.013,.08,.025,.009,0x71dabd);
 }else if(type==='cassette'){
  mepBox(local,0,-h/2-.02,0,w+.08,.045,dep+.08,0xf2f3ef);
  mepBox(local,0,-h/2-.046,0,.48,.012,.48,0x6f8e9b);
  for(let k=0;k<8;k++)mepBox(local,-.21+k*.06,-h/2-.054,0,.018,.01,.42,0xb3c7cf);
  for(const s of [-1,1]){mepBox(local,s*.34,-h/2-.053,0,.07,.018,.65,0x415c68);mepBox(local,0,-h/2-.053,s*.34,.65,.018,.07,0x415c68);}
 }else{
  for(const s of [-1,1]){mepBox(local,0,0,s*(dep/2+.12),w,.27,.24,s<0?0x6f9eaa:0x768d9f);for(let k=0;k<7;k++)mepBox(local,-w*.43+k*w*.14,0,s*(dep/2+.247),.012,.22,.012,0x263f4d);}
  for(const s of [-1,1]){const m=hMesh(local,new THREE.CylinderGeometry(.16,.16,.02,16),[s*.26,h/2+.008,0],0x748d98);}
 }
 const portY=type==='wall'?-.08:-.07;
 const gasLocal=type==='wall'?[0,-.04,-dep/2-.065]:[-w/2-.08,0,.12];
 hPort(r,'liquid',hLocal(r,gasLocal),hAxis(r,type==='wall'?[0,0,-1]:[-1,0,0]),(spec.capacityKW<=5.6?6.4:9.5)/1000,'liquid');
 hPort(r,'vapour',hLocal(r,hAdd(gasLocal,[0,.07,0])),hAxis(r,type==='wall'?[0,0,-1]:[-1,0,0]),(spec.capacityKW<=5.6?12.7:15.9)/1000,'vapour');
 const drainLocal=type==='wall'?[w/2-.1,portY,-dep/2-.07]:[w/2+.075,portY,.1];
 hPort(r,'drain',hLocal(r,drainLocal),hAxis(r,type==='wall'?[0,0,-1]:[1,0,0]),.027,'condensate');
 if(type==='ducted'){
  hPort(r,'supply',hLocal(r,[0,0,-dep/2-.24]),hAxis(r,[0,0,-1]),.3,'supply',false);
  hPort(r,'return',hLocal(r,[0,0,dep/2+.24]),hAxis(r,[0,0,1]),.3,'return',false);
  hPort(r,'fresh',hLocal(r,[-w/2-.02,0,dep/2+.17]),hAxis(r,[-1,0,0]),.15,'fresh',false);
  const acc=hRec({id:r.id+'-ACCESS',name:'Cửa thăm / vùng bảo trì · '+spec.room,layer:'hvacSupports',shape:'hvacAccess',level:lv,pos:[p[0],ffl+cy-.02,p[2]+.9],clashEligible:false,refs:['H16','H46'],note:'Vị trí cửa thăm biểu diễn, kích thước và khoảng bảo trì cần xác nhận theo model / trần.'});
  mepBox(acc.group,...acc.pos,.6,.018,.6,0x718b97);mepBox(acc.group,acc.pos[0],acc.pos[1]-.012,acc.pos[2],.55,.01,.55,0xc8d6db);hMeshTag(acc);
 }
 if(host){
  if(!host.mesh.userData.wallHostId)host.mesh.userData.wallHostId='H-WALL-'+lv+'-'+HVAC.mounts.length;
  r.wallHost={id:host.mesh.userData.wallHostId,plane:host.plane,isX:host.isX,box:{min:H_P(host.box.min),max:H_P(host.box.max)}};
  HVAC.mounts.push({id:r.id,wall:r.wallHost.id,shiftM:H_D([spec.xz[0],p[1],spec.xz[1]],p),status:'Thân đặt theo mặt tường mô hình; định vị ngang cần chốt với kiến trúc.'});
 }
 hSupport(r.id+'-HANGER',lv,[p[0],p[1]+h/2+.02,p[2]],w*.75,ffl+LEVELS[lv].h-.21);
 return hMeshTag(r);
}
function hOutdoor(s){
 const lv=s.key==='T2'?2:13,base=s.key==='T2'?LEVELS[2].z:44.85,p=[s.xz[0],base+.2+s.size[1]/2,s.xz[1]];
 const r=hRec({id:'H-ODU-'+s.key.replace('+','_'),name:s.sourceTag+' · '+s.capacityKW+' kW',sourceTag:s.sourceTag,systemKey:s.key,layer:'hvacOutdoor',shape:'hvacOutdoor',type:s.kind,capacityKW:s.capacityKW,level:lv,pos:p,size:s.size,refs:s.refs,sourceCoolingKW:s.capacityKW,electricalScheduleCoolingKW:s.key==='T9+10'?145.6:null,electricalInputKW:s.key==='T9+10'?45.89:null});
 const [w,h,dep]=s.size,service=s.serviceSide||-1;
 mepBox(r.group,...p,w,h,dep,0xd6e0e5);
 const fanAxis=s.kind==='split'?[0,0,1]:[0,1,0],fanCount=s.kind==='split'?1:Math.max(2,Math.round(Math.max(w,dep)/1.2));r.visualFanCount=fanCount;r.note+=' Tổ hợp ODU là một nhóm; vạch chia và quạt là hình biểu diễn, chưa là số module đặt hàng.';
 for(let k=0;k<fanCount;k++){
  const t=(k+.5)/fanCount-.5,fp=s.kind==='split'?[p[0],p[1],p[2]+dep/2+.02]:w>=dep?[p[0]+t*w,p[1]+h/2+.018,p[2]]:[p[0],p[1]+h/2+.018,p[2]+t*dep];
  const radius=s.kind==='split'?.31:Math.min(.47,Math.min(w,dep)*.43),m=hMesh(r.group,new THREE.CylinderGeometry(radius,radius,.025,24),fp,0x344d5b);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),H_V(fanAxis));
  for(const rr of [.45,.7,.94])hRing(r.group,fp,fanAxis,radius*rr,.008);
  for(let j=0;j<3;j++){const ang=j*Math.PI*2/3,ax=s.kind==='split'?[Math.cos(ang)*radius*.85,Math.sin(ang)*radius*.85,0]:[Math.cos(ang)*radius*.85,0,Math.sin(ang)*radius*.85];hRod(r.group,fp,hAdd(fp,ax),.025,0x9bb0ba,true);}
 }
 for(let k=0;k<9;k++)mepBox(r.group,p[0],p[1]-h*.4+k*h*.09,p[2]-dep/2-.008,w*.91,.035,.018,0x64808e);
 for(let k=1;k<fanCount;k++)if(w>=dep)mepBox(r.group,p[0]-w/2+k*w/fanCount,p[1],p[2]+dep/2+.008,.014,h,.015,0x7f9aa7);
 const support=hRec({id:r.id+'-BASE',name:'Bệ + giảm chấn M12 · '+s.sourceTag,shape:'hvacBase',layer:'hvacOutdoor',level:lv,pos:[p[0],base+.1,p[2]],refs:['H46'],clashEligible:false});
 mepBox(support.group,...support.pos,w+.2,.2,dep+.2,0x879ba3);
 for(const dx of [-w*.4,w*.4])for(const dz of [-dep*.38,dep*.38]){mepBox(support.group,p[0]+dx,base+.205,p[2]+dz,.10,.01,.10,0x223a46);hRod(support.group,[p[0]+dx,base+.19,p[2]+dz],[p[0]+dx,base+.24,p[2]+dz],.012,0xc6d4da,true);}
 hMeshTag(support);
 hPort(r,'liquid',[p[0]+service*(w/2+.10),base+.54,p[2]-.13],[service,0,0],.0191,'liquid');hPort(r,'vapour',[p[0]+service*(w/2+.10),base+.64,p[2]+.02],[service,0,0],s.kind==='split'?.0159:.0413,'vapour');
 hPort(r,'power',[p[0]+service*(w/2+.1),base+.44,p[2]-.27],[service,0,0],.03,'power');return hMeshTag(r);
}
// Floor distributions have two arms fed by the actual ODU group, no cross-group links.
function hGasFloor(lv,systemKey,rows,feeds){
 for(const [medium,layer,dy]of [['liquid','hvacLiquid',0],['vapour','hvacVapour',.10]]){
  const y=LEVELS[lv].z+HVAC_DATA.ceilings[lv]+.12+dy,origin=[6.55,y,10.65+dy*.25],D=medium==='liquid'?.0159:.0286;
  const root=hJunction('H-Y-'+systemKey+'-T'+lv+'-'+medium,lv,origin,[1,0,0],[0,0,1],D,layer,systemKey);
  const feed=feeds[medium];hRoute('H-GAS-FEED-'+systemKey+'-'+lv+'-'+medium,layer,lv,D,feed,hAt(root,'branch'),{systemKey,insulationThickness:.013,refs:['H6','H35',rows[0].refs[1]],name:'Gas '+medium+' · nhánh '+systemKey+' / T'+lv});
  const left=rows.filter(r=>r.pos[0]<origin[0]),right=rows.filter(r=>r.pos[0]>=origin[0]);
  for(const [arr,sgn,start]of [[left,-1,'in'],[right,1,'out']]){
   arr.sort((a,b)=>sgn*(a.pos[0]-b.pos[0])||a.pos[2]-b.pos[2]);let previous=hAt(root,start);
   if(!arr.length){root.ports[start].unused=true;continue;}
   for(let i=0;i<arr.length;i++){
    const unit=arr[i],last=i===arr.length-1,leafD=(medium==='liquid'?(unit.capacityKW<=5.6?.0064:.0095):(unit.capacityKW<=5.6?.0127:.0159));
    let branch=previous;
    if(!last){
     // Slightly separate taps for multiple machines at the same X; elevations stay canonical.
     const x=unit.pos[0]+sgn*(.12+i*.09),p=[x,y,origin[2]],j=hJunction('H-Y-'+unit.id+'-'+medium,lv,p,[sgn,0,0],[0,0,unit.pos[2]<origin[2]?-1:1],D,layer,systemKey);
     hRoute('H-GAS-HEADER-'+unit.id+'-'+medium,layer,lv,D,previous,hAt(j,'in'),{systemKey,insulationThickness:.013,refs:['H6',unit.refs[1]],name:'Gas '+medium+' · phân phối '+unit.room});branch=hAt(j,'branch');previous=hAt(j,'out');
    }
    const to=hAt(unit,medium),a=hPoint(branch),b=hPoint(to);
    let pts=hOrth(a,b,[0,2,1]),concealed=[];
    if(unit.type==='wall'&&unit.wallHost){
     const host=unit.wallHost,axis=host.isX?0:2,p0=b.slice();p0[axis]=host.plane-hAxis(unit,[0,0,1])[axis]*.025;p0[1]=y;
     const p1=p0.slice();p1[1]=b[1];pts=hClean([...hOrth(a,p0,[0,2,1]),p1,b]);concealed=[{a:p0,b:p1,hostId:host.id}];
    }
    const route=hPipe({id:'H-GAS-'+unit.id+'-'+medium,name:'Gas '+medium+' · '+unit.room,level:lv,layer,kind:'refrigerant',diameterOuter:leafD,insulationThickness:.013,points:pts,from:branch,to,systemKey,refs:['H6',unit.refs[1],'H46','H47'],concealedSegments:concealed,wallHosted:!!concealed.length});
    if(last)previous=null;
   }
  }
 }
}
function hRiserNode(id,lv,p,D,layer,key){
 const r=hRec({id,name:'Nối trục '+key+' · '+LEVELS[lv].name,shape:'hvacCoupling',layer,level:lv,pos:p,systemKey:key,refs:['H35']});
 hPort(r,'in',hAdd(p,[0,.10,0]),[0,1,0],D,'refrigerant');hPort(r,'out',hAdd(p,[0,-.10,0]),[0,-1,0],D,'refrigerant');hRod(r.group,hPoint(hAt(r,'in')),hPoint(hAt(r,'out')),D,0xbda878,true);return hMeshTag(r);
}
// Roof routes use the combined equipment geometry, even when one service is hidden.
// Short vertical nozzle tails remain connected; the horizontal route avoids full bodies.
function hRoofObstacles(y,margin){
 const result=[];
 for(const r of MEP.records){if(r.level!==13||!(r.shape==='hvacOutdoor'||['W-ROOF-1','W-ROOF-2','W-BOOST-1','W-BOOST-2','W-PRESSURE-100'].includes(r.id)))continue;
  r.group.updateWorldMatrix(true,true);const box=new THREE.Box3().setFromObject(r.group);if(y<box.min.y-margin||y>box.max.y+margin)continue;
  // ODU port stubs must be reachable. Its main body, rather than the nozzle itself, is the routing obstacle.
  const min=r.shape==='hvacOutdoor'?[r.pos[0]-r.size[0]/2,r.pos[2]-r.size[2]/2]:[box.min.x,box.min.z];
  const max=r.shape==='hvacOutdoor'?[r.pos[0]+r.size[0]/2,r.pos[2]+r.size[2]/2]:[box.max.x,box.max.z];
  result.push({id:r.id,min:min.map(v=>v-margin),max:max.map(v=>v+margin)});
 }
 result.push({id:'H-EAF-TUM-01',min:[9.87-margin,21.40-margin],max:[10.93+margin,22.18+margin]});return result;
}
function hRoofGridPath(a,b,y,radius){
 const margin=radius+.025,obstacles=hRoofObstacles(y,margin),eps=.002;
 const xs=[a[0],b[0],.18,13.27],zs=[a[2],b[2],11.92,22.14,17.77,19.08,20.78];
 for(const o of obstacles){xs.push(o.min[0]-eps,o.max[0]+eps);zs.push(o.min[1]-eps,o.max[1]+eps);}
 const unique=ar=>[...new Set(ar.map(v=>+v.toFixed(6)))].sort((u,v)=>u-v),X=unique(xs),Z=unique(zs),nodes=[];
 const blocked=(x,z)=>obstacles.some(o=>x>o.min[0]+1e-6&&x<o.max[0]-1e-6&&z>o.min[1]+1e-6&&z<o.max[1]-1e-6);
 const index=new Map();for(let i=0;i<X.length;i++)for(let j=0;j<Z.length;j++){if(blocked(X[i],Z[j]))continue;index.set(i+','+j,nodes.length);nodes.push({i,j,x:X[i],z:Z[j]});}
 const find=p=>index.get(X.findIndex(v=>Math.abs(v-p[0])<1e-5)+','+Z.findIndex(v=>Math.abs(v-p[2])<1e-5));
 const start=find(a),goal=find(b);if(start===undefined||goal===undefined)throw Error('Roof gas endpoint inside equipment: '+JSON.stringify({a,b}));
 const free=(u,v)=>!obstacles.some(o=>Math.abs(u.x-v.x)<1e-7?u.x>o.min[0]+1e-6&&u.x<o.max[0]-1e-6&&Math.min(u.z,v.z)<o.max[1]-1e-6&&Math.max(u.z,v.z)>o.min[1]+1e-6:u.z>o.min[1]+1e-6&&u.z<o.max[1]-1e-6&&Math.min(u.x,v.x)<o.max[0]-1e-6&&Math.max(u.x,v.x)>o.min[0]+1e-6);
 const dist=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),open=new Set([start]);dist[start]=0;
 while(open.size){let current=-1,best=Infinity;for(const id of open){const n=nodes[id],cost=dist[id]+Math.abs(n.x-b[0])+Math.abs(n.z-b[2]);if(cost<best){best=cost;current=id;}}if(current===goal)break;open.delete(current);const u=nodes[current];
  for(const [di,dj]of [[1,0],[-1,0],[0,1],[0,-1]]){const id=index.get((u.i+di)+','+(u.j+dj));if(id===undefined||!free(u,nodes[id]))continue;const v=nodes[id],next=dist[current]+Math.abs(u.x-v.x)+Math.abs(u.z-v.z);if(next+1e-8<dist[id]){dist[id]=next;prev[id]=current;open.add(id);}}
 }
 if(!Number.isFinite(dist[goal]))throw Error('No connected roof gas corridor');const path=[];for(let id=goal;id>=0;id=prev[id]){const n=nodes[id];path.push([n.x,y,n.z]);if(id===start)break;}path.reverse();
 const clean=[];for(const p of path){if(clean.length>1){const u=clean[clean.length-2],v=clean[clean.length-1];if(Math.abs(u[0]-v[0])<1e-7&&Math.abs(v[0]-p[0])<1e-7||Math.abs(u[2]-v[2])<1e-7&&Math.abs(v[2]-p[2])<1e-7)clean.pop();}clean.push(p);}return clean;
}
function hRoofGasPoints(odu,medium,a,b,dy){
 const D=medium==='liquid'?.0191:.0413,radius=D/2+.013,y=45.16+dy;
 const axis=odu.ports[medium].axis,tail=hAdd(a,hScale(axis,.015)),entry=[tail[0],y,tail[2]],end=[b[0],y,b[2]];
 return hClean([a,tail,entry,...hRoofGridPath(entry,end,y,radius),b]);
}
function hBuildGas(units,odus){
 const groups=HVAC_DATA.outdoorGroups;
 for(let gi=0;gi<groups.length;gi++){
  const s=groups[gi],odu=odus.get(s.key),rows=units.filter(r=>r.systemKey===s.key),levels=[...new Set(rows.map(r=>r.level))].sort((a,b)=>b-a);
  if(s.kind==='split'){
   for(const r of rows)for(const [medium,layer]of [['liquid','hvacLiquid'],['vapour','hvacVapour']]){
    const from=hAt(odu,medium),to=hAt(r,medium),b=hPoint(to),yy=LEVELS[r.level].z+HVAC_DATA.ceilings[r.level]+.08;
    let pts=hOrth(hPoint(from),[b[0],yy,b[2]],[0,2,1]);let concealed=[];
    if(r.wallHost){const axis=r.wallHost.isX?0:2,p0=[b[0],yy,b[2]];p0[axis]=r.wallHost.plane-hAxis(r,[0,0,1])[axis]*.025;const p1=p0.slice();p1[1]=b[1];pts=hClean([...hOrth(hPoint(from),p0,[0,2,1]),p1,b]);concealed=[{a:p0,b:p1,hostId:r.wallHost.id}];}else pts.push(b);
    hPipe({id:'H-GAS-'+r.id+'-'+medium,name:'Gas độc lập '+s.sourceTag+' · '+medium,layer,level:r.level,diameterOuter:medium==='liquid'?.0095:.0159,insulationThickness:.013,points:pts,from,to,systemKey:s.key,refs:r.refs,concealedSegments:concealed});
   }continue;
  }
  const feedsByFloor={};
  for(const [medium,layer,dy]of [['liquid','hvacLiquid',0],['vapour','hvacVapour',.10]]){
   const x=5.82+gi*.105,z=20.68+dy,top=45.12+dy;let previous=hAt(odu,medium);
   for(let lv=13;lv>=Math.min(...levels);lv--){
    const yy=lv===13?top:LEVELS[lv].z+HVAC_DATA.ceilings[lv]+.12+dy;
    const node=levels.includes(lv)?hJunction('H-RISER-'+s.key+'-'+lv+'-'+medium,lv,[x,yy,z],[0,-1,0],[1,0,0],medium==='liquid'?.0191:.0413,layer,s.key):hRiserNode('H-RISER-'+s.key+'-'+lv+'-'+medium,lv,[x,yy,z],medium==='liquid'?.0191:.0413,layer,s.key);
    const inlet=hAt(node,'in'),a=hPoint(previous),b=hPoint(inlet);
    hPipe({id:'H-R-GAS-'+s.key+'-'+lv+'-'+medium,name:'Trục '+s.sourceTag+' · '+medium+' · '+LEVELS[lv].name,layer,level:lv,diameterOuter:medium==='liquid'?.0191:.0413,insulationThickness:.013,points:lv===13?hRoofGasPoints(odu,medium,a,b,dy):hOrth(a,b,[0,2,1]),from:previous,to:inlet,systemKey:s.key,refs:['H6','H35','H44'],riser:true});
    if(levels.includes(lv)){feedsByFloor[lv]=feedsByFloor[lv]||{};feedsByFloor[lv][medium]=hAt(node,'branch');}
    previous=hAt(node,'out');if(lv===Math.min(...levels))node.ports.out.unused=true;
   }
  }
  for(const lv of levels)hGasFloor(lv,s.key,rows.filter(r=>r.level===lv),feedsByFloor[lv]);
 }
}
function hBoundary(id,lv,p,name,refs){
 const r=hRec({id,name,sourceTag:'Đầu chờ / vùng đấu theo bản vẽ',layer:'hvacCondensate',level:lv,pos:p,shape:'hvacBoundary',physical:false,clashEligible:false,refs,note:'Điểm kết thúc biểu diễn tại vùng nguồn. Đầu nối vào mạng thoát mưa V14 chưa được định vị đủ, cần phối hợp; không tự nối vào ống phân/thoát xám.'});
 const m=hMesh(r.group,new THREE.OctahedronGeometry(.11),p,0xf2b367);hPort(r,'in',p,[0,0,-1],.042,'rain-boundary',false);return hMeshTag(r);
}
function hBuildCondensate(units){
 const segs=new Map();
 for(const s of HVAC_DATA.condensateStacks){
  const start=s.bottomLevel,lowest=LEVELS[start].z-.25,end=LEVELS[13].z+.15;
  const boundary=hBoundary('H-CDP-OUT-'+s.key,start,[s.xz[0],lowest,s.xz[1]-.25],'Nước ngưng '+s.caption+' · đầu chờ thoát mưa',['H8','H36']);
  let prior=hAt(boundary,'in');
  for(let lv=start;lv<=13;lv++){
   const a=lv===start?[s.xz[0],lowest,s.xz[1]]:[s.xz[0],LEVELS[lv].z,s.xz[1]],b=[s.xz[0],lv===13?end:LEVELS[lv+1].z,s.xz[1]];
   const r=hPipe({id:'H-CDP-STACK-'+s.key+'-'+lv,name:'Trục ngưng '+s.caption+' · D42 · '+LEVELS[lv].name,layer:'hvacCondensate',level:lv,diameterOuter:.042,insulationThickness:.01,points:[a,b],refs:['H8','H36'],riser:true,drainage:true,sourceCaption:s.caption});
   if(lv===start){hRoute('H-CDP-OUTLET-'+s.key,'hvacCondensate',lv,.042,hAt(r,'start'),prior,{insulationThickness:.01,refs:['H36'],name:'Chuyển ra thoát mưa · '+s.caption});}else HVAC.links.push({route:r.id,from:hAt(r,'start'),to:prior,kind:'riser-continuity'});
   prior=hAt(r,'end');segs.set(s.key+'-'+lv,r);
  }
 }
 // T1 front drains separately to outside rainwater points, rather than rising to the T2 stack foot.
 const t1ends={A1:hBoundary('H-CDP-T1-A1',1,[.65,LEVELS[1].z+2.5,-1.55],'T1 · ngưng ra thoát mưa phía A/1',['H38']),A5:hBoundary('H-CDP-T1-A5',1,[23.0,LEVELS[1].z+2.5,-1.55],'T1 · ngưng ra thoát mưa phía A/5',['H38'])};
 for(const u of units){
  const lv=u.level,a=hPoint(hAt(u,'drain')),dir=u.ports.drain.axis,start=hAdd(a,hScale(dir,.085)),low=hAdd(start,[0,-.07,0]),low2=hAdd(low,hScale(dir,.11)),trapEnd=hAdd(low2,[0,.035,0]);
  const trap=hPipe({id:'H-CDP-TRAP-'+u.id,name:'Xi phông ngưng · '+u.room,layer:'hvacCondensate',level:lv,diameterOuter:.027,insulationThickness:.01,points:[a,start,low,low2,trapEnd],refs:[u.refs[1],'H46','H47'],kind:'trap',drainage:true,systemKey:u.systemKey,note:'Xi phông hình học điển hình; kích thước và nước làm kín cần xác nhận theo model. Có đoạn dâng cục bộ của bẫy, không tính như tuyến dốc thông thường.'});
  // The trap starts at the device and its outlet is a distinct port, not a self-loop.
  trap.from=hAt(u,'drain');trap.to=hAt(trap,'end');HVAC.links.push({route:trap.id,from:trap.from,to:trap.to,kind:'trap'});
  const key=u.pos[2]<10.0?(u.pos[0]<13.3?'A1':'A5'):'B4',stack=segs.get(key+'-'+lv),b0=key==='B4'?[13.75,0,11.15]:key==='A1'?[.65,0,-1.32]:[23.0,0,-1.32];
  let raw=[trapEnd.slice()];
  // Front condensate follows the facade zone, back rooms return along B/4-5.
  if(key==='B4')raw.push([b0[0],trapEnd[1],trapEnd[2]],[b0[0],trapEnd[1],b0[2]]);
  else raw.push([trapEnd[0],trapEnd[1],b0[2]],[b0[0],trapEnd[1],b0[2]]);
  raw=hClean(raw);let run=0;const slope=(lv===7?.015:lv===8?.013:lv===3?.012:.01);
  const pts=raw.map((p,i)=>{if(i)run+=Math.hypot(p[0]-raw[i-1][0],p[2]-raw[i-1][2]);return[p[0],trapEnd[1]-run*slope,p[2]];});
  let target;
  if(lv===1&&key!=='B4'){
   const q=hPoint(hAt(t1ends[key],'in'));const last=pts[pts.length-1];if(last[1]<q[1])q[1]=last[1]-.1;
   // Boundary position adapts downwards to preserve gravity for this illustrated terminal.
   const end=t1ends[key];end.ports.in.point=q;end.group.position.y=q[1]-end.pos[1];end.pos=q;pts.push([q[0],pts[pts.length-1][1],q[2]],q);target=hAt(end,'in');
  }else{
   const q=pts[pts.length-1];target=hAddTap(stack,'tap-'+u.id,q);
  }
  hPipe({id:'H-CDP-'+u.id,name:'Nhánh ngưng · '+u.room,layer:'hvacCondensate',level:lv,diameterOuter:u.type==='cassette'?.027:.034,insulationThickness:.01,points:pts,from:hAt(trap,'end'),to:target,kind:'condensate',drainage:true,slope,systemKey:u.systemKey,sourceSlope:lv===4||lv===5?'H-1004B có nhãn 0,0% cần đối chiếu':'Giữ nhãn đoạn theo mặt bằng gốc; tuyến biểu diễn theo nhóm',refs:[u.refs[1],'H8','H36','H46'],note:'Tuyến có dốc trong mô hình; tim nhánh và cao độ đầu đấu là biểu diễn, cần kiểm phối hợp với trần/tường. Không xác nhận cốt thi công từ nhãn tầng.'});
 }
}
function hGrille(id,lv,p,size,type,refs,role,systemKey,yaw=0){
 const wall=type==='louver',w=size[0],h=size[1],r=hRec({id,name:(wall?'Louver':role==='supply'?'Miệng cấp':'Miệng hồi')+' · '+id,layer:'hvacTerminal',shape:'hvacGrille',type,level:lv,pos:p,size:wall?[w,h,.12]:[w,.085,h],refs,role,systemKey});
 const g=new THREE.Group();g.position.set(...p);g.rotation.y=yaw;r.group.add(g);
 if(wall){mepBox(g,0,0,0,w,h,.1,0xa8bdc5);mepBox(g,0,0,.058,w-.04,h-.04,.01,0x294957);for(let i=0;i<Math.max(3,Math.round(h/.045));i++)mepBox(g,0,-h/2+.03+i*(h-.06)/Math.max(2,Math.round(h/.045)-1),.068,w-.035,.016,.04,0xc2d4d9);}
 else{mepBox(g,0,0,0,w,.075,h,0xc8d7db);mepBox(g,0,-.041,0,w-.025,.012,h-.025,0x3e5d6a);const n=type==='slot'?3:5;for(let i=1;i<=n;i++){const f=i/(n+1);mepBox(g,0,-.052,-h/2+h*f,w-.035,.006,type==='slot'?.008:.014,0xe0e9ea);}}
 hPort(r,'air',wall?[p[0]-.1,p[1],p[2]]:[p[0],p[1]+.09,p[2]],wall?[-1,0,0]:[0,1,0],.25,role,false);return hMeshTag(r);
}
function hBuildAir(units){
 for(const u of units.filter(r=>r.type==='ducted')){
  const lv=u.level,ffl=LEVELS[lv].z,cy=HVAC_DATA.ceilings[lv],n=u.terminals.length;
  for(const [role,layer,sign]of [['supply','hvacSupply',-1],['return','hvacReturn',1]]){
   const root=hPoint(hAt(u,role));
   for(let i=0;i<n;i++){
    const value=u.terminals[i],isSlot=value>600,size=isSlot?[value/1000,.15]:[value/1000,value/1000],side=(i-(n-1)/2)*1.32,local=[side,-.15,sign*1.5],p=hLocal(u,local);p[1]=ffl+cy;
    const gr=hGrille('H-'+(role==='supply'?'SAG':'RAG')+'-'+u.id+'-'+i,lv,p,size,isSlot?'slot':'diffuser',u.refs,role,u.systemKey,u.yaw);
    // A separate takeoff at each plenum side keeps branches below the 3 m flexible limit.
    const take=hAdd(root,hAxis(u,[side*.52,0,0]));hPort(u,role+'-'+i,take,u.ports[role].axis,.30,role,false);
    if(H_D(root,take)>.01)hDuct({id:'H-PLENUM-'+role+'-'+u.id+'-'+i,name:'Hộp gió '+role+' · '+u.room,layer,level:lv,width:.32,height:.24,points:[root,take],from:hAt(u,role),to:hAt(u,role+'-'+i),systemKey:u.systemKey,refs:['H46',u.refs[0]],insulationThickness:role==='supply'?.015:.012});
    hFlex('H-FLEX-'+role+'-'+u.id+'-'+i,layer,lv,value>=600?.30:.25,hAt(u,role+'-'+i),hAt(gr,'air'),[u.refs[0],'H16','H47'],u.systemKey);
   }
  }
 }
 // Fresh air: one FAF at the facade near grid 5/B on each floor, distribution along corridor.
 for(const f of HVAC_DATA.freshFans){
  const lv=f.level,ffl=LEVELS[lv].z,y=ffl+HVAC_DATA.ceilings[lv]+.12,p=[22.65,y,10.3],refs=[lv===1?'H20':lv<=3?'H21':lv<=6?'H22':lv<=8?'H23':lv<=10?'H24':'H25','H37','H46','H48'];
  const fan=hFan({id:'H-FAF-T'+lv,sourceTag:f.sourceTag,name:'Gió tươi T'+lv+' · '+f.flowM3H+' m³/h',layer:'hvacFresh',level:lv,pos:p,axis:[-1,0,0],flowM3H:f.flowM3H,pressurePa:200,voltage:f.voltage,size:[.42,.35,.55],refs});
  const l=hGrille('H-FAL-T'+lv,lv,[23.66,y,10.3],f.louver,'louver',refs,'fresh','FAD-T'+lv,Math.PI/2);
  // The facade grille port is moved to its actual inward face in world coordinates.
  l.ports.air.point=[23.54,y,10.3];l.ports.air.axis=[-1,0,0];
  hDuct({id:'H-FAD-INTAKE-T'+lv,name:'Đầu lấy gió + lọc G3 · T'+lv,layer:'hvacFresh',level:lv,width:.3,height:.25,points:[hPoint(hAt(l,'air')),hPoint(hAt(fan,'in'))],from:hAt(l,'air'),to:hAt(fan,'in'),refs,systemKey:'FAD-T'+lv});
  const header=hDuct({id:'H-FAD-HEADER-T'+lv,name:'Gió tươi hành lang · T'+lv,layer:'hvacFresh',level:lv,width:lv>=12?.55:lv<=3?.4:.3,height:.25,points:[hPoint(hAt(fan,'out')),[21.8,y,9.05],[.9,y,9.05]],refs,systemKey:'FAD-T'+lv});
  hEdges(header,hAt(fan,'out'),hAt(header,'end'));
  const served=units.filter(u=>u.level===lv&&u.type==='ducted');
  for(let j=0;j<served.length;j++){
   const u=served[j],x=THREE.MathUtils.clamp(u.pos[0],1.0,21.5),tap=[x,y,9.05];hPort(header,'tap-'+j,tap,[0,0,-1],.2,'fresh',false);
   const b=hPoint(hAt(u,'fresh')),transition=[b[0],y,b[2]],route=hDuct({id:'H-FAD-'+u.id,name:'Gió tươi tới '+u.room,layer:'hvacFresh',level:lv,width:.20,height:.15,points:hOrth(tap,b,[2,0,1]),from:hAt(header,'tap-'+j),to:hAt(u,'fresh'),refs,systemKey:'FAD-T'+lv});
   hDamper('H-VCD-FAD-'+u.id,lv,route.points[0],[.2,.15],'VCD','hvacFresh',refs);
  }
  hSupport('H-SUP-FAF-'+lv,lv,[p[0],p[1]-.23,p[2]],.62,ffl+LEVELS[lv].h-.21);
 }
 hBuildExhaust();
}
function hFan(d){
 const r=hRec({...d,shape:'hvacFan'}),p=r.pos,axis=d.axis||[0,0,1],L=d.size?.[2]||.7,R=d.size?.[0]/2||.22;
 const a=hAdd(p,hScale(axis,-L/2)),b=hAdd(p,hScale(axis,L/2));
 hRod(r.group,a,b,R*2,0xb0c1c9,true);hRing(r.group,a,axis,R*1.05,.018);hRing(r.group,b,axis,R*1.05,.018);
 const hub=hAdd(p,hScale(axis,L/2+.01));hRod(r.group,hAdd(hub,hScale(axis,-.03)),hub,R*.38,0x526e7c);
 const dir=H_V(axis),side=Math.abs(dir.y)>.8?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0),across=dir.clone().cross(side).normalize();
 for(let k=0;k<5;k++){const ang=k*Math.PI*2/5,tip=H_V(hub).addScaledVector(side,Math.cos(ang)*R*.8).addScaledVector(across,Math.sin(ang)*R*.8);hRod(r.group,hub,H_P(tip),.045,0x688b9d);}
 hPort(r,'in',hAdd(p,hScale(axis,-L/2-.1)),hScale(axis,-1),R*2,'air');hPort(r,'out',hAdd(p,hScale(axis,L/2+.1)),axis,R*2,'air');
 return hMeshTag(r);
}
function hDamper(id,lv,p,size,type,layer,refs){
 const r=hRec({id,name:(type==='FD'?'Van chống cháy':'Van chỉnh gió')+' · '+id,shape:'hvacDamper',layer,level:lv,pos:p,size:[size[0],size[1],.12],refs,clashEligible:false,note:'Phụ kiện tại tuyến, không tính thành một ống độc lập để tránh đếm giao bao tại đầu nối. Cơ cấu/hướng lắp cần chốt sản phẩm.'});
 mepBox(r.group,...p,size[0]+.03,size[1]+.03,.07,0xb5cbd2);mepBox(r.group,p[0]+size[0]/2+.06,p[1],p[2],.10,.10,.07,type==='FD'?0xe98a65:0xe4ca78);return hMeshTag(r);
}
function hBuildExhaust(){
 const shaft=[8.95,21.8],risers=new Map();
 const dims=lv=>lv>=10?[.55,.55]:lv>=6?[.5,.5]:lv>=5?[.45,.4]:lv>=4?[.4,.3]:lv>=2?[.3,.3]:[.25,.2];
 for(let lv=1;lv<=13;lv++){
  const a=[shaft[0],LEVELS[lv].z+.15,shaft[1]],b=[shaft[0],lv===13?45.4:LEVELS[lv+1].z+.15,shaft[1]],s=dims(lv);
  const r=hDuct({id:'H-TED-STACK-'+lv,name:'Trục gió thải · '+LEVELS[lv].name,layer:'hvacExhaust',level:lv,width:s[0],height:s[1],points:[a,b],refs:['H36'],riser:true,systemKey:'TED'});risers.set(lv,r);
  if(lv>1)HVAC.links.push({route:r.id,from:hAt(r,'start'),to:hAt(risers.get(lv-1),'end'),kind:'riser-continuity'});
  if(lv>12)continue;
  const y=LEVELS[lv].z+HVAC_DATA.ceilings[lv]-.05,tap=[shaft[0],y,shaft[1]],main=hDuct({id:'H-TED-WC-'+lv,name:'Gom hút WC · '+LEVELS[lv].name,layer:'hvacExhaust',level:lv,width:.25,height:.2,points:[[1.2,y,21.0],[8.95,y,21.0],tap],refs:[lv===1?'H20':lv<=3?'H21':lv<=6?'H22':lv<=8?'H23':lv<=10?'H24':'H25','H36'],systemKey:'TED'});
  hPort(r,'tap',tap,[-1,0,0],.25,'exhaust',false);hEdges(main,hAt(main,'start'),hAt(r,'tap'));
  hDamper('H-FD-TED-'+lv,lv,[8.6,y,21.8],lv>=10&&lv<=11?[.35,.2]:[.25,.2],'FD','hvacExhaust',['H36','H48']);hDamper('H-VCD-TED-'+lv,lv,[8.3,y,21.8],[.25,.2],'VCD','hvacExhaust',['H36']);
  const pts=lv===1?[[.75,18.2],[2.1,18.2],[9.0,18.7],[10.0,18.7]]:[[.75,18.5],[2.1,18.5],[8.5,18.7],[9.4,18.7],[10.3,18.7]];
  for(let k=0;k<pts.length;k++){
   const[x,z]=pts[k],gr=hGrille('H-TEG-T'+lv+'-'+k,lv,[x,LEVELS[lv].z+HVAC_DATA.ceilings[lv],z],[.30,.30],'diffuser',main.refs,'exhaust','TED');
   gr.name='Hút vệ sinh T'+lv+' · TEG 300×300 + OBD';const tapPoint=[THREE.MathUtils.clamp(x,1.2,8.95),y,21.0];hPort(main,'branch-'+k,tapPoint,[0,0,-1],.15,'exhaust',false);
   const port=hPoint(hAt(gr,'air')),mid=[port[0],y,port[2]+.55],rigid=hDuct({id:'H-TED-BRANCH-T'+lv+'-'+k,name:'Nhánh hút WC T'+lv,layer:'hvacExhaust',level:lv,width:.15,height:.15,points:hOrth(mid,tapPoint,[2,0,1]),refs:main.refs,systemKey:'TED'});
   // Connect the short terminal tail explicitly instead of leaving a gap at the grille neck.
   hEdges(rigid,hAt(rigid,'start'),hAt(main,'branch-'+k));
   hFlex('H-TED-FLEX-T'+lv+'-'+k,'hvacExhaust',lv,.15,hAt(gr,'air'),hAt(rigid,'start'),main.refs,'TED');
  }
  // Private WC grilles at T10/T11 are separate from the five common-WC terminals.
  if(lv===10||lv===11)for(let k=0;k<(lv===10?3:4);k++){
   const x=lv===10?[1.4,9.0,15.8][k]:[.9,10.7,13.5,22.6][k],z=-.6,y2=y;
   const gr=hGrille('H-TEG-PRIVATE-'+lv+'-'+k,lv,[x,LEVELS[lv].z+HVAC_DATA.ceilings[lv],z],[.2,.2],'diffuser',['H'+(lv===10?24:25),'H48'],'exhaust','TED');gr.name='Hút WC riêng T'+lv+' · '+(k+1);
   const t=[8.95,y2,21.8];hPort(r,'private-'+k,t,[-1,0,0],.1,'exhaust',false);
   hDuct({id:'H-TED-PRIVATE-'+lv+'-'+k,name:'Gom WC riêng T'+lv+' · '+(k+1),layer:'hvacExhaust',level:lv,width:.1,height:.1,points:[hPoint(hAt(gr,'air')),[x,y2,0.6],[12.7,y2,0.6],[12.7,y2,11.05],[8.95,y2,11.05],t],from:hAt(gr,'air'),to:hAt(r,'private-'+k),refs:gr.refs,systemKey:'TED',note:'Tuyến thu WC riêng theo vùng mặt bằng, BOD và đoạn nối vào trục cần phối hợp; không phải 35 quạt chưa định vị ở H-2003.'});
  }
 }
 const top=risers.get(13),fan=hFan({id:'H-EAF-TUM-01',sourceTag:'EAF-TUM-01',name:'Hút vệ sinh mái · 9.100 m³/h',layer:'hvacExhaust',level:13,pos:[10.4,45.4,21.8],axis:[1,0,0],size:[.575,.6,.8],flowM3H:9100,pressurePa:450,voltage:'380 V/3P/50 Hz',refs:['H26','H36','H48']});
 hDuct({id:'H-TED-ROOF-ELBOW',name:'Co và côn chuyển vào EAF-TUM-01',layer:'hvacExhaust',level:13,width:.55,height:.55,points:hOrth(hPoint(hAt(top,'end')),hPoint(hAt(fan,'in'))),from:hAt(top,'end'),to:hAt(fan,'in'),refs:['H36'],systemKey:'TED'});
 const out=hBoundary('H-EAF-OUTSIDE',13,[12.0,45.15,21.8],'Xả gió thải ngoài nhà · W/I.S',['H26','H36']);out.layer='hvacExhaust';
 hPipe({id:'H-TED-575',name:'Ống tròn xả TED Ø575 · W/I.S',level:13,layer:'hvacExhaust',diameterOuter:.575,points:hOrth(hPoint(hAt(fan,'out')),hPoint(hAt(out,'in'))),from:hAt(fan,'out'),to:hAt(out,'in'),refs:['H36'],systemKey:'TED',kind:'round-duct'});
 hBasementAir();
}
function hBasementAir(){
 const lv=0,y=-.45,refs=['H19','H10','H27','H48'];
 const fan=hFan({id:'H-EAF-B1-MAIN',sourceTag:'EAF-B1-01',name:'Hút hầm · 25.000 m³/h',layer:'hvacExhaust',level:0,pos:[15.7,y,20.6],axis:[0,0,1],size:[.8,.9,.9],flowM3H:25000,pressurePa:300,voltage:'380 V/3P/50 Hz',refs,note:'Mã nguồn EAF-B1-01 bị lặp với quạt nhỏ. ID nội bộ tách riêng quạt hút hầm.'});
 const main=hDuct({id:'H-EAD-B1-MAIN',name:'Gió thải chính tầng hầm',layer:'hvacExhaust',level:0,width:1.2,height:.35,points:[[-25.0,y,8.85],[15.7,y,8.85],hPoint(hAt(fan,'in'))],refs,systemKey:'EAD-B1'});hEdges(main,hAt(main,'start'),hAt(fan,'in'));
 const stations=[[-24.0,8.85],[-17.3,8.85],[-10.2,8.85],[-4.7,8.85],[3.2,8.85],[12.6,8.85],[15.7,11.1],[15.7,18.0]];
 stations.forEach(([x,z],i)=>{for(const sign of [-1,1]){
  const p=x===15.7?[x+sign*.85,y,z]:[x,y,z+sign*.85],gr=hGrille('H-EAG-B1-'+i+'-'+sign,0,p,[1,.2],'slot',refs,'exhaust','EAD-B1');gr.name='Hút hầm · EAG 1000×200';
  const tap=[x,y,z];hPort(main,'tap-'+i+'-'+sign,tap,[0,0,sign],.2,'exhaust',false);
  hDuct({id:'H-EAD-B1-BR-'+i+'-'+sign,name:'Nhánh EAG tầng hầm',layer:'hvacExhaust',level:0,width:1,height:.2,points:hOrth(hPoint(hAt(gr,'air')),tap),from:hAt(gr,'air'),to:hAt(main,'tap-'+i+'-'+sign),refs,systemKey:'EAD-B1'});
 }});
 const out=hGrille('H-EAL-B1',1,[15.7,1.0,24.0],[1.3,.5],'louver',['H19','H20','H48'],'exhaust','EAD-B1');out.ports.air.point=[15.7,1.0,23.85];
 hDuct({id:'H-EAD-B1-DISCHARGE',name:'Xả hút hầm tới vùng louver tầng 1',layer:'hvacExhaust',level:0,width:1.2,height:.45,points:hOrth(hPoint(hAt(fan,'out')),hPoint(hAt(out,'air')),[2,1,0]),from:hAt(fan,'out'),to:hAt(out,'air'),refs,systemKey:'EAD-B1',note:'Vùng chuyển và đầu xả số hóa sơ bộ theo H-1001; cần kiểm chi tiết qua sàn/tường và louver riêng tầng 1.'});
 for(let k=0;k<2;k++){
  const x=k?21.5:17.6,small=hFan({id:'H-EAF-B1-PUMP-'+(k+1),sourceTag:k?'EAF-B1-02':'EAF-B1-01',name:'Hút phòng bơm '+(k?'PCCC':'sinh hoạt')+' · 550 m³/h',layer:'hvacExhaust',level:0,pos:[x,.1,-.35],axis:[0,0,1],size:[.25,.25,.25],flowM3H:550,voltage:'220 V/1P/50 Hz',refs});
  const grille=hGrille('H-EAG-B1-PUMP-'+k,0,[x,.1,-2.5],[.25,.25],'diffuser',refs,'exhaust','EAF-B1-PUMP-'+k),outlet=hGrille('H-EAL-B1-PUMP-'+k,0,[x,.1,.15],[.3,.3],'louver',refs,'exhaust','EAF-B1-PUMP-'+k);outlet.ports.air.point=[x,.1,.12];
  hPipe({id:'H-EAF-PUMP-IN-'+k,name:'Nhánh hút phòng bơm',layer:'hvacExhaust',level:0,diameterOuter:.15,points:hOrth(hPoint(hAt(grille,'air')),hPoint(hAt(small,'in'))),from:hAt(grille,'air'),to:hAt(small,'in'),refs,kind:'round-duct'});
  hPipe({id:'H-EAF-PUMP-OUT-'+k,name:'Nhánh xả phòng bơm',layer:'hvacExhaust',level:0,diameterOuter:.15,points:hOrth(hPoint(hAt(small,'out')),hPoint(hAt(outlet,'air'))),from:hAt(small,'out'),to:hAt(outlet,'air'),refs,kind:'round-duct'});
 }
}
function hLogical(d){
 const r=hRec({...d,shape:'route',physical:false,clashEligible:false,logicalOnly:true,kind:'logical'}),pts=d.points;r.points=pts;r.pos=pts[0];
 const geom=new THREE.BufferGeometry().setFromPoints(pts.map(H_V)),m=new THREE.Line(geom,new THREE.LineDashedMaterial({color:0xe2c578,dashSize:.15,gapSize:.1,clippingPlanes:[cutPlane]}));m.computeLineDistances();r.group.add(m);r.note='Quan hệ sơ đồ / tuyến biểu diễn. Không phải đường cáp thi công, không tham gia quét hình học. '+(d.note||'');hEdges(r,d.from,d.to);return hMeshTag(r);
}
function hBuildControls(units,odus){
 const boards=new Map();
 for(let lv=1;lv<=13;lv++){
  const p=[lv===13?3.8:5.15,LEVELS[lv].z+1.0,lv===13?20.0:20.55],r=hRec({id:'H-TD-AC'+lv,name:'Tủ điện HVAC · TD-AC'+lv,sourceTag:'TD-AC'+lv,layer:'hvacControls',shape:'cabinet',level:lv,pos:p,size:lv===13?[.8,1.5,.35]:[.4,.6,.225],refs:[lv<=2?'H10':lv<=4?'H11':lv<=6||lv===13?'H12':lv<=8?'H13':lv<=10?'H14':'H15','H'+(lv===13?34:lv===1?28:lv<=3?29:lv<=6?30:lv<=8?31:lv<=10?32:33),'H48'],electrical:{incoming:lv===13?'MCCB 3P 630 A/36 kA':lv===2||lv===8?'MCB 3P 32 A/10 kA':'MCB 3P 25 A/10 kA',enclosure:'Trong nhà · Form 1 · RAL7035',cabinetSizesStatus:'Dự kiến theo H-2003'}});
  mepBox(r.group,p[0],p[1]+r.size[1]/2,p[2],...r.size,0x294656);mepBox(r.group,p[0],p[1]+r.size[1]/2,p[2]+r.size[2]/2+.01,r.size[0]-.035,r.size[1]-.03,.015,0xb9c9cf);
  for(let k=0;k<3;k++)hMesh(r.group,new THREE.SphereGeometry(.012,8,4),[p[0]-.08+k*.08,p[1]+r.size[1]*.75,p[2]+r.size[2]/2+.025],[0xff6969,0xffd16b,0x66d6ad][k]);
  hPort(r,'distribution',[p[0],p[1]+r.size[1]+.03,p[2]],[0,1,0],.02,'power',false);boards.set(lv,r);hMeshTag(r);
 }
 for(const u of units){
  const lv=u.level,y=LEVELS[lv].z,p=[u.pos[0],y+1.2,u.pos[2]>11.7?12.0:8.95];
  let host=null;
  for(const dx of [0,-.6,.6,-1.1,1.1]){const candidate=hNearestWall(lv,p[0]+dx,p[2],p[1],0);if(candidate){p[0]+=dx;host=candidate;break;}}
  if(host)p[2]=host.plane+(u.pos[2]>host.plane?1:-1)*((host.box.max.z-host.box.min.z)/2+.0175);
  const r=hRec({id:'H-CTRL-'+u.id,name:'Điều khiển có dây · '+u.room,sourceTag:'Remote IDU',layer:'hvacControls',shape:'hvacController',level:lv,pos:p,size:[.12,.12,.025],refs:['H7','H16',u.refs[0]],systemKey:u.systemKey,heightFFL:1.2,note:'Cao độ 1,20 m theo chi tiết. Vị trí ngang ghép mặt tường để xem; cần chốt vị trí công tắc / cửa với kiến trúc.'});
  const mount=new THREE.Group();mount.position.set(...p);if(host&&u.pos[2]<host.plane)mount.rotation.y=Math.PI;r.group.add(mount);
  mepBox(mount,0,0,0,.12,.12,.025,0xe0e7e8);mepBox(mount,0,.018,.015,.085,.045,.006,0x527680);hPort(r,'bus',p,[0,0,1],.005,'control',false);hMeshTag(r);
  hPort(u,'control',hAdd(u.pos,[.3,.05,0]),[1,0,0],.006,'control',false);hPort(u,'power',hAdd(u.pos,[-.3,.05,0]),[-1,0,0],.01,'power',false);
  hLogical({id:'H-CTRL-LINK-'+u.id,name:'Điều khiển 2×1,25 · '+u.room,layer:'hvacControls',level:lv,points:hOrth(hPoint(hAt(r,'bus')),hPoint(hAt(u,'control'))),from:hAt(r,'bus'),to:hAt(u,'control'),refs:['H7','H9'],systemKey:u.systemKey});
  hLogical({id:'H-POWER-LINK-'+u.id,name:'Cấp điện IDU · '+u.room,layer:'hvacControls',level:lv,points:hOrth(hPoint(hAt(boards.get(lv),'distribution')),hPoint(hAt(u,'power'))),from:hAt(boards.get(lv),'distribution'),to:hAt(u,'power'),refs:boards.get(lv).refs,spec:'Nhánh nguồn theo bảng tủ; không gộp với dây điều khiển.'});
 }
 for(const o of odus.values())hLogical({id:'H-ODU-POWER-'+o.id,name:'Nguồn dàn nóng · '+o.sourceTag,layer:'hvacControls',level:o.level,points:hOrth(hPoint(hAt(boards.get(o.level===2?2:13),'distribution')),hPoint(hAt(o,'power'))),from:hAt(boards.get(o.level===2?2:13),'distribution'),to:hAt(o,'power'),refs:['H12','H34'],systemKey:o.systemKey});
 const c=hRec({id:'H-VRF-CENTRAL',name:'Bộ điều khiển trung tâm VRF · LAN/hub',layer:'hvacControls',shape:'hvacCentral',level:1,pos:[17.3,2.6,13.4],size:[.3,.2,.06],refs:['H7','H9'],clashEligible:false,note:'Quan hệ thiết bị theo sơ đồ VRF; vị trí trung tâm biểu diễn tại phòng vận hành, chưa có định vị chi tiết / điểm BMS.'});mepBox(c.group,...c.pos,...c.size,0x375766);mepBox(c.group,c.pos[0],c.pos[1],c.pos[2]+.035,.25,.14,.01,0x8ecabf);hMeshTag(c);
}
function hCompleteT2Hosts(){
 const lv=2,g=floorGroups[lv],e=LEVELS[lv].z,h=LEVELS[lv].h-.25;
 for(const m of [...objects])if(m.userData.level===lv&&(m.userData.room==='Phòng y tế'||m.userData.room==='Phòng đoàn Đảng'||['Tường · Phòng y tế','Tường · Phòng đoàn Đảng'].includes(m.userData.name)||(m.userData.cat==='furniture'&&m.position.x>13.4&&m.position.z>12)))removeV4(m);
 for(const m of [...labels])if(m.userData.level===lv&&m.userData.cat==='roomLabel'&&m.position.x>13.4&&m.position.z>12)removeV4(m);
 for(let i=roomData.length-1;i>=0;i--)if(roomData[i].level===lv&&['Phòng y tế','Phòng đoàn Đảng'].includes(roomData[i].name))roomData.splice(i,1);
 const start=objects.length;
 room(g,15.35,11.85,3.15,4.85,'Y tế','office',false);room(g,13.55,17.0,4.95,5.0,'Máy chủ','technical',false);room(g,18.75,11.85,4.65,10.2,'Đảng đoàn','meeting',false);
 wall(g,15.25,11.7,18.6,11.7,e,h,.25,.15,'T2 · Y tế / sảnh');
 wall(g,18.6,11.7,23.5,11.7,e,h,.8,.15,'T2 · Đảng đoàn / sảnh');
 wall(g,18.6,11.7,18.6,22.1,e,h,null,.15,'T2 · Máy chủ / Đảng đoàn');
 wall(g,15.25,11.7,15.25,16.85,e,h,3.5,.15,'T2 · Y tế / hành lang');
 wall(g,13.4,16.85,18.6,16.85,e,h,.45,.15,'T2 · Y tế / Máy chủ');
 for(const m of objects.slice(start))m.userData.source='V16 · KT1018 / H-1003B (trang 39): phân vùng Y tế, Máy chủ, Đảng đoàn; tọa độ số hóa theo scan, cần chốt kích thước kiến trúc.';
 HVAC.architectureAdjustments=[{level:2,source:'H39',description:'Thay tường phân phòng sơ bộ bằng vùng Y tế / Máy chủ / Đảng đoàn để đặt máy và nhánh âm tường.'}];
}
function hRoofChannels(){
 for(const [n,z,w,x1,x2]of [[1,19.18,.5,5.9,13.2],[2,20.78,.3,4.3,8.5],[3,21.50,.2,11.1,13.2]]){
  const y=44.96,r=hRec({id:'H-GAS-COVER-'+n,name:'Máng bảo vệ gas mái '+Math.round(w*1000)+'×200 · tôn 2 mm',layer:'hvacSupports',shape:'hvacSupport',level:13,pos:[(x1+x2)/2,y,z],refs:['H44','H47'],clashEligible:false,note:'Chi tiết máng tôn 2 mm riêng hệ gas, không gộp với máng điện nhẹ 1,2 mm. Chiều dài / cao độ / phạm vi nắp biểu diễn cần phối hợp tuyến mái.'});
  mepBox(r.group,...r.pos,x2-x1,.012,w,0x869aa4);for(const sign of [-1,1])mepBox(r.group,r.pos[0],y+.1,z+sign*w/2,x2-x1,.2,.012,0x869aa4);mepBox(r.group,r.pos[0],y+.206,z,x2-x1,.012,w+.025,0xa9b8bf);hMeshTag(r);
 }
}
function hCloseUnusedPorts(){
 for(const r of HVAC.records)for(const p of Object.values(r.ports||{}))if(p.unused){const cap=hRod(r.group,hAdd(p.point,hScale(p.axis,-.008)),hAdd(p.point,hScale(p.axis,.008)),p.diameter*1.12,0xc4cdd0,true);cap.userData.hvacDecoration=true;p.capped=true;}
}
function buildHVAC15(){
 hCompleteT2Hosts();
 const units=HVAC_DATA.equipment.map(hIndoor),odus=new Map(HVAC_DATA.outdoorGroups.map(s=>[s.key,hOutdoor(s)]));
 hBuildGas(units,odus);hBuildCondensate(units);hBuildAir(units);hBuildControls(units,odus);
 HVAC.units=units;HVAC.outdoors=[...odus.values()];hRoofChannels();hCloseUnusedPorts();HVAC.records.forEach(hMeshTag);
}
buildHVAC15();
