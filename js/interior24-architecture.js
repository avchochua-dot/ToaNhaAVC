/* Rebuild the interior room partitions before technical systems acquire their hosts. */
(function(){'use strict';
const D=window.AVC_INTERIOR24_DATA,removed=[],newWalls=[],roomMeshes=[],doors=[],coreNames=new Set(['WC nam','WC nữ','KT điện','Phòng đệm']);
function remove(m){removed.push(m.userData.name);removeV4(m);}
for(const m of [...objects]){const d=m.userData,lv=d.level;if(lv<0||lv>13)continue;
 if(d.cat==='slab'&&d.room&&!(lv>=1&&lv<=12&&coreNames.has(d.room))&&!(lv===2&&['Phòng y tế','Phòng đoàn Đảng'].includes(d.room)))remove(m);
 else if(d.cat==='furniture')remove(m);
 else if(lv===1&&['wall','door'].includes(d.cat)&&/Lõi kỹ thuật/.test(d.name||''))remove(m);
 else if(['wall','door'].includes(d.cat)&&((d.name||'').replace(/^Cửa · /,'').startsWith('Tường · ')||lv===0&&/Khu WC|Sảnh thang|Phòng đệm|Lõi kỹ thuật/.test(d.name||'')))remove(m);
 else if(lv===13&&['wall','door'].includes(d.cat)&&d.name==='Tường tum')remove(m);
}
for(const s of [...labels])if(s.userData.cat==='roomLabel')removeV4(s);
for(let i=roomData.length-1;i>=0;i--){const r=roomData[i];if(!(r.level>=1&&r.level<=12&&coreNames.has(r.name))&&!(r.level===2&&['Phòng y tế','Phòng đoàn Đảng'].includes(r.name)))roomData.splice(i,1);}
const lines=new Map();
function segment(lv,a,b,r){const axis=Math.abs(a[0]-b[0])<.01?'x':'z',p=axis==='x'?a[0]:a[1],lo=axis==='x'?Math.min(a[1],b[1]):Math.min(a[0],b[0]),hi=axis==='x'?Math.max(a[1],b[1]):Math.max(a[0],b[0]);if(hi-lo<.05)return;if(r.openSides?.some(side=>axis===(['W','E'].includes(side)?'x':'z')&&Math.abs(p-(side==='W'?r.bounds[0]:side==='E'?r.bounds[2]:side==='N'?r.bounds[1]:r.bounds[3]))<.01))return;
 // Existing exterior and wet-wall hosts retain ownership of their shared boundaries.
 if(lv>0&&((axis==='x'&&(Math.abs(p-.1)<.02||Math.abs(p-23.5)<.02))||(axis==='z'&&(Math.abs(p+1.6)<.02||Math.abs(p-22.05)<.02))))return;
 const id=[lv,axis,p.toFixed(3)].join('|');if(!lines.has(id))lines.set(id,{lv,axis,p,spans:[],openings:[]});lines.get(id).spans.push({lo,hi,r});
}
for(const r of D.rooms){if(r.deferred)continue;const cells=r.cells||[r.bounds],g=floorGroups[r.level],e=LEVELS[r.level].z;
 cells.forEach((b,i)=>{const [x0,z0,x1,z1]=b,m=box(g,x0+.055,z0+.055,e+.009,x1-x0-.11,z1-z0-.11,.026,'slab',r.name,r.type==='bed'?0xd9d3c9:r.type==='technical'?0xc1ccd2:0xdce3e8,{room:r.name,roomType:r.type,interior24Room:r.id,roomPrimary:i===cells.reduce((best,c,j)=>((c[2]-c[0])*(c[3]-c[1])>(cells[best][2]-cells[best][0])*(cells[best][3]-cells[best][1]))?j:best,0),source:r.source+' / mặt bằng kiến trúc',status:'Phân khu số hóa theo phối cảnh; chi tiết đồ và kích thước sản phẩm là biểu diễn.'});roomMeshes.push(m);roomData.push({level:r.level,x:x0,z:z0,w:x1-x0,d:z1-z0,name:r.name,type:r.type,interior24Room:r.id});
 if(!r.waterHost){for(const [a,b2]of [[[x0,z0],[x1,z0]],[[x1,z0],[x1,z1]],[[x1,z1],[x0,z1]],[[x0,z1],[x0,z0]]])segment(r.level,a,b2,r);}});
 if(r.waterHost)continue;
 for(const [side,at,width=.98,passage=false]of r.doors){const b=r.bounds,axis=['W','E'].includes(side)?'x':'z',p=side==='W'?b[0]:side==='E'?b[2]:side==='N'?b[1]:b[3],key=[r.level,axis,p.toFixed(3)].join('|');if(lines.has(key))lines.get(key).openings.push({at,width,passage,r});}
}
function reserved(lv,axis,p,lo,hi){if(lv<10||lv>11)return false;return AVC_SANITARY_LAYOUT.privateBays.filter(r=>Number(r.key.split('-')[0])===lv).some(r=>{const b=r.bounds;return axis==='x'?(Math.min(Math.abs(p-b[0]),Math.abs(p-b[2]))<.025&&lo>=b[1]-.02&&hi<=b[3]+.02):(Math.min(Math.abs(p-b[1]),Math.abs(p-b[3]))<.025&&lo>=b[0]-.02&&hi<=b[2]+.02);});}
function piece(line,lo,hi,base,height,cat,name,extra={}){if(hi-lo<.015||height<.015)return null;const a=line.axis==='x'?[line.p,lo]:[lo,line.p],b=line.axis==='x'?[line.p,hi]:[hi,line.p],start=objects.length;wall(floorGroups[line.lv],...a,...b,base,height,null,.12,name);const m=objects[start];if(cat==='door'){m.userData.cat='door';m.material=material(0x826047,'door');m.scale.z=.045;doors.push(m);}Object.assign(m.userData,{interior24:true,source:[...new Set(line.spans.map(s=>s.r.source))].join(' · '),status:'Vách / cửa theo phân khu phối cảnh; chưa thay thế lịch cửa chế tạo.',...extra});newWalls.push(m);return m;}
for(const line of lines.values()){
 const points=[...new Set(line.spans.flatMap(s=>[s.lo,s.hi]).concat(line.openings.flatMap(o=>[o.at-o.width/2,o.at+o.width/2])))].sort((a,b)=>a-b),e=LEVELS[line.lv].z;
 // Shared edges between two cells of the SAME L-shaped room are internal floor seams.
 for(let i=1;i<points.length;i++){const lo=points[i-1],hi=points[i],mid=(lo+hi)/2,spans=line.spans.filter(s=>mid>s.lo-.001&&mid<s.hi+.001);if(!spans.length||reserved(line.lv,line.axis,line.p,lo,hi))continue;
 const ids=new Set(spans.map(s=>s.r.id));if(spans.length>1&&ids.size===1)continue;const h=Math.min(...spans.map(s=>s.r.height||LEVELS[line.lv].h-.25)),op=line.openings.find(o=>mid>o.at-o.width/2-.001&&mid<o.at+o.width/2+.001),name='Vách nội thất · '+[...new Set(spans.map(s=>s.r.name))].join(' / ');
 if(op){const dh=Math.min(2.18,h-.12);piece(line,lo,hi,e+dh+.05,h-dh-.05,'wall',name);}
 else piece(line,lo,hi,e,h,'wall',name);
 }
 const unique=[];for(const o of line.openings)if(!unique.some(v=>Math.abs(v.at-o.at)<.25))unique.push(o);
 for(const o of unique){if(o.passage)continue;const lo=o.at-o.width/2,hi=o.at+o.width/2,cover=line.spans.filter(s=>o.at>=s.lo&&o.at<=s.hi);if(!cover.length||reserved(line.lv,line.axis,line.p,lo,hi))continue;const h=Math.min(...cover.map(s=>s.r.height||LEVELS[line.lv].h-.25));piece(line,lo,hi,e,Math.min(2.18,h-.12),'door','Cửa · '+o.r.name,{interior24Room:o.r.id,interiorRooms:cover.map(s=>s.r.id)});}
}
// KT1011: access from the lift lobby to the right-hand circulation / operation area.
// Rebuild only the inherited NON-structural partition, before MEP hosts are registered.
wall(floorGroups[1],13.35,11.8,13.35,16.65,LEVELS[1].z,LEVELS[1].h-.2,1.7,.2,'T1 · Cửa sảnh vào vận hành');
wall(floorGroups[1],13.35,16.65,13.35,22,LEVELS[1].z,LEVELS[1].h-.2,.5,.2,'T1 · Cửa sảnh vào hành lang thoát hiểm');
// KT1010: the technical-room row opens SOUTH to a circulation strip beyond axis C.
// Upstairs' rectangular floor outline previously cut this basement strip short.
box(floorGroups[0],.1,21.5,LEVELS[0].z-.2,13.3,2.0,.2,'slab','Lối tiếp cận kỹ thuật hầm · KT1010',0xbec9ce,{interior24:true,source:'KT1010 / 7001',status:'Dải tiếp cận sau dãy kho / kỹ thuật, số hóa từ mặt bằng.'});
// Support floors for the north basement plant spaces remain below the ramp/terrace.
for(const r of D.rooms.filter(r=>r.plantEnvelope)){const b=r.bounds;box(floorGroups[0],b[0],b[1],-3.5,b[2]-b[0],b[3]-b[1],.2,'slab','Sàn phòng bơm · V24',0xbec9ce,{interior24:true,source:'KT1010 / 7001',status:'Phạm vi phòng bơm; cao độ trần cần phối hợp lại với ramp.'});}
window.AVC_INTERIOR24={data:D,removed,walls:newWalls,doors,roomMeshes,assets:[],pending:[]};
})();
