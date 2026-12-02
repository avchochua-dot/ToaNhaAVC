/* V26.4 · Mái BTCT che ramp phía trục A (trục 1 → 4) và bệ nâng trạm biến áp.
   Căn cứ: KC S-1013 (Mặt bằng bố trí dầm sàn tầng 1, KC·026): sàn D=250 cốt +1,400 từ trục 1 dài 800+12000 mm,
   dầm biên D1-X14 400×350; dải sàn D=200 cốt +2,500 rộng 1200 sát trục 4; phần trục 4 → 5 là ramp dốc lộ thiên.
   KT L-1005 (KT·015): "Mái che BTCT ngăn cháy lan", "Bệ nâng trạm biến áp +2,500", "Đường dốc ra hầm".
   Q2.6 (E44/E90/E95): trạm biến áp kiosk 800 kVA – hình bao 3,80 × 2,40 × 2,60 m (đã có trong lớp MEP).
   Định vị theo scan; bề rộng dải lấy như sàn che ramp V04 (4,96 m) để liền mạch. */
(function(){'use strict';
if(typeof abox!=='function'||typeof access==='undefined')return;
const SRC='KC S-1013 (KC·026) / KT L-1005 (KT·015)';
const Z0=-4.96,D=4.96;
const extra=(o)=>({accessPart:'rampCover26',status:'V26.4 · dựng theo S-1013 và L-1005; định vị theo scan, cần đối chiếu khi có file CAD',...o});
// Mái che BTCT ngăn cháy lan, D=250, mặt trên +1,400 (liền với lối nối sảnh +1,45 phía trái trục 1)
abox(0,Z0,1.15,12.85,D,.25,'Mái che BTCT ngăn cháy lan trên ramp · D=250, +1,400',0xcfd3cc,extra({source:SRC,ffl:1.4}));
// Dầm biên D1-X14 400×350 dưới mép ngoài
abox(0,Z0,0.80,12.85,.4,.35,'Dầm biên D1-X14 400×350 · mái che ramp',0xbfc4bd,extra({source:'KC S-1013'}));
// Bệ nâng trạm biến áp: mặt trên +2,500, đặt kiosk 800 kVA
abox(9.45,Z0,1.40,5.0,2.86,1.10,'Bệ nâng trạm biến áp · mặt +2,500',0xc9ccc4,extra({source:'KT L-1005 · bệ nâng +2,500; KC S-1013 dải D=200 +2,500'}));
// Dải sàn D=200 +2,500 rộng 1200 sát trục 4 (phần còn lại về phía nhà)
abox(13.25,Z0+2.86,2.30,1.20,D-2.86,.20,'Dải sàn D=200 · +2,500 sát trục 4',0xcfd3cc,extra({source:'KC S-1013'}));
// Khối bao trạm biến áp để thấy được ở chế độ Kiến trúc (thiết bị chi tiết nằm trong lớp MEP)
abox(9.55,-4.65,2.50,3.78,2.38,2.58,'Trạm biến áp kiosk 800 kVA · khối bao 3,80×2,40×2,60',0x7f8f86,extra({source:'Q2.6 E44 / E90 / E95 · kiosk 3,80×2,40×2,60 (tờ kiosk ghi 3,70×2,30×2,60)'}));
// Gờ chắn mép mái che phía đường dốc ra hầm (trục 4 → 5 để lộ thiên theo S-1013)
abox(14.45,Z0,1.40,.2,D,.9,'Gờ / lan can BTCT mép đường dốc ra hầm',0xd6d9d2,extra({source:'KT L-1005 (đầu đường dốc ra hầm) – chiều cao gờ sơ bộ'}));
if(typeof needsRender!=='undefined')needsRender=true;
window.AVC_RAMPCOVER26={source:SRC};
})();
