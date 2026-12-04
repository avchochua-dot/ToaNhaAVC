/* V26.12 · Tường bao tầng hầm + bể nước ngầm, bể tự hoại / XLNT, hố bơm chìm (có thép).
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
add(B0,'slab','slab',-1.11,22.4,FL-.2,23.7,24.9,FL,'Nền tầng hầm · dải phía trục C',NS,20,0xbcc2c6);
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

/* 4. Bể tự hoại / XLNT phía trục C (3 ngăn, vách VBN dày 300, đáy −4,550) */
const BN='KC thép 026 · S-5021 vách bể tự hoại, XLNT VBN · Ø12 a150 · đáy dày 300 −4,550';
const zA=22.55,zB=24.85,xL=.2,xR=11.6;
add(FD,'foundation','slab',xL,zA,-4.85,xR,zB,-4.55,'Đáy bể tự hoại / XLNT · D=300 · −4,550',BN,26,0x7f8f99);
for(const [x0,x1] of [[xL,xL+.3],[3.85,4.15],[4.8,5.1],[7.85,8.15],[8.65,8.95],[xR-.3,xR]])
 add(FD,'foundation','wall',x0,zA,-4.55,x1,zB,FL-.2,'Vách bể tự hoại / XLNT VBN',BN,26,0x8fa0aa);
add(FD,'foundation','wall',xL,zA,-4.55,xR,zA+.3,FL-.2,'Vách bể tự hoại / XLNT VBN',BN,26,0x8fa0aa);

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
window.AVC_BASEMENT26={made,note:NOTE};
if(typeof needsRender!=='undefined')needsRender=true;
})();
