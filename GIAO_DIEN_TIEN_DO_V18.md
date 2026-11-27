# V18 · Tiến độ và điều khiển giao diện 3D

Ngày cập nhật: 26/11/2026 · Nguyễn Minh Phong

| Vị trí | Thay đổi |
|---|---|
| Thanh chính | Mô hình 3D / Tiến độ thi công / Hồ sơ & bản vẽ |
| Bảng trái | Gom Kiến trúc, Kết cấu, Cốt thép; nhóm riêng 6 bộ môn kỹ thuật; nút Phối hợp tất cả hệ |
| Bảng phải | Hiển thị / Tra cứu / Kiểm tra / Hồ sơ, tự theo bộ môn và thuộc tính thiết bị được chọn |
| Khung 3D | Chú giải, Nhãn 3D, Tự xoay / Dừng xoay |
| Chú thích | Mặc định ẩn ở lần đầu; nhớ lựa chọn trên trình duyệt; vẫn chọn cấu kiện để đọc thông tin |
| Tiến độ | Dùng trọn bản quản lý XL01: 84 dòng, 66 công việc, 495 ngày; PDF nguồn và xuất dữ liệu |
| Chuyển tab | Giữ camera, tầng, lớp và phạm vi 3D; giữ bảng tiến độ đang sử dụng |
| Xử lý nền | Tạm dừng vẽ và xe khi xem tiến độ; tạm dừng xe khi xem các hệ kỹ thuật; hạn chế bước quay lớn khi trở về cửa sổ |

Bảng tiến độ nằm ở `schedule/index.html`, hoạt động ngoại tuyến và có thể mở độc lập. Các chức năng nhập, xuất, lịch sử và cách xử lý 4 dòng lệch số ngày của hồ sơ nguồn được giữ nguyên từ bản đã giao. % thực tế chưa nhập không bị suy ra từ số ngày đã qua. Tệp JSON đã xuất từ bản quản lý tiến độ riêng có thể nạp vào tab tích hợp.

Mô hình, ảnh bản vẽ và dữ liệu kỹ thuật V17 giữ nguyên. Các sửa trong mã kế thừa chỉ liên quan đến vòng vẽ/tự xoay và tạm dừng xe; giao diện được bổ sung riêng trong `css/desktop.css` và `js/desktop.js`.

Đã kiểm tra bằng bộ kiểm mô hình/DOM: đủ bộ môn và điều khiển, tải tiến độ khi mở, ẩn/hiện nhãn/chú giải, giữ camera/tầng/lớp khi đổi tab, đồng bộ tự xoay với nút cũ, tạm dừng quay trong tab tiến độ, tự chuyển tab thuộc tính và giữ dữ liệu kỹ thuật. Bộ kiểm PCCC kế thừa kiểm 7.613 phần tử PCCC, 135 trang nguồn, 3.586 kết nối và hình học tuyến; không thay đổi hồ sơ, thiết bị hoặc kết quả phối hợp mái. Quan sát Chrome bổ sung xác nhận tab tiến độ, lọc công việc trong khung tích hợp, nút tự xoay và bật/tắt chú giải.

Các phạm vi kỹ thuật kế thừa V17 vẫn áp dụng; không chuyển một kết quả kiểm bao hình thành kết luận xung đột thi công đã được xác nhận.
