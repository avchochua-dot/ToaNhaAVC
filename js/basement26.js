/* V26.12.1 · bể tự hoại / XLNT dựng đúng 7 ngăn B01–B03, TH01–TH04 theo A-1004, nhìn thấy ở tầng hầm.
   V26.12 · Tường bao tầng hầm + bể nước ngầm, bể tự hoại / XLNT, hố bơm chìm (có thép).
   Căn cứ:
   - KC S-1003 (KC·016) Mặt bằng định vị dầm móng, đáy bể nước ngầm: đáy bể dày 400 cote −5,250 (toàn bộ dưới nền hầm),
     dầm biên GMX-5A/5B/5C…5H, GMY-13 600×2300 / 600×1500; mép hầm cách trục 5 là 3.950 (phía A) – 3.000 (phía C),
     cách trục C 3.000, mép trái khối chính cách trục 1 là 1.510; hố bơm chìm VBC1, VBC2.
   - KC thép 019–024 (S-5014…5019) thép đáy bể, nắp bể + nền hầm, mương thu nước.
   - KC thép 025 (S-5020) Thép vách tầng hầm VTH1 / VTH1A / VTH2: dày 400, Ø14 a150 hai mặt, Ø12 ngang, đai CK Ø8 a300.
   - KC thép 026 (S-5021) Thép vách bể tự hoại, XLNT (VBN, Ø12 a150) và hố bơm chìm (VBC1, VBC2).
   Mô hình cũ chỉ có nền hầm tới trục 5 / trục C: thiếu dải hầm 3 m phía trục C và phía trục 5, tường bao 3 phía, đáy bể.
   Đỉnh vách VTH2 theo bản vẽ là +1,400; mô hình giữ đỉnh ±0,000 theo cốt sân hiện dựng. */
