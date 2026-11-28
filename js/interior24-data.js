/* V24: authored arrangements traced from KT7001–7005; metres, X/Z floor axes. */
(function(){'use strict';
const rooms=[],layouts=[],reviews=[];
function R(lv,key,name,b,type,doors=null,extra={}){const r={level:lv,id:'I24-'+lv+'-'+key,name,bounds:b,type,doors:doors||[['S',(b[0]+b[2])/2]],source:'KT '+(lv===0?'7001':lv===1?'7002':lv<=5?'7003':lv<=9?'7004':'7005'),...extra};rooms.push(r);return r;}
function I(r,kind,x,z,yaw=0,p={}){const a={id:r.id+'-F'+layouts.filter(v=>v.room===r.id).length,level:r.level,room:r.id,kind,x,z,yaw,source:r.source,...p};layouts.push(a);return a;}
function desk(r,x,z,yaw=0,visitors=2){I(r,'desk',x,z,yaw,{visitors});}
function sofa(r,x,z,yaw=0,size=2.1){I(r,'sofa',x,z,yaw,{size});}
function sitting(r,x,z,yaw=0){sofa(r,x,z-1.3,yaw);sofa(r,x,z+1.3,yaw+Math.PI);I(r,'coffee',x,z,yaw,{w:1.25,d:.65});}
function meeting(r,x,z,seats=12,w=1.5,d=5.8,yaw=0){I(r,'meeting',x,z,yaw,{seats,w,d});}
function beds(r,points){for(const [x,z,yaw=0]of points)I(r,'bed',x,z,yaw,{w:1.0,d:2.0});}
// Basement: the core stores/plant rooms are no longer furnished as repeated upstairs WC.
R(0,'STORE-A','Kho chứa đồ không cháy',[.15,17.6,2.9,21.5],'store',[['S',1.4]]);
R(0,'STORE-B','Kho chứa đồ khó cháy',[3.0,17.6,5.55,21.5],'store',[['S',4.25]]);
R(0,'ELEC','Phòng kỹ thuật điện hầm',[5.8,17.6,8.1,21.5],'technical',[['S',6.9]]);
R(0,'PRESSURE','Phòng máy tạo áp',[8.3,17.1,10.75,21.5],'technical',[['S',9.5]]);
R(0,'VEST','Phòng đệm hầm',[10.95,11.9,13.2,16.6],'technical',[['N',12.0]]);
R(0,'PUMP-SH','Phòng bơm sinh hoạt',[16.5,-4.7,21.8,-.05],'technical',[['S',19.2]],{height:2.0,plantEnvelope:true});
R(0,'PUMP-F','Phòng bơm PCCC',[21.9,-4.7,27.4,-.05],'technical',[['S',22.5]],{height:2.0,plantEnvelope:true});
for(const r of rooms.filter(r=>r.level===0&&r.type==='store'))for(const z of [18.6,20.4])I(r,'shelf',(r.bounds[0]+r.bounds[2])/2,z,0,{w:1.9,d:.45,h:1.65,books:false});
// T1: reception desk, ceremonial seating, control room, diesel / generator zone.
let r=R(1,'LOBBY','Đại sảnh',[.1,.1,13.4,11.7],'lobby',[['S',6.6],['W',4.8],['E',4.6],['E',10.2]],{openSides:['S']});I(r,'reception',5.9,2.0,0,{w:4.8,d:1.05});for(const x of [4.6,5.9,7.2])I(r,'chair',x,1.05,0,{office:true});
r=R(1,'CEREMONIAL','Phòng khánh tiết',[13.4,.1,23.5,9.3],'lounge',[['W',4.6]]);for(const x of [15.3,17.2,19.1,21.0])I(r,'armchair',x,1.4,0);for(const z of [3.5,5.2,6.9])I(r,'armchair',22.1,z,-Math.PI/2);I(r,'coffee',18.7,4.3,0,{w:2.6,d:1.0});
r=R(1,'CONTROL','Phòng vận hành tòa nhà · Trực PCCC',[15.35,11.85,23.5,16.65],'office',[['W',14.0]]);for(const x of [17.2,19.4,21.6])desk(r,x,14.0,Math.PI,0);I(r,'controlWall',19.4,12.05,0,{w:6.4});
R(1,'ESCAPE','Hành lang thoát hiểm',[13.5,16.7,23.5,18.5],'circulation',[['N',14.4,1.7,true],['W',17.6],['E',17.6],['S',14.4],['S',18.8]]);
R(1,'OIL','Phòng bồn dầu',[13.5,18.5,15.25,22.05],'technical',[['N',14.4]]);
R(1,'GEN','Phòng máy phát điện',[15.25,18.5,23.5,22.05],'technical',[['N',18.8]]);
// T2: tradition exhibition and training benches; late V16 partitions retained for rear rooms.
r=R(2,'TRADITION','Phòng truyền thống',[.1,-1.6,13.25,9.3],'exhibition');I(r,'displayIsland',6.5,3.8,0,{w:4.6,d:3.0});for(const x of [1.4,4.2,7.3,10.4])I(r,'displayCabinet',x,-.6,0,{w:2.4});for(const z of [2.2,5.3,7.6])I(r,'displayCabinet',12.6,z,Math.PI/2,{w:2.2});
r=R(2,'TRAINING','Phòng đào tạo',[13.4,-1.6,23.5,9.3],'training');for(const z of [.2,1.95,3.7,5.45,7.2])for(const x of [15.0,18.2,21.4])I(r,'trainingBench',x,z,Math.PI,{w:2.3,seats:2});I(r,'board',18.5,-1.35,0,{w:4.2});
r=R(2,'MED','Y tế',[15.35,11.85,18.5,16.7],'medical',[['N',16.1]],{deferred:true});I(r,'examBed',17.3,15.5,0);desk(r,16.35,13.75,0,0);
r=R(2,'SERVER','Máy chủ',[13.55,17.0,18.5,22.0],'technical',[['N',14.5]],{deferred:true});
r=R(2,'PARTY','Đảng đoàn',[18.75,11.85,23.4,22.05],'meeting',[['N',20.0]],{deferred:true});meeting(r,21.1,17.0,10,1.25,4.6);
// T3: laboratory / future-project storage / library use cabinets and shelves, not office desk grids.
r=R(3,'LAB','Phòng chứa thiết bị thí nghiệm',[.1,-1.6,13.25,9.3],'laboratory');for(const x of [2.2,6.6,11])for(const z of [.2,3.2,6.2])I(r,'labCabinet',x,z,0,{w:1.5,d:2.15,h:1.85});
r=R(3,'FUTURE','Phòng lưu trữ các dự án tương lai',[13.4,-1.6,23.5,9.3],'store');for(const x of [15.0,18.5,22])for(const z of [.2,3.2,6.2])I(r,'shelf',x,z,0,{w:1.4,d:2.15,h:1.85,books:false});
r=R(3,'LIBRARY','Phòng thư viện',[13.5,11.85,23.5,22.05],'library',[['N',18.0]]);for(const x of [15.1,18.5,21.9])for(const z of [13.8,16.7,19.9])I(r,'shelf',x,z,0,{w:1.4,d:2.3,h:1.85,books:true});
// T4–T5 repeat the source's guest/rest arrangement, including a separate women's rest room.
for(const lv of [4,5]){
 let a=R(lv,'REST1A','Phòng nghỉ nhân viên 1A',[.1,-1.6,4.5,2.9],'bed',[['S',1.1]]);beds(a,[[1.6,.3],[3.4,.3]]);
 a=R(lv,'REST1B','Phòng nghỉ nhân viên 1B',[4.5,-1.6,8.9,2.9],'bed',[['S',7.7]]);beds(a,[[5.6,.3],[7.8,.3]]);
 a=R(lv,'LIVING1','Phòng sinh hoạt chung 1',[.1,2.9,8.9,9.3],'lounge',[['S',6.5]]);sitting(a,3.4,6.0);meeting(a,7.1,6.1,4,1.0,1.5);
 a=R(lv,'WOMEN','Phòng nghỉ nhân viên nữ',[8.9,-1.6,13.4,9.3],'bed',[['S',11.2]]);beds(a,[[9.9,.3],[11.7,.3],[9.9,5.0],[11.7,5.0]]);
 a=R(lv,'REST2A','Phòng nghỉ nhân viên 2A',[13.4,-1.6,18.4,2.9],'bed',[['S',14.6]]);beds(a,[[14.7,.3],[17.1,.3]]);
 a=R(lv,'REST2B','Phòng nghỉ nhân viên 2B',[18.4,-1.6,23.5,2.9],'bed',[['S',22.2]]);beds(a,[[19.7,.3],[22.2,.3]]);
 a=R(lv,'LIVING2','Phòng sinh hoạt chung 2',[13.4,2.9,23.5,9.3],'lounge',[['S',18.4]]);sitting(a,16.1,6.0);meeting(a,21.0,6.1,4,1.05,1.6);
 a=R(lv,'LIVING3','Phòng sinh hoạt chung 3',[13.5,11.85,23.5,22.05],'meeting',[['N',18.4]]);meeting(a,18.5,14.1,14,1.4,7.0,Math.PI/2);sitting(a,16.1,19.3);sitting(a,21.0,19.3);
}
// T6: six dining groups, a kitchen, food store and three table-tennis tables.
r=R(6,'DINING','Nhà ăn',[.1,-1.6,18.65,9.3],'dining',[['S',5.4],['S',13.4]]);for(const x of [3.0,9.0,15.4])for(const z of [1.1,6.0])meeting(r,x,z,6,1.25,2.5);
r=R(6,'KITCHEN','Bếp',[18.65,-1.6,23.5,6.1],'kitchen',[['W',4.7]]);I(r,'kitchenCounter',22.9,3.6,0,{w:.7,d:4.4});I(r,'kitchenIsland',20.7,2.3,0,{w:.8,d:2.8});
r=R(6,'FOOD','Kho thực phẩm',[18.65,6.1,23.5,9.3],'store',[['S',21.1]]);I(r,'shelf',21.1,7.0,0,{w:3.8,d:.55,h:1.7,books:false});
r=R(6,'SPORT','Không gian thể thao giữa giờ',[13.5,11.85,23.5,22.05],'gym',[['N',18.5]]);for(const x of [15.2,18.5,21.8]){I(r,'pingpong',x,19.0,0);I(r,'benchSeat',x,13.4,0,{w:2.1});}
// T7 office islands and the meeting room, with a single L-shaped KHVT room.
r=R(7,'CHIEF1','Phòng trưởng phòng 1',[.1,-1.6,6.8,3.3],'office',[['S',5.9]]);desk(r,3.1,.4,0,2);
r=R(7,'LDTL','Bộ phận LĐTL',[6.8,-1.6,13.4,3.3],'office',[['S',8.0]]);I(r,'workBench',10.1,.5,0,{w:3.9,d:1.45,seats:6});
r=R(7,'ADMIN','Phòng Hành chính và Lao động',[.1,3.3,13.4,9.3],'office',[['S',3.0],['S',10.5]]);for(const x of [2.3,6.7,11.1])I(r,'workBench',x,6.2,0,{w:1.5,d:2.65,seats:6});
r=R(7,'CHIEF2','Phòng trưởng phòng 2',[13.4,-1.6,17.6,3.3],'office',[['E',2.1]]);desk(r,15.5,.4,0,2);
r=R(7,'PLANNING','Phòng Kế hoạch và Vật tư',[13.4,-1.6,23.5,9.3],'office',[['S',20.4]],{cells:[[17.6,-1.6,23.5,3.3],[13.4,3.3,23.5,9.3]]});for(const [x,z]of [[20.6,.5],[15.9,6.4],[21.0,6.4]])I(r,'workBench',x,z,0,{w:1.5,d:2.55,seats:4});
// T8: workshop and operations bench groups, server room and technical offices.
r=R(8,'REPAIR','Phân xưởng Sửa chữa',[.1,-1.6,5.7,9.3],'office',[['S',2.9]]);for(const z of [1.1,6.1])I(r,'workBench',2.85,z,0,{w:1.5,d:2.8,seats:6});
r=R(8,'ELECTRIC','Tổ trưởng điện',[5.7,-1.6,13.4,3.3],'office',[['W',2.1]]);I(r,'workBench',9.5,.5,Math.PI/2,{w:1.5,d:5.0,seats:6});
r=R(8,'OPERATION','Phân xưởng Vận hành',[5.7,3.3,13.4,9.3],'office',[['S',9.5]]);for(const x of [7.8,11.2])I(r,'workBench',x,6.3,0,{w:1.5,d:2.65,seats:6});
r=R(8,'SERVER','Phòng máy chủ',[13.4,-1.6,18.2,1.7],'technical',[['S',17.1]]);for(const x of [14.2,15.6,17.0])I(r,'serverRack',x,-.3,0,{w:.7,d:.8,h:1.9});
r=R(8,'CHIEF3','Phòng trưởng phòng 3',[18.2,-1.6,23.5,1.7],'office',[['S',19.2]]);desk(r,21.0,-.3,0,1);
r=R(8,'SAFETY','Phòng Kỹ thuật và An toàn',[13.4,1.7,23.5,9.3],'office',[['S',18.4]]);for(const x of [15.8,20.7])I(r,'workBench',x,5.8,0,{w:1.5,d:3.2,seats:6});
// T9: cashier, chief accountant, finance, project management; BKS is split into two rooms.
r=R(9,'CASH','Phòng thủ quỹ',[.1,-1.6,4.3,1.4],'office',[['E',.4]]);desk(r,2.1,-.25,0,0);
r=R(9,'ACCOUNTANT','Phòng Kế toán trưởng',[.1,1.4,4.3,9.3],'office',[['S',2.2]]);desk(r,2.15,4.2,0,2);sofa(r,2.1,7.4,Math.PI,1.5);
r=R(9,'FINANCE','Phòng Tài chính Kế toán',[4.3,-1.6,13.4,9.3],'office',[['S',8.8]]);for(const x of [6.75,10.8])for(const z of [1.2,6.1])I(r,'workBench',x,z,0,{w:1.5,d:2.6,seats:6});
r=R(9,'PROJECT','Phòng Xây dựng và QLDA',[13.4,-1.6,23.5,9.3],'office',[['S',18.4]]);for(const x of [15.8,21])for(const z of [1.2,6.1])I(r,'workBench',x,z,0,{w:1.5,d:2.6,seats:6});
r=R(9,'BKS-MEMBER','Phòng thành viên Ban kiểm soát',[13.5,15.1,18.5,22.05],'office',[['N',16]]);desk(r,15.8,18.6,Math.PI/2,2);
r=R(9,'BKS-CHIEF','Phòng trưởng Ban kiểm soát',[18.5,15.1,23.5,22.05],'office',[['N',21]]);desk(r,21,19.4,0,2);sofa(r,22.7,16.8,-Math.PI/2,2.1);I(r,'coffee',21.35,16.8,0,{w:1.15,d:.6});
// Executive levels: one executive desk per office, guest seating and distinct private rest rooms.
function executive(lv,key,name,b,bed,deskAt,sofaAt){const main=R(lv,key,name,b,'office',[['S',(b[0]+b[2])/2]],{cells:[[b[0],bed[3],b[2],b[3]]]});desk(main,...deskAt);if(sofaAt){const [sx,sz]=sofaAt;I(main,'armchair',sx-.65,sz,Math.PI);I(main,'armchair',sx+.65,sz,Math.PI);I(main,'coffee',sx,sz-.8,0,{w:1.1,d:.55});}const br=R(lv,key+'-REST','Phòng nghỉ · '+name.replace(/^Phòng /,''),bed,'bed',[['S',bed[0]+.65]]);beds(br,[[(bed[0]+bed[2])/2,bed[1]+1.25]]);return main;}
executive(10,'DG1','Phòng Phó Tổng giám đốc 1',[.1,-1.6,7.1,9.3],[2.65,-1.5,7.1,1.4],[3.6,4.3,0,2],[2.2,7.2]);
executive(10,'DG2','Phòng Phó Tổng giám đốc 2',[7.1,-1.6,13.4,9.3],[7.1,-1.5,11.15,1.45],[10.2,4.3,0,2],[9.3,7.2]);
r=executive(10,'DG','Phòng Tổng giám đốc',[13.4,-1.6,23.5,9.3],[17.65,-1.5,23.5,1.65],[21.1,5.2,Math.PI/2,2],null);sofa(r,14.5,4.0,Math.PI/2,2.8);sofa(r,16,2.8,0,1.7);meeting(r,16.4,7.7,6,1.05,2.9,Math.PI/2);
executive(11,'CHAIR','Phòng Chủ tịch HĐQT',[.1,-1.6,7.0,9.3],[2.65,-1.5,7.0,1.4],[4.1,4.7,Math.PI/2,2],[2.4,7.2]);
executive(11,'BOARD1','Phòng HĐQT 1',[7.0,-1.6,12.6,9.3],[7.0,-1.5,11.15,1.45],[9.5,5.1,0,2],[9.5,8.1]);
executive(11,'BOARD2','Phòng HĐQT 2',[12.6,-1.6,18.0,9.3],[15.2,-1.5,18.0,3.1],[15.3,5.8,0,2],null);
executive(11,'BOARD3','Phòng HĐQT 3',[18.0,-1.6,23.5,9.3],[18.0,-1.5,21.3,2.3],[20.8,5.5,0,2],null);
r=R(11,'SECRETARY','Phòng thư ký',[13.5,15.1,18.5,22.05],'office',[['N',16]]);desk(r,16.1,18.7,Math.PI/2,1);
r=R(11,'MEETING','Phòng họp HĐQT',[18.5,15.1,23.5,22.05],'meeting',[['N',21]]);meeting(r,21,18.5,10,1.6,4.7);
// Rear service, break areas and meeting rooms on 7–11.
for(const lv of [7,8,9,10,11]){
 R(lv,'SERVICE','Phòng phục vụ',[13.4,11.9,15.35,14.75],'technical',[['E',12.8]],{waterHost:true});
 R(lv,'BREAK','Không gian giải lao',[15.35,11.85,23.5,15.1],'circulation',[['N',18.7],...([9,11].includes(lv)?[['S',16],['S',21]]:[['S',18.5]])]);
 if([7,10].includes(lv)){r=R(lv,'MEETING','Phòng họp',[13.5,15.1,23.5,22.05],'meeting',[['N',18.5]]);meeting(r,18.5,18.6,20,1.65,7.0,Math.PI/2);}
 if(lv===8){r=R(lv,'DVKT','Phòng TTBTTĐ và DVKT',[13.5,15.1,23.5,22.05],'office',[['N',18.5]]);for(const x of [15.8,20.9])I(r,'workBench',x,18.7,0,{w:1.5,d:3.0,seats:6});}
}
// T12: guest lounge, separate support rooms, stepped stage and two 84-seat blocks.
r=R(12,'GUEST','Phòng khách',[.1,-1.6,9.6,3.4],'lounge',[['S',5.3]]);for(const x of [1.7,3.3,4.9,6.5,8.1])I(r,'armchair',x,.8,0);I(r,'coffee',4.9,2.15,0,{w:3.6,d:.65});
R(12,'SERVICE','Phòng phục vụ',[9.6,-1.6,11.4,3.4],'technical',[['S',10.5]]);
R(12,'BACKSTAGE','Phòng kỹ thuật sân khấu · Hậu cần',[11.4,-1.6,13.4,3.4],'technical',[['S',12.4]]);
R(12,'FOYER','Sảnh giải lao',[.1,3.4,13.4,11.7],'circulation',[['E',6.5],['S',6.6]]);
r=R(12,'AUDITORIUM','Phòng hội nghị · 168 chỗ',[13.4,-1.6,23.5,22.05],'hall',[['W',5.8],['W',10.1],['W',15.0]]);I(r,'stage',18.45,.6,0,{w:9.0,d:4.2});for(let row=0;row<14;row++)for(const base of [14.6,19.1])for(let seat=0;seat<6;seat++)I(r,'auditoriumChair',base+seat*.55,5.0+row*1.08,Math.PI);
// Roof technical spaces: low enclosures retain the model's existing +44.90 roof boundary.
R(13,'TECH','Phòng kỹ thuật mái',[.2,17.4,5.55,22.0],'technical',[['E',20.5]],{height:1.6});
R(13,'ELEC','Phòng kỹ thuật điện tum',[8.3,17.4,10.75,22.0],'technical',[['W',20.0]],{height:1.6});
for(let lv=0;lv<14;lv++)reviews.push({level:lv,source:'KT '+(lv===0?'7001':lv===1?'7002':lv<=5?'7003':lv<=9?'7004':'7005'),rooms:rooms.filter(r=>r.level===lv).length,description:['Hầm: giữ vùng xe và thiết bị kỹ thuật; kho / phòng đệm tách riêng.','Lễ tân, khánh tiết, vận hành và máy phát.','Trưng bày, dãy bàn đào tạo, y tế / máy chủ / Đảng đoàn.','Tủ thí nghiệm và kệ lưu trữ / thư viện.','Giường nghỉ, sofa và bàn họp theo từng khu.','Giường nghỉ, sofa và bàn họp theo từng khu.','Sáu nhóm bàn ăn, bếp, kho thực phẩm và ba bàn thể thao.','Bàn làm việc theo cụm và phòng trưởng phòng.','Bàn tổ / phân xưởng, phòng máy chủ và kỹ thuật.','Tài chính / QLDA; Ban kiểm soát chia hai phòng.','Phòng lãnh đạo có bàn, tiếp khách, nghỉ và WC riêng.','HĐQT / thư ký / họp và các phòng nghỉ riêng.','Sảnh, khách, hậu cần; sân khấu và hai khối ghế 168 chỗ.','Phòng kỹ thuật và thiết bị mái; không thêm nội thất văn phòng.'][lv]});
window.AVC_INTERIOR24_DATA={rooms,layouts,reviews,method:'Bố cục, loại đồ và vị trí theo phối cảnh 7001–7005; XY quy đổi theo trục mặt bằng 1010–1017. Chi tiết sản phẩm, vật liệu và kích thước đồ là biểu diễn khi hồ sơ không ghi.'};
})();
