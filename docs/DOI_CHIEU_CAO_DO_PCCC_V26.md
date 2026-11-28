# V26 · Sửa cao độ mạng chữa cháy trong mô hình 3D

Đã đối chiếu CC-11 (T10), CC-12 (T11), CC-15 (nguyên lý), CC-16 (lắp đặt cụm van/tủ), CC-17 (giá đỡ, đầu sprinkler) và HK-01 (BOD hút khói hầm).

## Nguyên nhân và sửa đổi

Code V25 đặt van vùng/công tắc dòng chảy tại FFL +1,45 m. Đường nối mặc định đi X → Z → Y, vì vậy mỗi hàng sprinkler có một nhánh dài chạy ngang ở 1,45 m, sau đó mới lên cao ở đầu xa. Đây là lỗi hình học dựng tuyến; không phải tuyến đi thấp thể hiện trên thiết kế.

V26 đặt cụm van/công tắc theo chi tiết treo cao CC-16; các tuyến phân phối đi ở cao độ phối hợp phía trên trần. Khi đổi cốt giữa các vùng, tuyến đổi cao ngay tại nguồn, sau đó mới đi ngang. Nhánh vào tủ đi ngang trên cao, hạ đứng cục bộ tại đầu vào tủ. Giữ cao độ cục bộ của tủ, họng khô và van xả; không nâng đồng loạt mọi thiết bị PCCC.

Đã sửa 317 nhánh đầu hàng đi thấp trong B1–T12, trong đó T10 có 27 nhánh và T11 có 21 nhánh. Mã thiết bị, mặt bằng đầu phun, số lượng và các mạng CO₂/báo cháy/hút khói giữ nguyên. 1.136 đầu sprinkler vẫn thông mạng với bơm; toàn bộ đầu nối khai báo khép kín.

## Cao độ: nguồn và cốt phối hợp

| Nội dung | Đọc từ hồ sơ | Áp dụng trong mô hình V26 |
|---|---|---|
| Cụm phân phối/van vùng | CC-16 minh họa treo cao, phía trên không gian sử dụng | Theo trần vùng + khoảng bố trí; chưa coi là cốt thi công được xác nhận |
| Tim phân phối T10–11 | CC-11/12 là mặt bằng, không ghi cốt tuyệt đối cho từng tuyến | FFL +2,890 m, đáy đoạn ngang thấp nhất +2,833 m |
| Trần T10–11 | Chưa có mặt bằng trần riêng được xác nhận trong hồ sơ mô hình | Cốt phối hợp hiện có FFL +2,700 m |
| Sprinkler hướng xuống | CC-17 ghi phần tử nhạy nhiệt cách trần 80–300 mm | 120 mm dưới trần; 819 đầu giữ X/Z theo scan |
| Sprinkler dưới ống gió | CC-17 ghi 80–300 mm dưới đáy ống; HK-01 có BOD +2300/+2860 cho các tuyến hầm | 12/22 đầu tìm được đoạn ống bao phủ được bám đáy ống mô hình với khoảng cách 120 mm |
| Các đầu dưới ống gió chưa khớp thân ống | Mặt bằng nước/khói và số hóa thân ống chưa đủ để gán chắc chắn | 10 đầu giữ cốt kế thừa +2,050 m, ghi rõ cần đối chiếu; không tự gán ống gần nhất |
| Mái kỹ thuật | Hình học vùng mái được kiểm riêng | Không áp ngưỡng tầng có người cho mọi tuyến thấp ở mái |

Cao độ tuyệt đối T10: FFL mô hình +32,400 m → tim +35,290 m. T11: FFL +35,700 m → tim +38,590 m. Các giá trị tuyệt đối phụ thuộc hệ cốt mô hình hiện tại. Không diễn giải +2,890 m là số đọc trực tiếp trên CC-11/12.

Trong PCCC có nút **Cao độ ống chữa cháy**, hiển thị FFL, cốt trần, tim tương đối/tuyệt đối và đáy ngang thấp nhất, cùng các nút mở scan gốc. Khi chọn ống/van cũng có cốt điểm gốc theo FFL và cốt tuyệt đối.

## Kiểm tra

- 11 kiểm tra toàn mô hình: cao độ phân phối B1–T12; sửa đúng 317 tuyến; giữ thiết bị thấp đúng chức năng; offset sprinkler; 12 đầu bám đáy ống; 1.136 đầu thông mạng; co và đoạn nối liên tục; giữ IDs và dữ liệu các hệ khác; HVAC/mái/CO₂/nội thất/biển tên; clearance T10–11; bảng nguồn.
- 7 kiểm tra tích hợp không gian làm việc: 3D, XL01, My Maps, hồ sơ, giữ trạng thái camera, dừng nhân viên khi rời 3D.
- 10 kiểm tra service worker/PWA: cache V26.0, ngoại tuyến, cập nhật, phạm vi GitHub Pages.
- Kiểm tra CPU renderer với proxy raycast của batch PCCC: không lỗi màn hình trống; clipping vẫn được tôn trọng khi che biển phòng.
- Trình duyệt: quan sát theo sau ở T10/T11 với thiết bị/đường ống bật; bảng cao độ; mở scan CC-17 thành công. Bản cuối V26 kiểm lại T11 sau sửa renderer. Không tuyên bố đã kiểm va chạm mọi tuyến với mọi kết cấu/MEP, và chưa thay thế hồ sơ thi công.

Ngưỡng 2,20 m trong kiểm tra tự động chỉ nhằm phát hiện hồi quy ống phân phối kéo ngang tầm người. Đây không phải trị số tiêu chuẩn pháp lý hoặc cốt thiết kế được viện dẫn.

Các tính năng V24/V25 được giữ: nội thất, biển EVN, nhân viên/bản đồ tầng, tìm thiết bị, XL01, tab My Maps, PWA.
