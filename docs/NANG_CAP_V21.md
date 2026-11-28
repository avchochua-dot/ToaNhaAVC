# V21 · Nhân viên EVN, bản đồ tầng và ứng dụng PWA

Bản cập nhật giữ cùng trang chủ và bộ môn của V20. PWA dùng chung mã nguồn; mở bằng trình duyệt vẫn hoạt động bình thường. Không có ứng dụng Android/iOS riêng hoặc máy chủ đồng bộ mới.

## Quan sát

Thanh điều khiển có Thu gọn / Hiện điều khiển. Khi gọn vẫn thao tác tạm dừng và thoát được. Trạng thái được nhớ trên trình duyệt. Nhân viên EVN dùng hình học khớp động, vật liệu và hình học biểu trưng; không cần tải mô hình nhân vật từ bên ngoài.

Bản đồ lấy các miền sàn, vật cản và phòng của tuyến hiện tại; vị trí là X/Z thật của nhân viên. Bản đồ giữ hướng mặt bằng cố định; chấm và vệt nhìn di chuyển theo nhân viên. Trạng thái đã đi qua chỉ giữ trong phiên và không phải kết luận nghiệm thu. Các giới hạn cửa và mái của V20 còn áp dụng.

## Cài và dùng ngoại tuyến

Manifest và service worker nằm tại gốc thư mục dự án, với đường dẫn tương đối. Trên GitHub Pages chúng chỉ quản lý phạm vi /ToaNhaAVC/. Biểu tượng PNG có đủ 192, 512, maskable 512 và Apple touch 180.

Bộ chương trình 65 tệp, khoảng 3 MB, gồm mô hình và trang tiến độ, được lưu sau lần mở có mạng. Tài liệu ảnh tải khi mở, tối đa 24 mục; tài liệu chưa mở phải xem khi có mạng. Bộ nhớ của trình duyệt có thể bị hệ điều hành thu hồi; dòng trạng thái trong ứng dụng dùng để xác nhận bản ngoại tuyến đang sẵn sàng. Lỗi lưu đệm không ngăn xem tài liệu khi đang có mạng.

Bản mới chờ người dùng bấm cập nhật. Không tự tải lại màn hình đang nhập liệu. Chỉ dọn bộ nhớ đệm của ứng dụng này, không dọn localStorage hay dữ liệu dự án khác. Tiến độ vẫn được lưu tại thiết bị; dùng JSON sao lưu khi chuyển thiết bị hoặc trình duyệt.

## Cấu trúc mã

- js/evn-worker.js: mô hình nhân viên và vật liệu dùng chung.
- js/walk-minimap.js: chuyển tọa độ mặt bằng sang bản đồ và vẽ vị trí.
- js/walk-tour.js: thanh thu gọn và nối với vòng cập nhật nhân viên.
- js/pwa.js, sw.js, manifest.webmanifest: cài, lưu chương trình và cập nhật.
- tools/build_pwa_assets.py: tạo danh sách tệp ngoại tuyến từ index.html.

Khi sửa chương trình và phát hành bản tiếp theo, cần cấp mã phiên bản PWA mới và tạo lại danh sách tệp trước khi đẩy toàn bộ thay đổi cùng một commit:

```sh
python tools/build_pwa_assets.py --version V22.1
node tests/check-pwa.cjs
node tests/check-walk-tour.cjs
```

Bộ kiểm tra tuyến cần Node.js và @napi-rs/canvas. Kiểm tra PWA dùng các API Request/Response của Node.js; không cần cài trình duyệt cho kiểm tra tự động.

## Bằng chứng và giới hạn kiểm tra

checks/walk-tour-v21.json ghi kiểm tra tuyến kiến trúc thật trên 14 cao độ và phần chạy nhân viên thật, với bộ nối tối thiểu cho các hệ kỹ thuật. checks/pwa-v21.json chạy mã service worker thật ở đường dẫn GitHub dự án bằng bộ mô phỏng fetch và Cache Storage. checks/browser-v21.json ghi thao tác trên giao diện đầy đủ: nhân viên, thu gọn, bản đồ, màn hình 390 px và nhận/cập nhật PWA.

Trình duyệt kiểm tra không có WebGL nên dùng Canvas dự phòng. Chưa thực hiện cài thật trên điện thoại Android hoặc iPhone trong phiên kiểm tra này.

## Tài liệu kỹ thuật tham khảo

- [MDN – Making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)
- [MDN – Using Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers)
