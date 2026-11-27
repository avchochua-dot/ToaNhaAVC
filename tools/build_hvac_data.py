"""Editable, scan-digitized HVAC inventory. Regenerates js/hvac-data.js (no build at runtime)."""
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[1]
D={'version':'V16','sourcePages':48,'drawingCount':41,'units':'m','coordinateSystem':'X: 1–5; Y: absolute elevation; Z: A–C','geometryStatus':'XY số hóa từ scan; thân và nozzle biểu diễn; cao độ tuyến cần phối hợp.','ceilings':{'1':3.0,'2':2.7,'3':2.7,'4':2.7,'5':2.7,'6':2.7,'7':2.7,'8':2.7,'9':2.7,'10':2.7,'11':2.7,'12':3.3},'equipment':[]}
# capacity, type, x, z, room, yaw(deg), supply terminals: 600/450 diffuser or 1200/1400/800 slot.
def add(lv,cap,kind,x,z,room,term=(),yaw=0,system=None):
 n=1+sum(r['level']==lv for r in D['equipment'])
 groups={1:'T1+2',2:'T1+2',3:'T3+4',4:'T3+4',5:'T5+6',6:'T5+6',7:'T7+8',8:'T7+8',9:'T9+10',10:'T9+10',11:'T11',12:'T12'}
 D['equipment'].append({'id':f'H-IDU-T{lv:02}-{n:02}','sourceTag':f'IDU-T{lv}' if lv not in [4,5] else 'IDU-T4,5','level':lv,'capacityKW':cap,'type':kind,'xz':[x,z],'room':room,'yawDegrees':yaw,'terminals':list(term),'system':system or groups[lv],'refs':[f'H{20 if lv==1 else 21 if lv in [2,3] else 22 if lv in [4,5,6] else 23 if lv in [7,8] else 24 if lv in [9,10] else 25}',f'H{38 if lv==1 else 39 if lv in [2,3] else 40 if lv in [4,5,6] else 41 if lv in [7,8] else 42 if lv in [9,10] else 43}','H17','H46','H48']})
add(1,16,'ducted',4.3,6.3,'Đại sảnh',[1200,1200],90)
add(1,16,'ducted',9.1,6.3,'Đại sảnh',[1200,1200],90)
add(1,9,'ducted',19.0,2.2,'Khánh tiết',[450,450])
add(1,9,'ducted',18.0,7.1,'Khánh tiết',[450,450])
add(1,9,'ducted',7.65,14.4,'Sảnh thang',[1400],90)
add(1,14,'cassette',19.0,13.8,'Vận hành tòa nhà / trực chống cháy')
add(2,16,'ducted',3.8,4.4,'Truyền thống',[600,600],90)
add(2,16,'ducted',10.1,4.4,'Truyền thống',[600,600],90)
add(2,11.2,'ducted',18.7,2.4,'Đào tạo',[600,600])
add(2,11.2,'ducted',18.7,6.4,'Đào tạo',[600,600])
add(2,16,'ducted',21.0,17.8,'Đảng đoàn',[1200,1200],90)
add(2,2.8,'wall',16.9,11.85,'Y tế',[],0)
add(2,14,'wall',18.45,17.5,'Máy chủ · máy thuộc VRF',[],-90)
add(2,14,'wall',18.45,20.0,'Máy chủ · máy độc lập',[],-90,'T2')
for x in [3.8,10.1]: add(3,16,'ducted',x,4.4,'Thí nghiệm thiết bị điện',[600,600],90)
for z in [1.8,6.9]: add(3,11.2,'ducted',18.7,z,'Dự phòng các dự án',[600,600])
for z in [14.5,19.4]: add(3,11.2,'ducted',18.7,z,'Thư viện',[600,600])
for lv in [4,5]:
 for x,room in [(1.5,'Nghỉ nhân viên 1A'),(6.8,'Nghỉ nhân viên 1B'),(16.0,'Nghỉ nhân viên 2A'),(22.0,'Nghỉ nhân viên 2B')]:add(lv,5.6,'wall',x,2.8,room,[],180)
 add(lv,11.2,'ducted',4.4,5.4,'Sinh hoạt chung 1',[600,600])
 add(lv,11.2,'ducted',11.1,5.9,'Nghỉ nhân viên trung tâm',[1200,1200],90)
 add(lv,11.2,'ducted',18.1,5.4,'Sinh hoạt chung 2',[600,600])
 for z in [15.1,20.0]:add(lv,11.2,'ducted',18.1,z,'Sinh hoạt chung 3',[1200,1200])