(function(){'use strict';
if(typeof box!=='function'||typeof objects==='undefined'||!floorGroups||!floorGroups[0])return;
const NOTE='V26.12 · theo KC S-1003, KC thép 019–026; định vị theo ảnh scan (sai số ~0,2 m), thép khái quát theo Ø/bước bản vẽ.';
const made=[],B0=floorGroups[0],FD=typeof foundation!=='undefined'?foundation:B0,TOP=0,FL=-3.35,RAFT=-5.25;
function add(g,cat,fam,x0,z0,y0,x1,z1,y1,name,src,ref,color){const m=box(g,Math.min(x0,x1),Math.min(z0,z1),y0,Math.abs(x1-x0),Math.abs(z1-z0),y1-y0,cat,name,color,{source:src,status:NOTE,v3Family:fam,basement26:true,rebarRef:ref});
 m.material=m.material.clone();made.push(m);return m;}
const VTH='KC thép 025 · S-5020 vách tầng hầm VTH2 · dày 400 · Ø14 a150 hai mặt',GM='KC S-1003 · dầm biên đáy bể 600×2300';

/* 1. Tường bao tầng hầm còn thiếu (phía trục 5, phía trục C, mép trái khối chính) — chân tường xuống đáy bể −5,650 */
const W=.4,BOT=RAFT-.4;
// phía trục 5: mép ngoài lệch từ 27,55 (phía A) về 26,60 (phía C) → 3 đoạn bậc
for(const [z0,z1,xo] of [[-4.7,5.3,27.55],[5.3,15.3,27.23],[15.3,25.3,26.9]])
 add(B0,'rcwall','wall',xo-W,z0,BOT,xo,z1,TOP,'Tường bao hầm VTH2 · phía trục 5',VTH,25,0xa9b3b8);
add(B0,'rcwall','wall',-1.51,24.9,BOT,26.9,25.3,TOP,'Tường bao hầm VTH2 · phía trục C',VTH,25,0xa9b3b8);
add(B0,'rcwall','wall',-1.51,14.3,BOT,-1.11,24.9,TOP,'Tường bao hầm VTH2 · mép trái khối chính',VTH,25,0xa9b3b8);
add(B0,'rcwall','wall',24.7,-5.0,BOT,27.55,-4.6,TOP,'Tường bao hầm VTH1 · đoạn góc trục 5 / A',VTH,25,0xa9b3b8);
// tường bao đã có của khối mở rộng / phía ram: kéo chân xuống đáy bể (dầm biên GMX-5A / GMY-13)
for(const [x0,z0,x1,z1,n] of [[-24.4,-5.0,24.7,-4.6,'GMX-5A/5B · dầm biên đáy bể phía ram'],[-24.4,-4.6,-24.0,14.3,'GMY-13 · dầm biên đáy bể khối mở rộng'],[-24.0,14.0,-1.51,14.4,'GMX-5C/5D/5E · dầm biên đáy bể khối mở rộng']])
 add(FD,'foundation','wall',x0,z0,BOT,x1,z1,FL-.2,n+' 600×2300',GM,25,0x8fa0aa);

/* 2. Dải nền hầm + mái hầm còn thiếu (3 m phía trục C, 3,95→3,0 m phía trục 5) */
const NS='KC S-1004 · nền tầng hầm, nắp bể nước · cote −3,350',RS='KC S-1013 · sàn ngoài nhà trên hầm (D=150–200)';
add(B0,'slab','slab',23.7,0,FL-.2,27.0,24.9,FL,'Nền tầng hầm · dải phía trục 5',NS,20,0xbcc2c6);
add(B0,'slab','slab',8.9,22.4,FL-.2,23.7,24.9,FL,'Nền tầng hầm · dải phía trục C',NS,20,0xbcc2c6);
if(typeof access!=='undefined'){
 add(access,'slab','slab',23.6,-4.6,-.22,27.15,24.9,-.02,'Sàn mái hầm · dải phía trục 5 · D=150',RS,52,0xc9ccc5);
 add(access,'slab','slab',-1.11,22.3,-.22,23.6,24.9,-.02,'Sàn mái hầm · dải phía trục C · D=150',RS,52,0xc9ccc5);
 add(access,'beam','beam',-1.51,24.85,-.67,26.9,25.3,-.22,'Dầm biên D1-X15 400×450 · mái hầm phía trục C',RS,56,0xbfc4bd);}

/* 3. Bể nước ngầm (sinh hoạt + PCCC): đáy bể BTCT dày 400 cote −5,250 dưới toàn bộ nền hầm */
const DB='KC S-1003 · đáy bể nước ngầm dày 400 · KC thép 019–020 lưới Ø14 a150 hai lớp';
add(FD,'foundation','slab',-24.0,-4.6,RAFT-.4,-1.51,14.0,RAFT,'Đáy bể nước ngầm · khối mở rộng · D=400 · −5,250',DB,19,0x7f8f99);
add(FD,'foundation','slab',-1.51,-4.6,RAFT-.4,27.0,24.9,RAFT,'Đáy bể nước ngầm · khối chính · D=400 · −5,250',DB,19,0x7f8f99);
// Vách ngăn chính của bể: dầm móng sâu GMY-4 1000×2300 sát trục 1 (ngăn khối mở rộng / khối chính)
add(FD,'foundation','wall',-1.1,-4.6,RAFT,-.1,14.0,FL-.2,'Vách ngăn bể · dầm móng GMY-4 1000×2300',GM,22,0x8fa0aa);

/* 4. Bể tự hoại / bể xử lý nước thải (bể phốt): 7 ngăn theo mặt bằng tầng hầm A-1004
   B01 5,4 m² · B02 3,5 m² · B03 2,9 m² dọc mép trái khối chính (trái trục 1, giữa B–C);
   TH01 4,3 · TH02 7,3 · TH03 3,6 · TH04 3,1 m² dọc mép hầm phía trục C (giữa trục 1–3).
   Kết cấu theo KC thép 026 (S-5021) vách VBN: BTCT, Ø12 a150 hai lớp; đáy D=300 cote −4,550 (S-1003).
   Vách VBN theo bản vẽ lên tới +1,400; mô hình dừng dưới sàn sân ±0,000. */
const BN='KC thép 026 · S-5021 vách bể tự hoại, XLNT (VBN) Ø12 a150 · A-1004 vị trí ngăn bể · S-1003 đáy D=300 −4,550';
for(const m of [...objects]){const n=m.userData.name||'';if(/^Lối tiếp cận kỹ thuật hầm/.test(n)&&m.userData.level===0){removeV4(m);}}
add(B0,'slab','slab',.1,21.5,FL-.2,13.4,22.0,FL,'Lối tiếp cận kỹ thuật hầm · trước ngăn bể TH',NS,20,0xbcc2c6);
add(B0,'slab','slab',8.9,22.0,FL-.2,13.4,23.5,FL,'Lối tiếp cận kỹ thuật hầm · KT',NS,20,0xbcc2c6);
add(B0,'slab','slab',-1.11,14.3,FL-.2,-.1,15.4,FL,'Nền tầng hầm · dải mép trái khối chính',NS,20,0xbcc2c6);
const T=.25,TB=-4.55,TT=-.22,CELLS=[['B03 · 2,9 m²',-1.11,.1,15.4,18.2],['B02 · 3,5 m²',-1.11,.1,18.2,20.7],['B01 · 5,4 m²',-1.11,.7,20.7,24.9],
 ['TH04 · 3,1 m²',.7,2.25,22.0,24.9],['TH03 · 3,6 m²',2.25,3.9,22.0,24.9],['TH02 · 7,3 m²',3.9,7.1,22.0,24.9],['TH01 · 4,3 m²',7.1,8.9,22.0,24.9]];
const TANK=[];
add(B0,'slab','slab',-1.11,15.4,TB-.3,.7,24.9,TB,'Đáy bể tự hoại B01–B03 · D=300 · −4,550',BN,26,0x7f8f99);
add(B0,'slab','slab',.7,22.0,TB-.3,8.9,24.9,TB,'Đáy bể tự hoại TH01–TH04 · D=300 · −4,550',BN,26,0x7f8f99);
for(const [n,x0,x1,z0,z1] of CELLS){const nm='Vách bể tự hoại '+n.split(' ')[0]+' · VBN',c=0x98a7b0;
 TANK.push(add(B0,'rcwall','wall',x0,z0,TB,x0+T,z1,TT,nm,BN,26,c),add(B0,'rcwall','wall',x1-T,z0,TB,x1,z1,TT,nm,BN,26,c),
  add(B0,'rcwall','wall',x0,z0,TB,x1,z0+T,TT,nm,BN,26,c),add(B0,'rcwall','wall',x0,z1-T,TB,x1,z1,TT,nm,BN,26,c));
 // nước thải trong ngăn bể (chỉ để nhận biết, không phải cấu kiện)
 const w=new THREE.Mesh(new THREE.BoxGeometry(x1-x0-2*T,.02,z1-z0-2*T),new THREE.MeshStandardMaterial({color:0x5d6b3a,roughness:.3,transparent:true,opacity:.75,clippingPlanes:[cutPlane]}));
 w.position.set((x0+x1)/2,-3.75,(z0+z1)/2);w.userData={basement26:true,name:'Bể tự hoại '+n};w.raycast=()=>{};B0.add(w);
 const lbl=document.createElement('canvas');lbl.width=256;lbl.height=96;const g=lbl.getContext('2d');g.fillStyle='#2a6f97';g.fillRect(0,0,256,96);g.fillStyle='#fff';g.font='bold 34px Arial';g.textAlign='center';g.fillText(n.split(' ')[0],128,44);g.font='22px Arial';g.fillText('Bể tự hoại · '+n.split('· ')[1],128,80);
 const tx=new THREE.CanvasTexture(lbl);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.41),new THREE.MeshBasicMaterial({map:tx,transparent:true,clippingPlanes:[cutPlane]}));
 sp.rotation.x=-Math.PI/2;sp.position.set((x0+x1)/2,-3.2,(z0+z1)/2);sp.userData={basement26:true};B0.add(sp);}

