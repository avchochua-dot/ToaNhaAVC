/* V26.11 · Kết cấu + cốt thép phần ngoài nhà: mái hầm khu đỗ xe, khu trạm biến áp, 2 ram dốc.
   Căn cứ:
   - KC S-1013 (KC·026) Mặt bằng bố trí dầm sàn tầng 1: sàn sân đỗ xe D=200 cote ±0,000; dầm biên D0-X16 600×400,
     dầm D0-X17/X18 600×400, D0-X19 400×400, dầm bản rộng D0-Y18 / D0-Y18A / D0-Y10 1700×400, D0-Y22 400×600;
     mái che ramp D=250 +1,400, dầm biên D1-X14 400×350, bệ TBA, dải D=200 +2,500; trục 4→5 là "Ramp dốc D=200" lộ thiên.
   - KC thép 027 (S-5022) Chi tiết thép ram dốc 1, KC thép 028 (S-5023) Chi tiết thép ram dốc 2:
     bản ram D=200, thép Ø16 a150/a200 hai lớp, thép CT Ø10 a800; dầm DR-1, DR-3 400×600 hai mép ram.
   - KC thép 052–055 Thép sàn tầng 1.
   Vị trí dầm sân đỗ theo ảnh scan (sai số ~0,2 m); bố trí thép là khái quát theo đường kính/bước của bản vẽ. */