for x in [4.4,10.7,17.3]:add(6,16,'ducted',x,5.6,'Khu vực ăn uống',[600,600],90)
for x in [16.4,20.8]:add(6,14,'cassette',x,17.1,'Thể thao giữa giờ')
add(7,9,'ducted',4.8,1.2,'Trưởng phòng 1',[450,450])
add(7,5.6,'ducted',10.8,1.0,'Bộ phận LĐTL',[450],90)
add(7,5.6,'ducted',15.7,1.2,'Trưởng phòng 2',[450])
add(7,16,'ducted',6.6,6.7,'Hành chính và lao động',[600,600])
add(7,9,'ducted',20.4,2.8,'Kế hoạch và vật tư 1',[450,450])
add(7,9,'ducted',15.8,6.6,'Kế hoạch và vật tư 2',[600,600])
for x in [15.7,21.0]:add(7,9,'ducted',x,17.8,'Phòng họp',[450,450])
add(8,14,'ducted',3.2,5.4,'PX sửa chữa',[600,600],90)
add(8,7.1,'ducted',9.0,1.7,'Tổ trưởng điện',[600],90)
add(8,7.1,'ducted',9.0,6.3,'PX vận hành',[600],90)
add(8,11.2,'wall',17.9,.0,'Máy chủ · máy thuộc VRF',[],-90)
add(8,11.2,'wall',15.0,1.8,'Máy chủ · máy độc lập',[],180,'T8')
add(8,4.5,'ducted',20.9,.9,'Trưởng phòng 3',[450],90)
add(8,16,'ducted',19.4,5.5,'Kỹ thuật và an toàn',[600,600])
add(8,16,'ducted',18.7,17.0,'TTBTTĐ và DVKT',[600,600])
add(9,3.6,'ducted',2.8,-.3,'Thủ quỹ',[800])
add(9,7.1,'ducted',3.4,6.2,'Kế toán trưởng',[600])
add(9,11.2,'ducted',9.4,2.6,'Tài chính kế toán 1',[600,600])
add(9,11.2,'ducted',9.4,7.1,'Tài chính kế toán 2',[600,600])
add(9,11.2,'ducted',18.3,2.6,'Xây dựng và QLDA 1',[600,600])
add(9,14,'ducted',18.3,7.1,'Xây dựng và QLDA 2',[600,600])
add(9,7.1,'ducted',16.0,17.0,'Thành viên ban kiểm soát',[600],90)
add(9,7.1,'ducted',21.2,17.0,'Trưởng phòng ban kiểm soát',[600],90)
add(10,3.6,'wall',7.1,.7,'Nghỉ Phó TGĐ 1',[],90)
add(10,3.6,'wall',14.4,.7,'Nghỉ Phó TGĐ 2',[],90)
add(10,3.6,'wall',17.5,.7,'Nghỉ TGĐ',[],-90)
add(10,11.2,'ducted',4.6,6.0,'Phó TGĐ 1',[1200,1200],90)
add(10,11.2,'ducted',11.0,6.0,'Phó TGĐ 2',[1200,1200],90)
add(10,16,'ducted',20.0,6.0,'Tổng giám đốc',[1200,1200],90)
for x in [15.3,20.6]:add(10,9,'ducted',x,17.2,'Phòng họp',[450,450])
for x,room,yaw in [(3.0,'Nghỉ Chủ tịch HĐQT',-90),(7.0,'Nghỉ HĐQT 1',-90),(12.7,'Nghỉ HĐQT 2',-90),(18.1,'Nghỉ HĐQT 3',-90)]:add(11,3.6,'wall',x,.5,room,[],yaw)
add(11,11.2,'ducted',3.8,6.1,'Chủ tịch HĐQT',[1400,1400],90)
add(11,9,'ducted',9.6,6.1,'Thành viên HĐQT 1',[1200],90)
add(11,7.1,'ducted',15.3,6.1,'Thành viên HĐQT 2',[1200],90)
add(11,9,'ducted',20.9,6.1,'Thành viên HĐQT 3',[1200],90)
add(11,5.6,'ducted',16.1,19.1,'Thư ký',[600],90)
add(11,9,'ducted',20.5,17.9,'Phòng họp',[450,450],90)
for x in [4.4,9.8]:add(12,7.1,'ducted',x,1.7,'Phòng khách',[1200])
for x in [3.6,11.0]:add(12,11.2,'ducted',x,7.6,'Sảnh giải lao',[1200,1200])
for x,z in [(19.2,2.8),(16.2,8.2),(21.6,8.2),(16.2,14.6),(21.6,14.6),(16.2,20.4),(21.6,20.4)]:add(12,14,'ducted',x,z,'Hội nghị',[1200,1200])
D['outdoorGroups']=[{'key':k,'sourceTag':'ODU-'+k,'capacityKW':cap,'xz':xz,'size':size,'kind':kind,'refs':['H6','H9','H34','H44','H48']} for k,cap,xz,size,kind in [('T1+2',165,[8.65,18.4],[5.3,1.9,.95],'vrf'),('T3+4',158,[8.35,20.0],[4.75,1.9,1.0],'vrf'),('T5+6',138,[4.5,18.4],[2.5,1.9,.95],'vrf'),('T7+8',151,[.8,19.9],[1.15,1.9,4.1],'vrf'),('T9+10',141,[3.05,20.55],[2.2,1.9,2.85],'vrf'),('T11',68,[12.05,20.0],[2.15,1.9,1.0],'vrf'),('T12',138,[6.4,21.55],[3.7,1.9,1.0],'vrf'),('T8',11.2,[12.8,21.8],[.85,.95,.36],'split'),('T2',14,[12.8,22.8],[.9,1.1,.36],'split')]]
# V16: rooftop grouping digitized against H44 axes 1–4/B–C; W16 tank reserve unchanged.
for group in D['outdoorGroups']:
 group['serviceSide']=1 if group['key'] in ['T7+8','T11'] else -1
 group['layoutSource']='H44' if group['key']!='T2' else 'H39'
 group['sizeStatus']='Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng'
