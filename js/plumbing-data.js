/* V12: source facts, separate from geometry. Units are metres, m3/h and metres head.
   W numbers identify PDF pages, because printed sheet numbers repeat. */
'use strict';
const PLUMBING12={
 version:'V12',receivedPages:56,
 drainRefs:['W31','W32','W33','W33','W34','W34','W34','W35','W35','W36','W36','W37','W37','W38'],
 supplyRefs:['W9','W10','W11','W11','W12','W12','W12','W13','W13','W14','W14','W15','W15','W16'],
 stacks:[
  {id:'A',name:'WC nam / HKT1',x:2.95,z:17.6,top:12,types:['SP','WP','VP','VPDT']},
  {id:'B',name:'WC nữ / HKT2',x:8.65,z:21.05,top:12,types:['SP','WP','VP','VPDT']},
  {id:'N1',name:'Trục phía Bắc 1',x:.25,z:-1.25,top:11,types:['SP','WP']},
  {id:'N2',name:'Trục phía Bắc 2',x:13.05,z:-1.25,top:11,types:['SP','WP']},
  {id:'N3',name:'Trục phía Bắc 3',x:23.1,z:-1.25,top:11,types:['SP','WP']}
 ],
 rainStacks:[
  {id:'R1',name:'Trục mưa HKT1',x:3.95,z:17.6,top:44.9},
  {id:'R2',name:'Trục mưa phòng phục vụ',x:13.35,z:11.85,top:43.2},
  {id:'R3',name:'Trục mưa Bắc 1',x:.65,z:-1.25,top:43.2},
  {id:'R4',name:'Trục mưa Bắc 2',x:13.45,z:-1.25,top:43.2},
  {id:'R5',name:'Trục mưa Bắc 3',x:23.5,z:-1.25,top:43.2}
 ],
 sumps:[
  {id:1,name:'Hố bơm chìm 01',x:-28.2,z:-3.2,w:1,d:1.3,bottom:-5.2,top:-3.3,ref:'W42'},
  {id:2,name:'Hố bơm chìm 02',x:7.4,z:1.5,w:1.2,d:1.65,bottom:-5.2,top:-3.3,ref:'W42'},
  {id:3,name:'Hố bơm chìm 03',x:-2.2,z:14.25,w:3.7,d:1.8,bottom:-4.5,top:-3.3,ref:'W43'},
  {id:4,name:'Hố bơm chìm 04',x:14,z:24.4,w:3.6,d:1.8,bottom:-4.5,top:-3.3,ref:'W43'}
 ],
 /* Enlarged W46 plan: internal partitions approximated in the building grid.
    Source cell volumes are labels, never recalculated from these display boxes. */
 treatmentCells:[
  {id:'TK01A',name:'Tự hoại A',x:9.45,z:20.15,w:1.8,d:3.5,volume:16.33},
  {id:'TK01B',name:'Tự hoại B',x:7.95,z:20.15,w:.8,d:3.5,volume:6.3},
  {id:'TK01C',name:'Tự hoại C',x:7,z:20.15,w:.7,d:3.5,volume:7},
  {id:'TK02',name:'Tách mỡ',x:6.05,z:20.15,w:.7,d:3.5},
  {id:'TK03',name:'Điều hòa',x:4.65,z:20.15,w:1.5,d:3.5,volume:13.3},
  {id:'TK04',name:'Thiếu khí 1',x:3.05,z:21.05,w:1.3,d:1.5,volume:5.6},
  {id:'TK05',name:'Thiếu khí 2',x:3.05,z:19.25,w:1.3,d:1.5,volume:5.6},
  {id:'TK06',name:'Hiếu khí',x:1.3,z:20.15,w:1.66,d:3.5,volume:21.35},
  {id:'TK07',name:'Lắng',x:1.6,z:17.05,w:2.3,d:2.31,volume:11.9},
  {id:'TK08',name:'Khử trùng',x:1,z:14.5,w:1.11,d:2.59,volume:9.8}
 ],
 quantitySource:{ref:'W45',toilets:55,lavaboCold:47,lavaboHotCold:7,urinals:24,taps:27,showers:19,floorTraps:82,roofScreens:12,roofDrains:12,kitchenSinks:10,heaters20L:7,roofTanks10m3:2,domesticPumps:2,boosterPumps:2,rainPumps:8},
 issues:[
  {title:'Cốt nhánh cấp WC',text:'W17 ghi nam +2.475 m, khác +2.455 m ở một số mặt bằng tầng. Cốt nữ ở mặt bằng và hình 3D W17 cũng khác. Giữ cốt mặt bằng riêng của tầng; chi tiết dùng để đọc nhánh và chân chờ, không thay hàng loạt cao độ.',refs:['W11','W17']},
  {title:'BOD / cốt tim',text:'W6 quy định cấp nước lấy tâm ống; thoát nước lấy đáy ống. W32 ghi BOD so với nền tầng 1, nhưng một số số liệu / hình mặt cắt chưa thống nhất datum. Các tuyến ngoài nhà và tuyến gom T1 chưa chốt datum có cờ loại khỏi quét.',refs:['W6','W32','W55']},
  {title:'DN và đường kính ngoài',text:'W45 có D50 PP-R và đầu chuyển D75/DN65; ghi chú chung W6 và bảng W7 chưa thống nhất quy đổi DN/OD. Cụm CW/CWP kế thừa vẫn có cờ chưa chốt bao. Không dùng bao đó xác nhận khoảng hở.',refs:['W6','W7','W45']},
  {title:'Ống đẩy hố bơm',text:'Chi tiết W42–43 ghi WP-DN50; sơ đồ / mặt bằng và thống kê có D90, D110. Thân bơm và tuyến đẩy biểu diễn riêng, chưa dùng chúng quét khoảng hở thi công.',refs:['W29','W31','W42','W43','W45']},
  {title:'Dung tích bể xử lý',text:'W28 ghi tổng dung tích tính toán 30 m³; W46 có các nhãn dung tích ngăn và kích thước chi tiết khác. V12 dựng phân ngăn theo W46 và giữ các nhãn nguồn, không cộng thành dung tích đã xác nhận.',refs:['W28','W46']},
  {title:'Ống thông bể ngầm',text:'Mặt cắt W20 có ống trên cách đáy 1,2 m; W23–24 có ghi 1 m. V12 dùng ký hiệu vị trí thông bể, chưa chốt cao độ toàn bộ các ống liên thông.',refs:['W20','W23','W24']},
  {title:'Độ dốc khác nhau giữa các tờ',text:'W29 sơ đồ có nhánh mái 2%; W38 có 0%, 0,5% và 1%. W33 có đoạn SP ghi 0%. Giữ nhãn đoạn trên mặt bằng; đoạn 0% gắn cảnh báo cần đối chiếu, không tự sửa số liệu thiết kế.',refs:['W29','W33','W38']},
  {title:'Thiết bị xử lý',text:'Airlift DN80 trong W48–49, D90 trong thống kê W50. Bơm, blower và thân van là ký hiệu chưa có model sản phẩm. Giữ cả hai nguồn.',refs:['W48','W49','W50']},
  {title:'Đấu nối thành phố',text:'Các tờ W30 / W54–56 có cao độ 4.45, 3.45, 3.32, 2.65 và ghi chú tương đối khác nhau. Điểm đấu nối được đánh dấu; chưa nối giả bằng một ống nghiêng từ hệ cao độ chưa quy đổi.',refs:['W30','W54','W55','W56']}
 ]
};
