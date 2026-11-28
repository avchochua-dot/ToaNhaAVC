/* V23: display names checked against KT 1010–1017. No fabricated room numbers. */
(function(){'use strict';
const aliases={
 'Y tế':'Phòng y tế','Máy chủ':'Phòng máy chờ','Đảng đoàn':'Phòng Đảng đoàn',
 'WC nam':'WC nam','WC nữ':'WC nữ','KT điện':'Phòng kỹ thuật điện','Phòng đệm':'Phòng đệm',
 'Đại sảnh':'Đại sảnh','Phòng khánh tiết':'Phòng khánh tiết','Vận hành tòa nhà':'Phòng vận hành tòa nhà · Trực điều khiển chống cháy','Hành lang thoát hiểm':'Hành lang thoát hiểm',
 'Phòng truyền thống':'Phòng truyền thống','Phòng đào tạo':'Phòng đào tạo','Phòng y tế':'Phòng y tế','Phòng đoàn Đảng':'Phòng Đảng đoàn',
 'Thí nghiệm thiết bị điện':'Phòng thí nghiệm thiết bị điện','Dự phòng dự án tương lai':'Phòng dự phòng cho dự án tương lai','Thư viện':'Phòng thư viện',
 'Nghỉ nhân viên 1':'Phòng nghỉ nhân viên 1','Nghỉ nhân viên 2':'Phòng nghỉ nhân viên 2','Phòng nghỉ ngắn':'Phòng nghỉ nhân viên nữ',
 'Sinh hoạt chung 1':'Phòng sinh hoạt chung 1','Sinh hoạt chung 2':'Phòng sinh hoạt chung 2','Sinh hoạt chung 3':'Phòng sinh hoạt chung 3',
 'Khu vực ăn uống':'Khu vực ăn uống tại chỗ của căn tin','Bếp':'Căn tin pha chế','Kho thực phẩm':'Phòng nghỉ nhân viên căn tin','Thể thao giải lao':'Không gian tập thể thao · Giải lao',
 'Trưởng phòng 1':'Phòng trưởng phòng 1','Bộ phận LĐTL':'Phòng bộ phận LĐTL','Hành chính và lao động':'Phòng Hành chính và Lao động','Trưởng phòng 2':'Phòng trưởng phòng 2','Kế hoạch và vật tư':'Phòng Kế hoạch và Vật tư','Phòng họp':'Phòng họp',
 'PX sửa chữa':'Phân xưởng Sửa chữa','Tổ trưởng điện':'Phòng tổ trưởng điện','PX vận hành':'Phân xưởng Vận hành','Phòng máy chủ':'Phòng máy chờ','Trưởng phòng 3':'Phòng trưởng phòng 3','Kỹ thuật và an toàn':'Phòng Kỹ thuật và An toàn','Trị thủy và ĐCKT':'Phòng TBTTĐ và DVKT',
 'Thủ quỹ':'Phòng thủ quỹ','Kế toán trưởng':'Phòng Kế toán trưởng','Tài chính kế toán':'Phòng Tài chính Kế toán','Xây dựng và QLDA':'Phòng Xây dựng và QLDA','Ban kiểm soát':'Ban kiểm soát',
 'Phó tổng giám đốc 1':'Phòng Phó Tổng giám đốc 1','Phó tổng giám đốc 2':'Phòng Phó Tổng giám đốc 2','Tổng giám đốc':'Phòng Tổng giám đốc',
 'Chủ tịch HĐQT':'Phòng Chủ tịch HĐQT','Thành viên HĐQT 1':'Phòng HĐQT 1','Thành viên HĐQT 2':'Phòng HĐQT 2','Thành viên HĐQT 3':'Phòng HĐQT 3',
 'Phòng khách':'Phòng khách','Phục vụ / kỹ thuật':'Phòng phục vụ · Hậu cần','Sảnh giải lao':'Sảnh giải lao','Hội nghị · 168 người':'Hội nghị · 168 người',
 'Kỹ thuật mái':'Phòng kỹ thuật','Kỹ thuật thang':'Phòng kỹ thuật thang'
};
const privateNames={'10-1':'WC Phó Tổng giám đốc 1','10-2A':'WC Phó Tổng giám đốc 2','10-2B':'WC Tổng giám đốc','11-1':'WC Chủ tịch HĐQT','11-2A':'WC HĐQT 1','11-2B':'WC HĐQT 2','11-3':'WC HĐQT 3'};
function source(level){const sheet=level===0?'1010':String(1011+Math.floor((level-1)/2));return {sheet:'KT '+sheet,ref:level===0?1:Math.min(8,2+Math.floor((level-1)/2))};}
function resolve(name,level,zone){if(zone){const key=zone.replace('WC-RIENG-','');return privateNames[key]||null;}return aliases[name]||null;}
window.AVCRoomNames={aliases,privateNames,source,resolve,notes:{0:'Các vùng phòng tầng hầm chưa được dựng thành phòng riêng trong lớp kiến trúc hiện tại; không gắn biển tên suy đoán lên các vách lõi lặp tầng.',6:'Tên trên mặt bằng KT1013 là Căn tin pha chế / Phòng nghỉ nhân viên căn tin; V05 từng đổi tên thành Bếp / Kho thực phẩm.',8:'Giữ chữ trên KT1014: P. MÁY CHỜ; phòng phía sau ghi P. TBTTĐ VÀ DVKT. Tên gọi vận hành cần xác nhận nếu hồ sơ đã đổi.',9:'Khối Ban kiểm soát đang gộp trong mô hình; hồ sơ KT1015 chia phòng thành viên và phòng trưởng phòng.',12:'Khối phục vụ / kỹ thuật đang gộp; KT1016 ghi phòng phục vụ và hậu cần.'}};
})();
