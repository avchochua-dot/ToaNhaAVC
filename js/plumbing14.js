/* V14: sanitary supplies follow actual wall hosts. World coordinates use metres.
   Wall / fixture locations remain digitizations of W10-19; W25 defines terminal details.
   Concealment is geometric, independent of the display switch. */
'use strict';
const PLUMBING14={version:'V14',hosts:[],rooms:[],devices:[],hosting:[],terminals:[],pending:[],connections:[]};
function wp14Wall(key,lv,a,b,door=null,th=.15){
 const n=objects.length,dy=LEVELS[lv].z,h=LEVELS[lv].h-.2,v=new THREE.Vector2(b[0]-a[0],b[1]-a[1]).normalize();
 wall(floorGroups[lv],a[0]-v.x*th/2,a[1]-v.y*th/2,b[0]+v.x*th/2,b[1]+v.y*th/2,dy,h,door===null?null:door+th/2,th,'Tường khu vệ sinh · '+key);
 for(const [i,m]of objects.slice(n).entries()){
  m.userData.wetWall14=true;m.userData.source='V14 · vùng tường theo mặt bằng / chi tiết Q2.5; số hóa XY, bề dày biểu diễn '+Math.round(th*1000)+' mm';
  if(m.userData.cat==='wall')wp14RegisterHost(key+'-'+i,lv,m,a,b,th);
 }
 return {key,level:lv,a,b,th};
}
function wp14RegisterHost(id,level,mesh,a,b,th){if(!mesh.userData.hostMaterial14){mesh.material=mesh.material.clone();mesh.userData.hostMaterial14=true;}mesh.userData.wallHostId=id;mesh.updateWorldMatrix(true,false);PLUMBING14.hosts.push({id,level,mesh,a,b,th});}
function wp14Room(key,lv,x0,z0,x1,z1,options={}){
 const room={key,level:lv,x0,z0,x1,z1,th:.15,...options};
 room.walls={N:{key:key+'-N',a:[x0,z0],b:[x1,z0],normal:[0,0,1]},S:{key:key+'-S',a:[x0,z1],b:[x1,z1],normal:[0,0,-1]},W:{key:key+'-W',a:[x0,z0],b:[x0,z1],normal:[1,0,0]},E:{key:key+'-E',a:[x1,z0],b:[x1,z1],normal:[-1,0,0]}};
 for(const side of ['N','S','W','E']){
  const w=room.walls[side];w.th=room.th;w.level=lv;
  if(options.reuse?.[side]){
   const ms=objects.filter(m=>m.userData.level===lv&&m.userData.cat==='wall'&&options.reuse[side](m));
   for(const[i,m]of ms.entries()){m.userData.wetWall14=true;wp14RegisterHost(w.key+'-'+i,lv,m,w.a,w.b,room.th);}
  }else if(!options.skip?.includes(side))wp14Wall(w.key,lv,w.a,w.b,options.doorSide===side?options.doorAt:null,room.th);
 }
 PLUMBING14.rooms.push(room);return room;
}
function wp14RemoveRoutes(ids){
 const set=new Set(ids);PLUMBING13.connections=PLUMBING13.connections.filter(c=>!set.has(c.route));for(const id of set)wpRemove12(id);
}
function wp14Place(r,pos,yaw,room,side){
 r.sourcePlacement13={pos:r.pos.slice(),ports:r.ports};r.pos=pos.slice();wp13Device(r);
 const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),yaw),origin=wp13V(pos);
 for(const m of r.group.children){m.position.sub(origin).applyQuaternion(q).add(origin);m.quaternion.premultiply(q);}
 for(const p of Object.values(r.ports)){p.point=wp13V(p.point).sub(origin).applyQuaternion(q).add(origin).toArray();p.axis=wp13V(p.axis).applyQuaternion(q).toArray();}
 r.mount14={room:room.key,side,wall:room.walls[side],yaw};r.status='V14 · thiết bị sát tường, cấp qua đầu chờ';r.note='Vị trí / hướng quay đối chiếu vùng tường trong W10–19. Thân sản phẩm và chiều dày tường vẫn là biểu diễn. Đoạn cấp dài nằm trong tường, ngoài tường chỉ có van góc và đoạn nối ngắn.';
 PLUMBING14.devices.push(r.id);wp13Tag(r);r.detailVersion='V14';return r;
}
function wp14WallPoint(w,p,inset=0){
 const x=p[0],z=p[2],out=p.slice();if(Math.abs(w.a[0]-w.b[0])<1e-7)out[0]=w.a[0]+w.normal[0]*inset;else out[2]=w.a[1]+w.normal[2]*inset;return out;
}
function wp14Contains(h,p,radius=0){
 const q=wp13V(p).applyMatrix4(h.inverse14),s=h.scale14;
 return ['x','y','z'].every(k=>Math.abs(q[k])+radius/Math.abs(s[k])<=.500002);
}
function wp14HostsAt(lv,p,radius=0){return PLUMBING14.hosts.filter(h=>h.level===lv&&wp14Contains(h,p,radius));}
function wp14TubeHosts(lv,p,radius){
 const hs=PLUMBING14.hosts.filter(h=>h.level===lv),direct=hs.filter(h=>wp14Contains(h,p,radius));if(direct.length)return direct;
 // A tube may cross the shared edge of two wall solids, e.g. the door lintel.
 // Test the entire bounding cube against their union, never against the door leaf.
 const found=new Map();for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
  const at=[p[0]+x*radius,p[1]+y*radius,p[2]+z*radius],hits=hs.filter(h=>wp14Contains(h,at));if(!hits.length)return [];for(const h of hits)found.set(h.id,h);
 }
 return [...found.values()];
}
function wp14Header(r,room,feed,privateRoom=false){
 const y=feed[1],{x0,z0,x1,z1}=room;let pts;
 if(room.kind==='male')pts=[feed,[feed[0],y,z0],[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,18.2]];
 else if(room.kind==='female')pts=[feed,[feed[0],y,20.9],[x0,y,20.9],[x0,y,z0],[x1,y,z0],[x1,y,z1],[9.32,y,z1]];
 else pts=[feed,[feed[0],y,z0],[x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0+.25]];
 r.sourcePoints13=r.points.map(p=>p.slice());wp13MoveRoute(r,pts);r.detailVersion='V14';r.wallHeader14=true;r.installation14='mixed';r.hostingRoom14=room.key;r.requiresWall14=true;r.refs=[...new Set([...r.refs,privateRoom?'W18':'W17','W25'])];
 r.note='V14: giữ cốt tim và đường kính nguồn, định vị lại nhánh theo tường khu vệ sinh. Phần từ trục vào tường được phân loại riêng; không thả ống qua không gian phòng xuống thiết bị. XY và bề dày tường cần đối chiếu bản phối hợp.';
}
function wp14Outlet(r,key,layer,inset=0){
 const w=r.mount14.wall,p=r.ports[key].point,back=wp14WallPoint(w,p,inset),front=wp13V(wp14WallPoint(w,p)).addScaledVector(wp13V(w.normal),w.th/2+.03).toArray(),id='W14-OUTLET-'+r.id+'-'+key;
 const t=mepRecord({id,name:'Đầu chờ âm tường · '+r.name+' / '+key,water:true,layer:'waterFixtures',shape:'wallOutlet14',level:r.level,pos:front,refs:[...r.refs,'W25'],ports:{back:{point:back,axis:w.normal,diameter:.02,kind:layer},front:{point:front,axis:w.normal,diameter:.02,kind:layer}},mount14:r.mount14,clashEligible:false,schematic:true,installation14:'terminal',status:'Van góc tại mặt tường',note:'Tim đầu chờ nằm trong tường. Mặt bích / van nằm ở mặt hoàn thiện; nối ra thiết bị bằng đoạn ngắn.'});
 const face=wp13V(wp14WallPoint(w,p)).addScaledVector(wp13V(w.normal),w.th/2+.006).toArray();wp13Rod(t.group,back,front,.021,0xd1dcdf,true);wp13Ring(t.group,face,w.normal,.035,.007,true);wp13Ellipsoid(t.group,front,[.024,.024,.024],0xc6d4d8,true);
 const hand=wp13V(front).add(new THREE.Vector3(0,.055,0)).toArray();wp13Rod(t.group,front,hand,.009,0xc4d4d8,true);wp13Rod(t.group,[hand[0]-.025,hand[1],hand[2]],[hand[0]+.025,hand[1],hand[2]],.01,layer==='waterHW'?0xeb9d83:0x8acbc9);
 wp13Tag(t);t.detailVersion='V14';PLUMBING14.terminals.push(id);return t;
}
function wp14Link(id,name,layer,lv,d,points,from,to,refs,installation='concealed',extra={}){
 const r=wp13Link(id,layer,lv,d,points,refs,from,to,{name,installation14:installation,requiresWall14:installation==='concealed',status:installation==='concealed'?'V14 · ống âm trong tường':'V14 · đoạn nối ngắn ngoài tường',...extra});r.detailVersion='V14';return r;
}
function wp14WallAnchor(main,w,p,inset=0){
 // Pick a point on the SAME wall as the outlet, not the nearest point in empty space.
 const target=wp14WallPoint(w,p,inset),candidates=[];
 for(let i=1;i<main.points.length;i++){
  const a=main.points[i-1],b=main.points[i];
  if(Math.abs(a[1]-b[1])>1e-6)continue;
  for(const q of [a,b])if(wp13Dist(wp14WallPoint(w,q,inset),q)<1e-6)candidates.push(q);
  if(wp13Dist(wp14WallPoint(w,a,inset),a)<1e-6&&wp13Dist(wp14WallPoint(w,b,inset),b)<1e-6){const v=wp13V(b).sub(wp13V(a));if(v.lengthSq()>1e-10){const t=THREE.MathUtils.clamp(wp13V(target).sub(wp13V(a)).dot(v)/v.lengthSq(),0,1);candidates.push(wp13V(a).addScaledVector(v,t).toArray());}}
 }
 candidates.sort((a,b)=>Math.hypot(a[0]-target[0],a[2]-target[2])-Math.hypot(b[0]-target[0],b[2]-target[2]));
 if(!candidates.length)throw Error('No same-wall source '+main.id+' / '+w.key);return candidates[0].slice();
}
function wp14Flex(r,key,out,layer,reverse=false){
 const p=r.ports[key].point,q=out.ports.front.point,points=reverse?wp13Orth(p,q):wp13Orth(q,p),len=points.slice(1).reduce((a,p,i)=>a+wp13Dist(p,points[i]),0);
 if(len>.45)throw Error('Exposed supply too long '+r.id+'/'+key+' '+len);
 const rr=wp14Link('W14-FLEX-'+r.id+'-'+key,'Đoạn nối ngắn · '+r.name+' / '+key,layer,r.level,.014,points,reverse?wp13At(r.id,key):wp13At(out.id,'front'),reverse?wp13At(out.id,'front'):wp13At(r.id,key),[...r.refs,'W25'],'exposed',{clashEligible:false,material:'Dây cấp / ống nối inox biểu diễn',length14:len});
 rr.connectionEquipment14=r.id;return rr;
}
function wp14Cold(r,main,id){
 const out=wp14Outlet(r,'cold','waterCW'),p=out.ports.back.point,w=r.mount14.wall,q=wp14WallAnchor(main,w,p),top=[p[0],q[1],p[2]];
 wp14Link(id,'CW âm tường · '+r.name,'waterCW',r.level,.02,[q,top,p],wp13At(main.id),wp13At(out.id,'back'),[...r.refs,'W25'],'concealed',{upstream:main.id,connectionEquipment14:r.id});wp14Flex(r,'cold',out,'waterCW');
}
function wp14BoundaryPath(room,a,b,inset=.035){
 // Shortest path on the perimeter of the host walls; all turns stay inside masonry.
 const {x0,z0,x1,z1}=room,corners=[[x0+inset,z0+inset],[x1-inset,z0+inset],[x1-inset,z1-inset],[x0+inset,z1-inset]],pts=[a,b,...corners.map(([x,z])=>[x,a[1],z])],edges=pts.map(()=>[]);
 for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
  const x=pts[i],y=pts[j],sameX=Math.abs(x[0]-y[0])<1e-6,sameZ=Math.abs(x[2]-y[2])<1e-6;
  if((sameX&&(Math.abs(x[0]-x0-inset)<1e-6||Math.abs(x[0]-x1+inset)<1e-6))||(sameZ&&(Math.abs(x[2]-z0-inset)<1e-6||Math.abs(x[2]-z1+inset)<1e-6))){const d=wp13Dist(x,y);edges[i].push([j,d]);edges[j].push([i,d]);}
 }
 const dist=pts.map(()=>Infinity),prior=pts.map(()=>-1),used=new Set();dist[0]=0;
 for(let k=0;k<pts.length;k++){let u=-1;for(let i=0;i<pts.length;i++)if(!used.has(i)&&(u<0||dist[i]<dist[u]))u=i;if(u<0||!Number.isFinite(dist[u]))break;used.add(u);for(const[v,d]of edges[u])if(dist[u]+d<dist[v]){dist[v]=dist[u]+d;prior[v]=u;}}
 if(!Number.isFinite(dist[1]))throw Error('Disconnected host perimeter '+room.key);
 const path=[];for(let i=1;i>=0;i=prior[i]){path.unshift(pts[i]);if(i===0)break;}return path;
}
function wp14Hot(heater,la,shower,room,mainId){
 const hOut=wp14Outlet(heater,'hot','waterHW',.035);wp14Flex(heater,'hot',hOut,'waterHW',true);
 const y=heater.pos[1],source=hOut.ports.back.point,top=[source[0],y,source[2]],targets=[[la,mainId],[shower,'W13-PRIVATE-SH-HW-'+heater.id.slice('W-HEATER-'.length)]];
 targets.forEach(([r,id],i)=>{
  const out=wp14Outlet(r,'hot','waterHW',.035),p=out.ports.back.point,to=[p[0],y,p[2]],path=wp14BoundaryPath(room,top,to);
  const pts=i===0?[source,top,...path.slice(1),p]:[top,...path.slice(1),p];
  wp14Link(id,'HW âm tường · '+r.name,'waterHW',r.level,.02,pts,i===0?wp13At(hOut.id,'back'):wp13At(mainId),wp13At(out.id,'back'),[...r.refs,'W25'],'concealed',{upstream:i===0?heater.id:mainId,material:'PPR PN20',connectionEquipment14:r.id});wp14Flex(r,'hot',out,'waterHW');
 });
}
function wp14Waste(r,main,id,d=.06,slope=.01){
 const p=r.ports.waste.point,candidates=[];
 // Land the branch on an actual straight run, clear of the rounded main elbows.
 for(const part of main.renderParts13||[]){if(part.kind!=='line')continue;const a=wp13V(part.a),v=wp13V(part.b).sub(a),len=Math.hypot(v.x,v.z);if(len<d*3||Math.abs(v.y)>len*.1)continue;
  const trim=Math.min(.2,len*.2),t=THREE.MathUtils.clamp(((p[0]-a.x)*v.x+(p[2]-a.z)*v.z)/(len*len),trim/len,1-trim/len),q=a.clone().addScaledVector(v,t).toArray();candidates.push({q,a:part.a,b:part.b,distance:Math.hypot(q[0]-p[0],q[2]-p[2])});
 }
 candidates.sort((a,b)=>a.distance-b.distance);if(!candidates.length)throw Error('No straight drain landing '+id);
 const target=candidates[0],q=target.q,dx=target.b[0]-target.a[0],dz=target.b[2]-target.a[2],len=Math.hypot(dx,dz),perp=dx?Math.abs(p[2]-q[2]):Math.abs(p[0]-q[0]),lead=Math.min(.18,perp),side=dx?Math.sign(p[2]-q[2]):Math.sign(p[0]-q[0]),before=[q[0]-dx/len*lead+(dz?side*lead:0),q[2]-dz/len*lead+(dx?side*lead:0)],xy=[[p[0],p[2]]];
 if(Math.abs(before[0]-p[0])>1e-7)xy.push([before[0],p[2]]);if(Math.abs(before[1]-p[2])>1e-7)xy.push(before);xy.push([q[0],q[2]]);
 const inv=xy.map(v=>[v[0],0,v[1]]);inv.at(-1)[1]=q[1]-d/2;for(let i=inv.length-2;i>=0;i--)inv[i][1]=inv[i+1][1]+Math.hypot(inv[i][0]-inv[i+1][0],inv[i][2]-inv[i+1][2])*slope;
 if(p[1]-d/2<inv[0][1])throw Error('Drain tail rises '+id);inv.unshift([p[0],p[1]-d/2,p[2]]);
 const rr=wpRoute12({id,name:'Thoát từ đầu nối · '+r.name,layer:main.layer,level:r.level,diameter:d,invertPoints:inv,drainage:true,connection13:true,from:wp13At(r.id,'waste'),to:wp13At(main.id),downstream:main.id,refs:[...r.refs,'W44'],clashEligible:main.clashEligible!==false,status:'V14 · đầu xả nối vào đoạn thẳng nhánh dưới sàn',note:'Định vị lại đuôi thoát theo thiết bị. Giữ nguyên cốt / độ dốc nhánh chính nguồn; đuôi ngang i='+slope*100+'%. Điểm vào nằm trên phần thẳng thực dựng, tránh vùng co bo. Chạc Y45 theo W44 cần chốt kích thước sản phẩm.'});
 rr.detailVersion='V14';PLUMBING13.connections.push({route:id,end:0,target:wp13At(r.id,'waste')},{route:id,end:-1,target:wp13At(main.id)});return rr;
}
function wp14Classify(r){
 if(!r.installation14)return;
 const parts=r.renderParts13||[],meshes=r.group.children.filter(m=>m.isMesh);r.hosting14=[];r.hasConcealed14=false;
 parts.forEach((part,i)=>{
  const steps=Math.max(16,Math.ceil((part.kind==='arc'?part.radius*part.angle:wp13Dist(part.a,part.b))/.025));let samples;if(part.kind==='arc'){const curve=new WP13Arc(wp13V(part.center),wp13V(part.radial),wp13V(part.normal),part.angle);samples=Array.from({length:steps+1},(_,j)=>curve.getPoint(j/steps).toArray());}else samples=Array.from({length:steps+1},(_,j)=>wp13V(part.a).lerp(wp13V(part.b),j/steps).toArray());
  const hs=samples.map(p=>wp14TubeHosts(r.level,p,r.diameterOuter/2)),inside=hs.every(h=>h.length>0),hostIds=[...new Set(hs.flatMap(h=>h.map(x=>x.id)))];
  let install=r.installation14;
  if(install==='mixed')install=inside?'concealed':'transition';
  const valid=install!=='concealed'||inside,entry={route:r.id,part:i,installation:install,insideHost:inside,valid,hostIds};
  r.hosting14.push(entry);PLUMBING14.hosting.push(entry);if(install==='concealed')r.hasConcealed14=true;
  const m=meshes[i];if(m){m.userData.installation14=install;m.userData.hostWallIds=install==='concealed'&&valid?hostIds:[];if(install==='exposed'){m.material.dispose();m.material=wp13Steel();}}
 });
}
function wp14RenderRoutes(){
 for(const h of PLUMBING14.hosts){h.mesh.updateWorldMatrix(true,false);h.inverse14=h.mesh.matrixWorld.clone().invert();h.scale14=h.mesh.getWorldScale(new THREE.Vector3());}
 PLUMBING13.elbows=[];PLUMBING14.hosting=[];
 const routes=MEP.records.filter(r=>r.water&&r.shape==='route'&&!r.referenceOnly13);
 for(const r of routes){r.junctionVertices13=[];for(let i=1;i<r.points.length-1;i++)if(routes.some(o=>o!==r&&(wp13Dist(o.points[0],r.points[i])<1e-6||wp13Dist(o.points[o.points.length-1],r.points[i])<1e-6)))r.junctionVertices13.push(i);}
 for(const r of routes){wp13Clear(r.group);wp13Render(r);wp14Classify(r);}
}
function buildPlumbing14(){
 PLUMBING14.pending.push({id:'W14-WALLS',refs:['W10','W14','W15','W17','W18','W19','W25'],reason:'Vùng tường, hướng quay và vị trí thiết bị số hóa; tường mới dày biểu diễn 150 mm. Cần chốt vị trí XY / chiều dày theo kiến trúc phối hợp, không dùng kết quả nằm trong tường để cho phép khoét cột hay vách.'});
 const mains=new Map(),coldLinks=new Map(),drains=[];
 for(const r of MEP.records){if(r.to?.port==='cold')coldLinks.set(r.to.id,{id:r.id,main:r.from.id});if(r.from?.port==='waste')drains.push({id:r.id,equipment:r.from.id,main:r.to.id,diameter:r.diameterOuter,slope:r.layer==='drainSP'?.02:.01});}
 // North wall of the female WC was incorrectly modelled with a door behind the toilets.
 for(let i=objects.length-1;i>=0;i--){const m=objects[i],d=m.userData;if(d.level>=1&&d.level<=12&&['Khu WC nữ','Cửa · Khu WC nữ'].includes(d.name)){m.parent?.remove(m);objects.splice(i,1);}}
 const roomMap=new Map();
 for(let lv=1;lv<=12;lv++){
  const y=LEVELS[lv].z;
  const a=wp14Room('WC-NAM-T'+lv,lv,.1,17.5,2.95,21.95,{kind:'male',skip:['E'],reuse:{N:m=>m.userData.name==='Khu WC nam'}});
  wp14Wall(a.key+'-E',lv,[2.95,18.2],[2.95,21.95],2.2);wp14Wall(a.key+'-HKT-S',lv,[2.45,18.2],[3.7,18.2]);wp14Wall(a.key+'-HKT-W',lv,[2.45,17.5],[2.45,18.2]);
  const b=wp14Room('WC-NU-T'+lv,lv,8.1,17.6,10.8,21.95,{kind:'female',reuse:{W:m=>m.userData.name==='Sảnh thang'&&Math.abs(m.position.x-8.1)<.1}});
  wp14Wall(b.key+'-HKT-N',lv,[8.1,20.9],[9.32,20.9]);wp14Wall(b.key+'-HKT-E',lv,[9.32,20.9],[9.32,21.95]);
  for(const [side,room]of [['A',a],['B',b]]){
   roomMap.set(lv+'-'+side,room);const main=MEP.byId.get('W-BR-'+lv+'-'+side);mains.set(room.key,main);wp14Header(main,room,main.points[0].slice());
   for(const r of MEP.records.filter(r=>r.id.startsWith('W-WC-'+lv+'-'+side+'-')))wp14Place(r,[r.pos[0],y,(side==='A'?17.5:17.6)+.075+.295+.01],0,room,'N');
   for(const r of MEP.records.filter(r=>r.id.startsWith('W-LA-'+lv+'-'+side+'-'))){if(side==='A')wp14Place(r,[.1+.075+.21+.01,y,r.pos[2]],Math.PI/2,room,'W');else wp14Place(r,[r.pos[0],y,21.95-.075-.21-.01],Math.PI,room,'S');}
   if(side==='A')for(const r of MEP.records.filter(r=>r.id.startsWith('W-UR-'+lv+'-')))wp14Place(r,[2.95-.075-.16-.01,y,r.pos[2]],-Math.PI/2,room,'E');
   const tap=MEP.byId.get('W13-TAP-'+lv+'-'+side);if(tap)wp14Place(tap,side==='A'?[2.95-.075-.08-.015,y+.5,21.65]:[10.8-.075-.08-.015,y+.5,20.4],Math.PI,room,'E');
   const valve=MEP.byId.get('W-VALVE-'+lv+'-'+side);if(valve){valve.pos=main.points[0].slice();wp13Device(valve);}
  }
  const sh=MEP.byId.get('W13-SHOWER-'+lv);if(sh)wp14Place(sh,[10.8-.075-.04,y,19.1],-Math.PI/2,b,'E');
 }
 // Private WC boundaries digitized as separate bays; the concrete column at X13.4 is avoided.
 const bays=[
  {key:'10-1',bounds:[1.05,-1.5,2.65,1.4],wc:['W',.35],la:['W',.98],sh:['N',1.95],heat:['S',2.08]},
  {key:'10-2A',bounds:[11.15,-1.5,12.35,1.45],wc:['W',-.65],la:['W',.98],sh:['N',12.2],heat:['E',-.85]},
  {key:'10-2B',bounds:[13.85,-1.5,17.65,1.65],wc:['W',.55],la:['S',17.18],sh:['S',16.6],heat:['S',17.18]},
  {key:'11-1',bounds:[1.05,-1.5,2.65,1.4],wc:['W',.35],la:['W',.98],sh:['N',1.95],heat:['S',2.08]},
  {key:'11-2A',bounds:[11.15,-1.5,12.35,1.45],wc:['E',.55],la:['S',11.8],sh:['N',12.2],heat:['E',-.85]},
  {key:'11-2B',bounds:[13.85,-1.5,15.2,3.1],wc:['N',14.5],la:['S',14.5],sh:['W',1.9],heat:['W',2.6]},
  {key:'11-3',bounds:[21.3,-1.5,22.85,1.1],wc:['W',-.2],la:['N',22.35],sh:['W',.55],heat:['S',22.2]}
 ];
 const sideYaw={N:0,S:Math.PI,W:Math.PI/2,E:-Math.PI/2};
 function mountPos(room,side,along,offset,y){const w=room.walls[side],p=side==='N'||side==='S'?[along,y,w.a[1]]:[w.a[0],y,along];return wp13V(p).addScaledVector(wp13V(w.normal),room.th/2+offset+.01).toArray();}
 for(const bay of bays){
  const lv=Number(bay.key.split('-')[0]),y=LEVELS[lv].z,room=wp14Room('WC-RIENG-'+bay.key,lv,...bay.bounds,{private:true,doorSide:bay.key==='11-2A'?'W':'E',doorAt:1.9});roomMap.set(bay.key,room);
  const main=MEP.byId.get('W-PRIVATE-CW-'+bay.key);mains.set(room.key,main);wp14Header(main,room,main.points[0].slice(),true);
  const targets=[['W-PRIVATE-WC-',bay.wc,.295,y],['W-PRIVATE-LA-',bay.la,.21,y],['W13-PRIVATE-SHOWER-',bay.sh,.04,y],['W-HEATER-',bay.heat,.14,MEP.byId.get('W-HEATER-'+bay.key).pos[1]]];
  for(const[prefix,[side,along],offset,yy]of targets){const r=MEP.byId.get(prefix+bay.key);wp14Place(r,mountPos(room,side,along,offset,yy),sideYaw[side],room,side);}
  PLUMBING14.pending.push({id:room.key,refs:[lv===10?'W18':'W19',lv===10?'W14':'W15','W25'],reason:'Tường WC riêng và vị trí thiết bị được bổ sung từ vùng mặt bằng; chiều dày 150 mm / tọa độ XY số hóa cần chốt với bản kiến trúc chi tiết. Không khoét cột X13.4.'});
 }
 // All five already-modelled service sinks receive a rear wall, never a free vertical supply.
 for(const r of MEP.records.filter(r=>r.shape==='sink13')){
  const lv=r.level,y=LEVELS[lv].z,room=wp14Room('PV-T'+lv,lv,13.4,11.9,15.35,14.75,{doorSide:'E',doorAt:.25}),main=MEP.byId.get('W-SERVICE-'+lv);mains.set(room.key,main);wp14Header(main,room,main.points[0].slice());wp14Place(r,[15.35-.075-.25-.01,y,14.2],-Math.PI/2,room,'E');
 }
 const moved=new Set(PLUMBING14.devices),remove=MEP.records.filter(r=>r.shape==='route'&&((r.to?.port==='cold'&&moved.has(r.to.id))||(r.to?.port==='hot'&&moved.has(r.to.id))||(r.from?.port==='hot'&&moved.has(r.from.id)))).map(r=>r.id);
 wp14RemoveRoutes(remove);for(const r of MEP.records.filter(r=>r.id.startsWith('W13-ANGLE-')))wpRemove12(r.id);
 for(const id of moved){const r=MEP.byId.get(id),main=mains.get(r.mount14.room),old=coldLinks.get(id);if(r.ports.cold)wp14Cold(r,main,old?.id||'W14-CW-'+id);}
 for(const bay of bays){const h=MEP.byId.get('W-HEATER-'+bay.key),la=MEP.byId.get('W-PRIVATE-LA-'+bay.key),sh=MEP.byId.get('W13-PRIVATE-SHOWER-'+bay.key);wp14Hot(h,la,sh,roomMap.get(bay.key),'W-HW-'+bay.key);}
 // Re-anchor fixture waste tails after moving/rotating the bodies; source main inverts are untouched.
 for(const d of drains.filter(d=>moved.has(d.equipment))){wp14RemoveRoutes([d.id]);wp14Waste(MEP.byId.get(d.equipment),MEP.byId.get(d.main),d.id,d.diameter,d.slope);}
 wp14RenderRoutes();
 PLUMBING13.ports=MEP.records.flatMap(r=>Object.entries(r.ports||{}).map(([key,p])=>({equipment:r.id,key,point:p.point,kind:p.kind})));
 PLUMBING13.audit=wp13Audit();PLUMBING14.connections=PLUMBING13.audit;WATER_DATA.version=PLUMBING12.version='V14';
 PLUMBING14.invalid=PLUMBING14.hosting.filter(p=>!p.valid);
 if(PLUMBING14.invalid.length)throw Error('Unhosted concealed pipe: '+PLUMBING14.invalid[0].route+' / '+PLUMBING14.invalid[0].part);
}
