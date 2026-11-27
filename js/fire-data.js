/* Q2.8 design facts. Do not replace discrepancies with assumed setpoints. */
'use strict';
const FIRE_DATA={version:'V17',receivedPages:135,units:'m',coordinateSystem:'X:1–5; Y:elevation; Z:A–C',
 scope:'Số hóa phục vụ xem và phối hợp. Ký hiệu được nhận dạng từ scan; tuyến nối, thân sản phẩm và cao độ chưa đủ chi tiết là hình biểu diễn, cần kiểm tra bản gốc.',
 floorRefs:Array.from({length:14},(_,i)=>({alarm:'F'+(26+i),water:'F'+(45+i),gas:'F'+(66+i),exit:'F'+(84+i),air:'F'+(101+i),escape:i<13?'F'+(122+i):null})),
 alarmCounts:[[7,1,10],[18,6,3],[19,5,3],[18,5,3],[20,5,3],[20,5,3],[17,9,9],[16,5,4],[16,5,4],[18,5,4],[15,5,4],[16,5,4],[16,6,4],[4,3,4]],
 loops:[{id:1,floors:[0,1,2,3,4]},{id:2,floors:[5,6,7,8,9]},{id:3,floors:[10,11,12,13]},{id:4,floors:[]}],
 gasZones:[
  {key:'B1-PUMP',level:0,room:'Bơm PCCC',work:2,center:[25,-2.2],bank:[24,-3.8],size:[5.073,4.3],heat:4,nozzles:1,dn:25},
  {key:'B1-ELEC',level:0,room:'Kỹ thuật điện hầm',work:1,center:[7.4,19.5],bank:[5.1,19.5],size:[2.8,3.4],heat:1,nozzles:1,dn:15},
  {key:'T1-ELEC',level:1,room:'Kỹ thuật điện',work:2,center:[4.1,19.3],bank:[5.5,19.4],size:[3.81,1.84],heat:1,nozzles:1,dn:20},
  {key:'T1-OIL',level:1,room:'Bồn dầu',work:1,center:[14.2,20.9],bank:[14,22],size:[1.5,2.9],heat:1,nozzles:1,dn:15},
  {key:'T1-GEN',level:1,room:'Máy phát điện',work:5,center:[19,20.4],bank:[17.5,22],size:[7.2,3.5],heat:3,nozzles:2,dn:40},
  {key:'T2-ELEC',level:2,room:'Kỹ thuật điện',work:1,center:[4.2,19.3],bank:[5.5,19.4],size:[2.8,3.5],heat:1,nozzles:1,dn:15},
  {key:'T2-SERVER',level:2,room:'Máy chủ',work:4,center:[18.7,20.1],bank:[14,18],size:[8.2,4.2],heat:2,nozzles:1,dn:25},
  ...Array.from({length:10},(_,j)=>({key:'T'+(j+3)+'-ELEC',level:j+3,room:'Kỹ thuật điện',work:1,center:[4.2,19.3],bank:[5.5,19.4],size:[2.8,3.5],heat:1,nozzles:1,dn:15})),
  {key:'T8-SERVER',level:8,room:'Máy chủ T8',work:2,center:[16.5,1.65],bank:[15.1,3.55],size:[4.6,3.3],heat:2,nozzles:1,dn:25},
  {key:'TUM-ELEC',level:13,room:'Kỹ thuật điện tum',work:1,center:[10.3,20.2],bank:[5.45,18.5],size:[4.8,4],heat:1,nozzles:1,dn:15}
 ],
 fans:[
  {tag:'H/SEF03',level:0,pos:[-27.3,-.5,11.6],family:'smoke',flow:75800,pressure:980,power:45,ref:101,service:'Hút khói tầng hầm',size:[1.45,1.4,1.8]},
  {tag:'TM/CKB01',level:0,pos:[14.8,-2,24.3],family:'makeup',flow:64400,pressure:980,ref:101,service:'Cấp khí bù tầng hầm',size:[1.5,1.2,1.8]},
  {tag:'TM/PAF01',level:0,pos:[12.4,-2,20.7],family:'pressure',flow:21000,pressure:600,ref:101,service:'Tạo áp buồng đệm',size:[.9,1,1.15]},
  {tag:'TM/PAF02',level:0,pos:[9.7,-2,24.2],family:'pressure',flow:21000,pressure:600,ref:101,service:'Tạo áp thang 2',size:[.9,1,1.15]},
  {tag:'TM/PAF04',level:0,pos:[8.1,-2,20.2],family:'pressure',flow:16500,pressure:600,ref:101,service:'Tạo áp buồng đệm thang máy',size:[.9,1,1.15]},
  {tag:'TM/PAF05',level:0,pos:[-1.1,-.5,11.5],family:'pressure',flow:12000,pressure:600,ref:101,service:'Tạo áp khoang đệm thang 1 hầm',size:[.9,1,1.15],conflict:'HK18 hình trái ghi PAF04; giữ mã HK01.'},
  {tag:'TM/CKB02',level:13,pos:[11.3,43.95,1.2],family:'makeup',flow:30750,pressure:460,ref:114,service:'Cấp bù hội trường T12',size:[1.1,1.2,1.6],alias:'CBK02'},
  {tag:'TM/SEF02',level:13,pos:[15.2,43.95,20.9],family:'smoke',flow:36200,pressure:460,power:15,ref:114,service:'Hút khói hội trường T12',size:[1.1,1.2,1.6]},
  {tag:'TM/PAF06',level:13,pos:[4.3,43.95,9.3],family:'pressure',flow:19000,pressure:650,ref:114,service:'Tạo áp giếng thang máy',size:[1.1,1.2,1.6],conflict:'KL có dòng 17.100/975 chưa ánh xạ; không tạo thêm quạt.'},
  {tag:'TM/PAF03',level:13,pos:[4.3,45.6,12.1],family:'pressure',flow:20100,pressure:600,ref:115,service:'Tạo áp thang 1',size:[1,1.2,1.5],conflict:'HK15 Q20.100; HK17 Q21.000 m³/h.'},
  {tag:'TM/CKB03',level:13,pos:[2.6,45.6,13.9],family:'makeup',flow:17100,pressure:975,ref:115,service:'Cấp bù hành lang',size:[1.2,1.2,1],alias:'CBK03'},
  {tag:'TM/SEF01',level:13,pos:[12.2,45.6,17.5],family:'smoke',flow:20100,pressure:975,ref:115,service:'Hút khói hành lang',size:[1,1.2,1.5]}
 ],
 quantities:[
 ['Sprinkler hướng xuống',854,'headPendant','cái'],['Sprinkler hướng lên',346,'headUpright','cái'],['Hướng lên dưới ống gió',24,'headUnderDuct','cái'],
 ['Tủ họng CH1',14,'hoseCabinet','tủ'],['Bơm điện',1,'pumpElectric','bộ'],['Bơm diesel',1,'pumpDiesel','bộ'],['Bơm bù',1,'pumpJockey','bộ'],['Bình áp 500 L',1,'pressureVessel','bình'],
 ['CO₂ 45 kg/68 L, cả hai bộ',58,'co2Bottle','bình'],['Tủ xả CO₂',19,'gasPanel','tủ'],['Đầu xả khí',20,'gasNozzle','cái'],['Khói thường hệ khí',19,'gasSmoke','cái'],['Nhiệt thường hệ khí',25,'gasHeat','cái'],
 ['Khói địa chỉ dưới trần',220,'smoke','cái'],['Khói địa chỉ trên trần',70,'smokeAbove','cái'],['Nhiệt địa chỉ',62,'heat','cái'],['Nhiệt thường qua module CZ',71,'conventionalHeat','cái'],['Nút nhấn báo cháy',26,'mcp','cái'],['Còi đèn',26,'sounder','bộ'],['Loa báo cháy',26,'speaker','cái'],
 ['EXIT một mặt',55,'exit','bộ'],['EXIT chỉ hai hướng',29,'exitDirection','bộ'],['Đèn sự cố hai bóng',113,'emergency','bộ'],['Biển an toàn thấp',75,'lowSign','cái'],
 ['Quạt hút khói',3,'fanSmoke','bộ'],['Quạt cấp bù',3,'fanMakeup','bộ'],['Quạt tạo áp',6,'fanPressure','bộ'],['Trụ ngoài nhà DN100',2,'hydrant','trụ'],['Trụ tiếp nước',3,'fdc','trụ'],['Họng khô DN65',13,'dryOutlet','cái'],
 ['ABC 6kg xách tay (khác bảng ABC8/CO₂5)',71,'extinguisher','bình'],['Quả cầu ABC 6kg',32,'automaticBall','bình']
 ],
 unresolved:[
 {id:'F-MOD-01',text:'Nhận dạng ký hiệu từ scan chưa phải danh sách địa chỉ/thiết bị được xác nhận. Đối chiếu các dòng chênh giữa số hóa mặt bằng và KL01; không bổ sung vị trí giả để làm bằng khối lượng.',refs:['F135','F40']},
 {id:'F-MOD-02',text:'Cao độ trần, BOD, nhánh ống nối đầu phun, lỗ xuyên và kích thước thân máy còn biểu diễn. BOD ghi theo mặt bằng được giữ riêng, chưa tự coi là cao độ tuyệt đối.',refs:['F61','F116','F120']},
 {id:'F-MOD-03',text:'Có14 khoang W-PCCC kế thừa theo Q2.5, cần ánh xạ riêng với bể CC15; không cộng hoặc sửa các khoang đó từ nguyên lý. Bể 342 m³ giai đoạn 1 + 54 m³ giai đoạn 2: chưa có đủ mặt cắt/vị trí khoang trong bộ PCCC để chốt thể tích hữu dụng và cao độ. Khối bể ký hiệu không dùng cho quét va chạm.',refs:['F59','F64']},
 {id:'F-MOD-04',text:'Cáp báo cháy/EXIT là quan hệ tuyến biểu diễn, không thay circuit, địa chỉ loop hoặc ma trận liên động. MIO40 FIRE PUMP chỉ giám sát 4 đầu vào.',refs:['F40','F98']},
 {id:'F-MOD-05',text:'Quạt mới giữ vùng tum/mái HK14/15; vị trí thân và đường nối được phối hợp với bồn/dàn nóng V16. Khoảng bảo trì và khoảng đầu xả–cửa thu cần tiếp tục kiểm tra theo model thiết bị.',refs:['F114','F115','F120']}
 ]
};
