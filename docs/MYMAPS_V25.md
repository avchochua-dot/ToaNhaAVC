# Tiến độ Google My Maps – V25.1

Nguồn do người dùng cung cấp: https://www.google.com/maps/d/edit?mid=1e9HcAvMv46dGhNMZZwMn3xe0XjdIPpo&ll=16.062138269598478%2C108.2010743209062&z=15

Ứng dụng dùng `/maps/d/embed` với cùng mid, ll, z để hiển thị; nút mở riêng giữ nguyên đường dẫn chỉnh sửa. Không cần nhập lại các điểm của bản đồ vào mã 3D.

Thứ tự giao diện: Mô hình 3D → Tiến độ thi công → Hồ sơ & bản vẽ → Tiến độ My Maps. Trên khổ nhỏ, nhãn rút gọn thành 3D / Tiến độ / Hồ sơ / My Maps; tên đầy đủ vẫn được cung cấp cho trình đọc màn hình.

Bản đồ tải khi mở lần đầu và được giữ khi đổi tab. Nút tải lại yêu cầu nạp lại khung Google. Chuyển không gian làm việc giữ trạng thái camera, tầng, lớp và iframe XL01. Hoạt ảnh 3D tạm dừng bên ngoài không gian 3D.

My Maps cần mạng. Khung Google không nằm trong gói lưu ngoại tuyến của PWA. Service worker tiếp tục bỏ qua các yêu cầu khác nguồn; bản đồ không được coi là dữ liệu đã lưu ngoại tuyến. Trạng thái load iframe chỉ bỏ chỉ báo chờ, không được dùng để kết luận nội dung Google hoặc quyền xem đã hợp lệ.

Đã kiểm tra Chrome thực tế ở rộng 1363 px và khung 390 px: bản đồ vệ tinh, điểm dự án và thanh My Maps hiển thị; không tràn ngang. Kiểm tra mã gồm 6 kiểm tra controller, 7 kiểm tra chuyển không gian làm việc với toàn bộ mô hình, và 10 kiểm tra PWA.

Google hướng dẫn bản đồ công khai mới có thể nhúng trên website: [Share, download, or print your map](https://support.google.com/mymaps/answer/3109452?hl=en). Nếu quyền thay đổi, người quản lý có thể dùng liên kết mở riêng; phần mềm không tự đổi quyền chia sẻ.
