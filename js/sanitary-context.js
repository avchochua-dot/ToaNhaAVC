/* V22: reuse existing sanitary device geometry in architecture; MEP records stay canonical. */
(function(){'use strict';
const layout=window.AVC_SANITARY_LAYOUT,groups=[],proxies=[],finishes=[],conflicts=[];
const rooms=typeof PLUMBING14!=='undefined'?PLUMBING14.rooms.filter(r=>r.private||['male','female'].includes(r.kind)||r.key.startsWith('PV-')):[];
const allowed=new Set(['sink13','toiletSymbol','basinSymbol','urinal12','shower13','heater20L','shower12','heater12','waterHeater','heaterSymbol']);
const records=typeof MEP!=='undefined'?MEP.records.filter(r=>r.level>=1&&r.level<=12&&r.mount14&&rooms.some(z=>z.key===r.mount14.room)&&(allowed.has(r.shape)||/^W13-(PRIVATE-)?SHOWER-|^W-HEATER-/.test(r.id))):[];
for(let level=1;level<=12;level++){const g=new THREE.Group();g.name='Thiết bị vệ sinh · kiến trúc · '+LEVELS[level].name;g.userData={level,sanitaryContext:true};floorGroups[level].add(g);groups[level]=g;}
for(const r of records){
 const copy=r.group.clone(true);copy.position.y=0;copy.visible=true;copy.name='Thiết bị vệ sinh · '+r.id;groups[r.level].add(copy);
 copy.traverse(m=>{if(!m.isMesh)return;m.visible=true;m.userData={...m.userData,cat:'sanitaryContext',level:r.level,name:r.name,sanitaryProxy:true,recordId:r.id,source:(r.refs||[]).join(' · '),status:r.spec||r.note||'Thiết bị vệ sinh theo mô hình cấp thoát nước hiện có'};objects.push(m);});
 proxies.push({id:r.id,level:r.level,group:copy,record:r});
}
for(const r of rooms.filter(r=>r.private)){
 const name='WC riêng · '+r.key,th=r.th||.15;
 const finish=box(floorGroups[r.level],r.x0+th/2,r.z0+th/2,LEVELS[r.level].z+.036,r.x1-r.x0-th,r.z1-r.z0-th,.012,'slab',name,0xa7c6c4,{room:name,roomType:'wc',sanitaryZone:r.key,source:'Phạm vi WC V14 · giữ nguyên tọa độ; hoàn thiện nền biểu diễn'});finishes.push(finish);
 roomData.push({level:r.level,x:r.x0,z:r.z0,w:r.x1-r.x0,d:r.z1-r.z0,name,type:'wc',sanitaryZone:r.key});
}
model.updateMatrixWorld(true);
// Audit every inherited furniture solid against the sanitary room interiors.
for(const m of objects){if(m.userData.cat!=='furniture'||m.userData.level<1||m.userData.level>12)continue;const b=new THREE.Box3().setFromObject(m),a=[b.min.x,b.min.z,b.max.x,b.max.z];if(b.max.y<=LEVELS[m.userData.level].z+.08)continue;for(const r of rooms.filter(r=>r.level===m.userData.level)){const th=r.th||.15,interior=[r.x0+th/2,r.z0+th/2,r.x1-th/2,r.z1-th/2];if(layout.overlap(a,interior))conflicts.push({level:r.level,room:r.key,name:m.userData.name,bounds:a});}}
function apply(){const show=state.mode==='architecture'&&!V2.detail&&!MEP.active&&state.categories.furniture!==false&&state.floor>=0;for(let level=1;level<=12;level++)groups[level].visible=show&&(level===state.floor||state.below&&level<=state.floor);for(const p of proxies)p.group.position.y=0;}
const previousSync=sync;sync=function(){previousSync();apply();};
window.AVC_SANITARY_CONTEXT={rooms,proxies,finishes,conflicts,apply};window.AVC=window.AVC||{};window.AVC.sanitaryContext=window.AVC_SANITARY_CONTEXT;
sync();
})();