D['roofCoordination']={'version':'V16','sourceRefs':['W16','H44','H47'],'waterTankCentresUnchanged':[[5.3,14.7],[5.3,16.7]],'correctedGroup':'T5+6','originalCentre':[4.8,16.5],'newCentre':[4.5,18.4],'notice':'Sửa định vị mô hình theo vùng nguồn. Khoảng bảo trì / gió nóng cần model thiết bị và bản vẽ phối hợp.'}
D['freshFans']=[{'level':lv,'flowM3H':flow,'pressurePa':200,'voltage':'220 V/1P/50 Hz','sourceTag':f'FAF-{lv}F-01' if lv not in [4,5] else 'FAF-4,5F-01','louver':list(size)} for lv,flow,size in [(1,850,(.7,.25)),(2,1800,(1.3,.4)),(3,1900,(1.3,.4)),(4,1100,(.9,.25)),(5,1100,(.9,.25)),(6,1100,(.9,.25)),(7,1250,(1,.25)),(8,950,(.8,.25)),(9,1250,(1,.25)),(10,800,(.7,.25)),(11,800,(.7,.25)),(12,2500,(1.2,.4))]]
D['condensateStacks']=[{'key':'A1','caption':'A/1-2','xz':[.65,-1.32],'bottomLevel':2,'bottomOffset':-.25,'diameterOuter':.042},{'key':'A5','caption':'A/4-5','xz':[23.0,-1.32],'bottomLevel':2,'bottomOffset':-.25,'diameterOuter':.042},{'key':'B4','caption':'B/4-5','xz':[13.75,11.15],'bottomLevel':1,'bottomOffset':-.25,'diameterOuter':.042}]
D['sourceQuantities']={'indoorTotal':96,'indoorByType':{'ducted':73,'wall':20,'cassette':3},'indoorByFloor':[6,8,6,9,9,5,8,8,8,8,10,11],'outdoorGroups':9,'unlocatedFans':{'sourceTag':'FAF-1F-12F','flowM3H':550,'voltage':'220 V/1P/50 Hz','quantity':35,'status':'Chưa phân bổ đủ vị trí / chưa xác nhận vai trò','refs':['H48']},'gasPipeLengths':[{'diameterMM':d,'thicknessMM':t,'lengthM':l} for d,t,l in [(6.4,.81,125.6),(9.5,.81,669.2),(12.7,.81,218.3),(15.9,1.02,563.6),(19.1,1.07,442.5),(22.2,1.14,208.9),(28.6,1.27,222.5),(34.9,1.4,181.6),(41.3,1.41,259.9)]],'condensateLengths':[{'outsideDiameterMM':d,'sourceValue':v,'sourceUnit':'mm','normalizedLengthM':None} for d,v in [(27,202),(34,725),(42,198)]],'branchKitsByFloor':[5,7,5,9,8,5,7,7,7,8,9,11,7],'plenumByCapacity':{'16':14,'14':9,'11.2':24,'9':13,'7.1':8,'5.6':3,'4.5':1,'3.6':1},'flexLengthsM':{'bare':{'100':15.27,'150':20.21,'200':60.92,'250':5.03},'insulated':{'200':2.68,'250':356.83,'300':112.86,'350':121.83}},'sourceRef':'H48'}
D['issues']=[
 {'id':'H-RFI-01','title':'ODU-T9+10: 141 / 145,6 kW','text':'Gas, mặt bằng mái và thống kê ghi 141 kW; bảng điện tum H-0007 ghi phụ tải lạnh 145,6 kW, công suất điện 45,89 kW. Mô hình giữ 141 kW và cả giá trị bảng điện để đối chiếu.','refs':['H6','H12','H44','H48']},
 {'id':'H-RFI-02','title':'Mã EAF-B1-01 bị lặp','text':'Cùng mã cho quạt 550 và 25.000 m³/h. Mô hình tách mã nội bộ theo vị trí, giữ nguyên nhãn nguồn.','refs':['H19','H48']},
 {'id':'H-RFI-03','title':'35 quạt 550 m³/h chưa định vị đủ','text':'H-2003 ghi FAF-1F-12F, số lượng 35. Chưa tự phân bổ hoặc đổi thành EAF. Xem dòng chưa dựng trong bảng số lượng.','refs':['H48']},
 {'id':'H-RFI-04','title':'T2: công suất / mạch P10','text':'Hai máy 11,2 kW đào tạo khác dòng 14 kW trong bảng tủ; P10 có chỗ ghi dự phòng. Không tự sửa số liệu bảng điện.','refs':['H10','H21','H29','H39','H48']},
 {'id':'H-RFI-05','title':'T5: tên quạt trong bảng điện','text':'Bảng tủ tầng 5 còn ghi FAF-4F-01; mặt bằng dùng chung T4–5 và thống kê xác nhận hai quạt.','refs':['H12','H22','H48']},
 {'id':'H-RFI-06','title':'Nhánh nước ngưng ghi i=0,0%','text':'H-1004B tại phòng nghỉ phía trục 1 có nhãn 0,0%, khác ghi chú ≥1%. Tuyến biểu diễn dùng độ dốc 1% để xem, đánh dấu cần chốt, không thay nhãn nguồn.','refs':['H16','H40']},
 {'id':'H-RFI-07','title':'Chiều dài ngưng: tiêu đề ghi mm','text':'H-2003 ghi D ngoài 27/34/42, giá trị 202/725/198 nhưng tiêu đề chiều dài (mm). Chưa tự đổi thành m hoặc DN.','refs':['H48']},
 {'id':'H-RFI-08','title':'PN10 và CLASS 1','text':'Bảng khối lượng ghi uPVC PN10, chi tiết ghi CLASS 1. Cần xác nhận vật tư thực.','refs':['H47','H48']},
 {'id':'H-RFI-09','title':'Điểm đấu nước ngưng khác phạm vi chi tiết','text':'H-1018/H-1002B chỉ điểm về thoát mưa; H-2002 có chi tiết điển hình vào WC. Ba điểm cuối chỉ đặt đầu chờ tại vùng nguồn, chưa nối tùy ý vào trục V14 khi chưa chốt đầu nối.','refs':['H8','H36','H38','H47']},
 {'id':'H-RFI-10','title':'Mốc mái +44,850 / +44,900','text':'Mặt bằng ghi +44,850, mặt cắt ghi đỉnh mái tum +44,900. Mô hình dùng mặt đặt máy +44,850 và lưu riêng mốc đỉnh.','refs':['H35','H37','H44']},
 {'id':'H-RFI-11','title':'Số lõi điều khiển 0,75 mm²','text':'Mặt bằng có 2C×0,75; bảng thống kê ghi 3C×0,75. Không thay nhánh nguồn 2C×2,5+E2,5 bằng dây điều khiển.','refs':['H29','H30','H48']},
 {'id':'H-RFI-12','title':'Bảo ôn và máng ngoài trời','text':'Chi tiết ống gió ghi 15/12 mm; hình dàn giấu trần có lớp bảo ôn/tiêu âm 50 mm. Máng gas ngoài trời t=2 mm khác máng ELV t=1,2 mm. Chưa đồng nhất vật tư.','refs':['H46','H47','H48']},
 {'id':'H-RFI-13','title':'BOD / nozzle / lỗ xuyên cần phối hợp','text':'XY theo scan; cốt tim/đáy biểu diễn theo không gian trần, không là BOD đã được ghi đủ trên nguồn. Model hãng, bán kính phụ kiện, khoảng bảo trì và lỗ xuyên chưa chốt; quét chỉ bao hình.','refs':['H16','H17','H35','H36','H46','H47']},
 {'id':'H-RFI-14','title':'BMS chưa có bảng điểm HVAC chi tiết','text':'Giữ PC/hub/LAN và bus theo sơ đồ VRF. Chưa tạo địa chỉ BACnet, điểm điều khiển hoặc logic vận hành trực tiếp.','refs':['H7','H9']}
]
assert len(D['equipment'])==96
assert {k:sum(r['type']==k for r in D['equipment']) for k in ['ducted','wall','cassette']}==D['sourceQuantities']['indoorByType']
assert [sum(r['level']==lv for r in D['equipment']) for lv in range(1,13)]==D['sourceQuantities']['indoorByFloor']
(ROOT/'js/hvac-data.js').write_text('// HVAC source inventory, scan coordinates and unresolved source values.\nconst HVAC_DATA='+json.dumps(D,ensure_ascii=False,indent=2)+';\n')
print('HVAC inventory: 96 IDU = 73 ducted + 20 wall + 3 cassette; 9 outdoor groups.')