(function(){'use strict';
if(typeof box!=='function'||typeof access==='undefined'||typeof objects==='undefined')return;
const NOTE='V26.11 · dựng theo S-1013 và KC thép 027/028/052–055; định vị theo ảnh scan, thép bố trí khái quát theo Ø/bước của bản vẽ.';
const made=[];
function add(cat,fam,x,z,e,w,d,h,name,color,src,ref){const m=box(access,x,z,e,w,d,h,cat,name,color,{source:src,status:NOTE,v3Family:fam,podium26:true,rebarRef:ref,v4:true});m.material=m.material.clone();
 if(typeof V4!=='undefined'&&V4.accessObjects)V4.accessObjects.push(m);made.push(m);return m;}
// Bản / dầm dốc: dựng bằng box rồi xoay quanh trục z theo độ dốc (x0,y0)→(x1,y1); y là mặt trên
function sloped(cat,fam,x0,y0,x1,y1,z0,z1,t,name,src,ref){const L=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);
 const m=add(cat,fam,0,0,0,L,z1-z0,t,name,cat==='beam'?0xb7bcb4:0xc3c7bf,src,ref);
 const nx=-Math.sin(a),ny=Math.cos(a);// pháp tuyến mặt trên
 m.position.set((x0+x1)/2-nx*t/2,(y0+y1)/2-ny*t/2,(z0+z1)/2);m.rotation.z=a;m.updateMatrixWorld(true);
 m.userData.localGrid=true;m.userData.dimensions=[L,z1-z0,t];m.userData.slope=((y1-y0)/(x1-x0)*100).toFixed(1)+'%';return m;}

/* 1. Mái tầng hầm khu sân đỗ xe (khối hầm mở rộng x −24,2…0 · z 0…14,3) */
const SY='KC S-1013 · sàn D=200 cote ±0,000 khu sân đỗ xe';
add('slab','slab',-24.2,0,-.22,24.2,14.3,.2,'Sàn mái hầm khu sân đỗ xe · D=200 · ±0,000',0xc9ccc5,SY,52);
for(const [z,w,h,n] of [[0,.6,.4,'D0-X16 600×400'],[5.0,.6,.4,'D0-X17 600×400'],[10.25,.6,.4,'D0-X18 600×400'],[13.9,.4,.4,'D0-X19 400×400']])
 add('beam','beam',-24.2,z,-.42,24.2,w,h-.2,'Dầm '+n+' · mái hầm sân đỗ xe',0xbfc4bd,'KC S-1013 · '+n,56);
for(const [x,w,h,n] of [[-24.2,.4,.6,'D0-Y22 400×600'],[-18.85,1.7,.4,'D0-Y18 1700×400'],[-12.4,1.7,.4,'D0-Y18A 1700×400'],[-4.55,1.7,.4,'D0-Y10 1700×400']])
 add('beam','beam',x,0,-.22-(h-.2),w,14.3,h-.2,'Dầm '+n+' · mái hầm sân đỗ xe',0xbfc4bd,'KC S-1013 · '+n,56);

/* 2. Ram dốc 1 (xe đi xuống, x −23,55 → −5,8) và ram dốc 2 (xe đi lên, x 6,9 → 23,6): bản D=200 + dầm mép 400×600 */
const R1='KC thép 027 · S-5022 Chi tiết thép ram dốc 1',R2='KC thép 028 · S-5023 Chi tiết thép ram dốc 2';
sloped('slab','slab',-23.55,-.02,-5.8,-2.62,-4.7,-.4,.2,'Bản ram dốc 1 · D=200 · Ø16 a150/a200 hai lớp',R1,27);
sloped('beam','beam',-23.55,-.02,-5.8,-2.62,-.4,0,.6,'Dầm mép ram dốc 1 · DR1-1 400×600',R1,27);
sloped('slab','slab',6.88,-2.57,23.6,-.02,-4.7,-.4,.2,'Bản ram dốc 2 · D=200 · Ø16 a150/a200 hai lớp',R2,28);
sloped('beam','beam',6.88,-2.57,23.6,-.02,-.4,0,.6,'Dầm mép ram dốc 2 · DR2-1 400×600',R2,28);
// Đoạn trục 4→5 của ram 2 lộ thiên theo S-1013: gờ BTCT + rãnh thu nước cuối dốc (đã có lan can trong lớp giao thông)
add('beam','beam',23.2,-4.7,-.42,.4,4.3,.4,'Dầm đầu ram dốc 2 · rãnh thu nước trục 5 (DR2-Y)',0xbfc4bd,R2,28);

/* 3. Các khối đã có của khu trạm biến áp / sàn che ram: gắn họ cấu kiện để có thép */
const FAM=[[/^Mái che BTCT ngăn cháy lan trên ramp/,'slab',52],[/^Dải sàn D=200 · \+2,500/,'slab',52],[/^Bệ nâng trạm biến áp/,'slab',52],
 [/^Dầm biên D1-X14/,'beam',56],[/^Sàn cảnh quan che ramp/,'slab',27],[/^Lối nối sảnh ở đầu ramp/,'slab',27],
 [/^Tường ngoài hầm phía ramp|^Tường hầm bên phía khối mở rộng|^Tường hầm khối mở rộng/,'wall',25]];
for(const m of objects){const n=m.userData.name||'';for(const [re,f,ref] of FAM)if(re.test(n)&&!m.userData.v3Family){m.userData.v3Family=f;m.userData.rebarRef=ref;m.userData.podium26=true;
 if(Array.isArray(m.material))continue;m.material=m.material.clone();made.push(m);}}

/* 4. Thép cho cấu kiện xoay (bản ram dốc): lưới hai lớp theo hệ trục cục bộ của bản */
if(typeof buildRec==='function'){const orig=buildRec;
 buildRec=function(rec){const d=rec.source&&rec.source.userData;if(d&&d.rebarRef)rec.ref=d.rebarRef;
  if(!d||!d.localGrid||rec.family!=='slab')return orig(rec);
  const m=rec.source,[L,W,T]=d.dimensions,wm=m.matrixWorld,w=p=>new THREE.Vector3(...p).applyMatrix4(wm).toArray(),c=.03;
  for(const [y,layer] of [[.5-c/T,'main'],[-.5+c/T,'bottom']]){
   for(let z=c;z<=W-c+1e-6;z+=.15){const lz=z/W-.5;addSegment(rec,layer,w([-.5+c/L,y,lz]),w([.5-c/L,y,lz]));}// Ø16 a150 dọc dốc
   for(let x=c;x<=L-c+1e-6;x+=.2){const lx=x/L-.5;addSegment(rec,layer,w([lx,y,-.5+c/W]),w([lx,y,.5-c/W]));}}// Ø16 a200 ngang
  for(let x=.4;x<L;x+=.8)for(let z=.4;z<W;z+=.8){const lx=x/L-.5,lz=z/W-.5;addSegment(rec,'ties',w([lx,.5-c/T,lz]),w([lx,-.5+c/T,lz]));}};}// CT Ø10 a800

/* 5. Ở chế độ Cốt thép: bê tông các cấu kiện trên mờ đi, lớp hoàn thiện sân/ram (gạch, vạch, mặt ram) ẩn để thấy thép */
const FINISH=/^Sân đỗ xe ngoài trời|· bản ramp$|· rãnh chống trượt$|^Sân trệt sát chân thang sảnh/;
const prev=sync;sync=function(){prev();const rebar=state.mode==='rebar',ghost=rebar&&(typeof V3==='undefined'||V3.style!=='solid');
 for(const m of made){const mats=Array.isArray(m.material)?m.material:[m.material];for(const x of mats){if(x.userData.p26===undefined)x.userData.p26={o:x.opacity,t:x.transparent,d:x.depthWrite};
  const o=x.userData.p26;x.transparent=ghost||o.t;x.opacity=ghost?.22:o.o;x.depthWrite=ghost?false:o.d;}}
 if(rebar)for(const m of objects)if(m.userData.level===-3&&FINISH.test(m.userData.name||''))m.visible=false;};
window.AVC_PODIUM26={made,note:NOTE};
if(typeof needsRender!=='undefined')needsRender=true;
})();