/* 5. Hố bơm chìm VBC1 (góc khối mở rộng), VBC2 (cạnh lõi, giữa trục 2–3) */
const VB='KC thép 026 · S-5021 vách hố bơm chìm VBC1 / VBC2 · Ø12 a200';
for(const [x0,z0,x1,z1,n] of [[-22.85,-4.55,-21.25,-3.7,'VBC1'],[7.6,1.5,8.5,2.8,'VBC2']]){
 add(FD,'foundation','slab',x0,z0,-5.6,x1,z1,-5.35,'Đáy hố bơm chìm '+n,VB,26,0x7f8f99);
 for(const [a,b,c,d] of [[x0,z0,x0+.2,z1],[x1-.2,z0,x1,z1],[x0,z0,x1,z0+.2],[x0,z1-.2,x1,z1]])add(FD,'foundation','wall',a,b,-5.35,c,d,FL-.2,'Vách hố bơm chìm '+n,VB,26,0x8fa0aa);}

/* 6. Ở chế độ Cốt thép: bê tông mờ; lớp lát ngoài nhà trên các dải hầm mới ẩn */
const FIN=/^Lối bên ngoài nhà|^Lối sau nhà/;
const prev=sync;sync=function(){prev();const rebar=state.mode==='rebar',ghost=rebar&&(typeof V3==='undefined'||V3.style!=='solid');
 for(const m of made){const x=m.material;if(x.userData.b26===undefined)x.userData.b26={o:x.opacity,t:x.transparent,d:x.depthWrite};const o=x.userData.b26;
  x.transparent=ghost||o.t;x.opacity=ghost?.22:o.o;x.depthWrite=ghost?false:o.d;}
 if(rebar)for(const m of objects)if(m.userData.level===-3&&FIN.test(m.userData.name||''))m.visible=false;};
window.AVC_BASEMENT26={made,note:NOTE,tanks:CELLS};
if(typeof needsRender!=='undefined')needsRender=true;
})();
