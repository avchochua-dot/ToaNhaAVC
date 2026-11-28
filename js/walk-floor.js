/* V20: read the live architecture after V04/V05 room corrections; never alter source geometry. */
(function(){'use strict';
const N=window.AVCWalkNavigation;
function extract(level,{equipment=true}={}){
 const f=LEVELS[level],e=f.z,surfaces=[],obstacles=[],rooms=[],doors=[],occluders=[];
 model.updateMatrixWorld(true);
 function rect(b){return {minX:b.min.x,maxX:b.max.x,minZ:b.min.z,maxZ:b.max.z};}
 function active(m){let p=m;while(p&&p!==model)p=p.parent;return p===model;}
 for(const m of objects){if(!m.isMesh||!active(m))continue;const d=m.userData;
  if(d.level!==level&&!(level===0&&d.level===-3))continue;
  const b=new THREE.Box3().setFromObject(m);if(d.level>=0)b.translate(new THREE.Vector3(0,-(floorGroups[d.level]?.position.y||0),0));const r=rect(b);if(b.isEmpty())continue;
  if(d.cat==='slab'&&Math.abs(b.max.y-e)<.12){surfaces.push(r);if(d.room)rooms.push({...r,name:d.room,roomType:d.roomType,sanitaryZone:d.sanitaryZone,mesh:m});}
  const body=b.min.y<e+1.76&&b.max.y>e+.12;
  if(d.cat==='door'&&body){doors.push(m);continue;}
  if(body&&['wall','rcwall','column','glass','furniture','beam','ceiling','stair','site','sanitaryContext','equipmentContext'].includes(d.cat)){
   // Painted parking stripes and ground finishes are below the pedestrian body.
   obstacles.push({...r,name:d.name});if(['wall','rcwall','column','glass','beam'].includes(d.cat))occluders.push(m);
  }
 }
 // Parked cars are not part of objects; use their actual envelopes at basement level.
 if(level===0&&typeof V5!=='undefined')for(const g of V5.parked){if(g.userData.level!==0)continue;const b=new THREE.Box3().setFromObject(g);if(b.max.y>e+.12&&b.min.y<e+1.76)obstacles.push({...rect(b),name:'Xe đỗ'});}
 if(equipment&&typeof MEP!=='undefined')for(const r of MEP.records){
  if(r.level!==level||r.logicalOnly||r.physical===false||!r.group||!r.pos||['route','fitting13','hvacBoundary','hvacJunction','fireJunction'].includes(r.shape))continue;
  // Only solid equipment; pipe/duct routes use their coordination layer, not a single enclosing box.
  if(!/cabinet|pump|tank|outdoor|rack|server|kiosk|generator|toilet|basin|urinal|panel|ahu|fan/i.test(r.shape||''))continue;
  r.group.updateWorldMatrix(true,true);const b=new THREE.Box3().setFromObject(r.group).translate(new THREE.Vector3(0,-state.explode*level,0)),s=b.getSize(new THREE.Vector3());
  if(b.isEmpty()||s.x>12||s.z>12||b.max.y<=e+.12||b.min.y>=e+1.76)continue;
  obstacles.push({...rect(b),name:r.name});occluders.push(r.group);
 }
 const nav=N.build({surfaces,obstacles,seed:{x:6.7,z:10.5},step:.2,radius:.24});
 const zones=[],stops=[],names=new Map();
 function zone(name,r,kind='room'){
  const reservations=window.AVC_SANITARY_LAYOUT?.reserved(level)||[],isSanitary=r.roomType==='wc'||!!r.sanitaryZone;
  const accept=kind==='room'&&!isSanitary?p=>!reservations.some(z=>p.x>=z.bounds[0]-.075&&p.x<=z.bounds[2]+.075&&p.z>=z.bounds[1]-.075&&p.z<=z.bounds[3]+.075):null;
  const number=(names.get(name)||0)+1;names.set(name,number);const id='L'+level+'-Z'+zones.length,label=name+(number>1?' · khu '+number:'');
  const z={id,name:label,kind,rect:r,stops:[],reachable:false};zones.push(z);
  const tile=5.5,nx=Math.max(1,Math.ceil((r.maxX-r.minX)/tile)),nz=Math.max(1,Math.ceil((r.maxZ-r.minZ)/tile));
  const inset={minX:r.minX+.25,maxX:r.maxX-.25,minZ:r.minZ+.25,maxZ:r.maxZ-.25};
  for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){
   const sub={minX:Math.max(inset.minX,r.minX+ix*(r.maxX-r.minX)/nx),maxX:Math.min(inset.maxX,r.minX+(ix+1)*(r.maxX-r.minX)/nx),minZ:Math.max(inset.minZ,r.minZ+iz*(r.maxZ-r.minZ)/nz),maxZ:Math.min(inset.maxZ,r.minZ+(iz+1)*(r.maxZ-r.minZ)/nz)};
   const goal={x:(sub.minX+sub.maxX)/2,z:(sub.minZ+sub.maxZ)/2},cell=nav.nearest(goal,{main:true,within:sub,accept});if(cell<0)continue;
   const p=nav.point(cell);if(z.stops.some(s=>N.distance(s,p)<1.4))continue;
   const stop={...p,cell,id:id+'-P'+z.stops.length,zone:id,name:label+(nx*nz>1?' · điểm '+(z.stops.length+1):''),look:{x:goal.x,z:goal.z}};z.stops.push(stop);stops.push(stop);
  }z.reachable=z.stops.length>0;return z;
 }
 // Actual surviving room slabs supply names and areas; stale roomData is deliberately ignored.
 for(const r of rooms)zone(r.name,r);
 if(level===0){zone('Lối đi hầm mở rộng',{minX:-24,maxX:0,minZ:-1.7,maxZ:14.3},'circulation');zone('Hầm khối nhà',{minX:.5,maxX:23,minZ:-1,maxZ:21.8},'circulation');}
 if(level>0&&level<13)zone('Sảnh thang',{minX:5.9,maxX:7.8,minZ:11.8,maxZ:21.7},'circulation');
 zone(level===13?'Sân mái +43,20 m':'Sảnh và hành lang',{minX:.6,maxX:23,minZ:9.4,maxZ:11.5},'circulation');
 if(level===13){zone('Sân mái phía trước',{minX:.6,maxX:23,minZ:-1,maxZ:9.3},'circulation');zone('Sân mái phía bên',{minX:14,maxX:23,minZ:11.6,maxZ:21.5},'circulation');zones.push({id:'L13-upper',name:'Mái tum +44,90 m',kind:'pending',stops:[],reachable:false,reason:'Chưa có tuyến thang tiếp cận liên tục trong mô hình.'});}
 if(nav.start<0)throw Error('Không tìm được vị trí đứng an toàn trên '+f.name+'.');
 // Visit nearby observation points in sequence; actual collision-checked A* runs for each leg.
 const ordered=[],remaining=zones.filter(z=>z.stops.length).map(z=>z.stops.slice());let current=nav.point(nav.start);
 while(remaining.length){let best=0,cost=Infinity;for(let i=0;i<remaining.length;i++){const d=Math.min(...remaining[i].map(p=>N.distance(current,p)));if(d<cost){cost=d;best=i;}}const roomStops=remaining.splice(best,1)[0];while(roomStops.length){let near=0;for(let i=1;i<roomStops.length;i++)if(N.distance(current,roomStops[i])<N.distance(current,roomStops[near]))near=i;const p=roomStops.splice(near,1)[0];ordered.push(p);current=p;}}
 ordered.push({...nav.point(nav.start),cell:nav.start,id:'L'+level+'-return',zone:null,name:'Trở về sảnh xuất phát',home:true});
 return {level,e,nav,zones,stops:ordered,doors,occluders,rooms,surfaces,obstacles,source:'Tuyến sinh từ hình học hiện có; không phải tuyến nghiệm thu hoặc thoát nạn.'};
}
window.AVCWalkFloor={extract};
})();
