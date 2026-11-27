# V20 · Quan sát từng tầng

Chức năng bổ sung vào bản V19 hiện tại. Không thay đổi bản vẽ, lịch thi công hay tọa độ thiết bị để tạo lối đi.

## Phạm vi tuyến

Bảng dưới là kết quả kiểm tra từ kiến trúc V19 với các hiệu chỉnh mặt bằng V04/V05. Khi mở phần mềm, tuyến còn xét thêm bao thiết bị rắn ở tầng; kết quả trong giao diện là kết quả của dữ liệu đang tải. Mỗi phòng lớn có nhiều điểm đứng để nhìn quanh.

| Cao độ | Điểm quan sát | Khu vực có tuyến | Khu vực chưa có tuyến |
|---|---:|---:|---:|
| Tầng hầm | 45 | 3 | 0 |
| Tầng 1 | 21 | 7 | 3 |
| Tầng 2 | 23 | 8 | 2 |
| Tầng 3 | 23 | 7 | 2 |
| Tầng 4 | 23 | 8 | 6 |
| Tầng 5 | 23 | 8 | 6 |
| Tầng 6 | 22 | 7 | 3 |
| Tầng 7 | 18 | 7 | 6 |
| Tầng 8 | 21 | 8 | 5 |
| Tầng 9 | 23 | 8 | 3 |
| Tầng 10 | 25 | 8 | 2 |
| Tầng 11 | 23 | 9 | 2 |
| Tầng 12 | 12 | 4 | 6 |
| Tum / mái | 19 | 3 | 3 |

## Các khu vực cần hoàn thiện lối đi trong mô hình

Danh sách không kết luận công trình thực tế thiếu cửa. Cần đối chiếu bản vẽ và hình học dựng trước khi hiệu chỉnh. Không dùng tuyến này làm tuyến thoát nạn hoặc tuyến thi công.

- **Tầng 1:** WC nam; KT điện; Phòng khánh tiết.
- **Tầng 2:** WC nam; KT điện.
- **Tầng 3:** WC nam; KT điện.
- **Tầng 4:** WC nam; KT điện; Nghỉ nhân viên 1; Nghỉ nhân viên 1 · khu 2; Nghỉ nhân viên 2; Nghỉ nhân viên 2 · khu 2.
- **Tầng 5:** WC nam; KT điện; Nghỉ nhân viên 1; Nghỉ nhân viên 1 · khu 2; Nghỉ nhân viên 2; Nghỉ nhân viên 2 · khu 2.
- **Tầng 6:** WC nam; KT điện; Bếp.
- **Tầng 7:** WC nam; KT điện; Trưởng phòng 1; Bộ phận LĐTL; Trưởng phòng 2; Kế hoạch và vật tư.
- **Tầng 8:** WC nam; KT điện; Tổ trưởng điện; Phòng máy chủ; Trưởng phòng 3.
- **Tầng 9:** WC nam; KT điện; Thủ quỹ.
- **Tầng 10:** WC nam; KT điện.
- **Tầng 11:** WC nam; KT điện.
- **Tầng 12:** WC nam; KT điện; Phòng đệm; Phòng khách; Phục vụ / kỹ thuật; Hội nghị · 168 người.
- **Tum / mái:** Kỹ thuật mái; Kỹ thuật thang; Mái tum +44,90 m.

## Cách kiểm tra

Kiểm tra tự động tải kiến trúc thật và phần chạy nhân viên thật; dùng bộ nối tối thiểu cho MEP và giao diện để không dựng toàn bộ thiết bị khi chạy kiểm tra tuyến. Kiểm tra trình duyệt tải bản đầy đủ với các hệ kỹ thuật. Kết quả phân biệt trong hai tệp JSON tại checks.

Node.js và @napi-rs/canvas là phụ thuộc của bộ kiểm tra. Hai lệnh chạy trong thư mục dự án:

```sh
node tests/check-walk-tour.cjs
node tests/check-traffic-technical.cjs
```

## Giới hạn hình học

Tuyến nằm trên mặt sàn ở cao độ đang chọn, có khoảng hở cho nhân viên, tránh các hộp bao vật cản. Các đoạn ống/ống gió không bị coi thành một hộp bao lớn của cả tuyến. Việc nhìn tới thiết bị kiểm tra tia nhìn qua vật cản từ điểm đứng gần, không xác nhận đủ khoảng thao tác bảo trì.

Vị trí đã đi qua chỉ giữ trong phiên đang mở. Nhân viên dừng khi chọn thiết bị, mở hộp thoại, chuyển tiến độ hoặc ẩn trang. Nút Thoát trả lại camera, tầng, các bộ lọc và biến đổi cửa trước phiên theo nhân viên.
