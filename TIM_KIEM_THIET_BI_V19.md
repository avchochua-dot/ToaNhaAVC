# V19 · Tìm và định vị thiết bị

Nguyễn Minh Phong · Công ty Cổ phần Thủy điện A Vương · 27/11/2026.

## Cách dùng

1. Bấm **Tìm thiết bị** trên thanh chính, hoặc nhấn **Ctrl+K** (macOS: **⌘K**).
2. Nhập tên, mã hoặc thông số. Có thể nhập không dấu, ví dụ **bon nuoc**, **camera tang3**, **dau bao**, **MDB**.
3. Nếu cần, lọc thêm **Hệ kỹ thuật** và **Tầng / khu vực**. Phạm vi mặc định là **Thiết bị**; chọn **Thiết bị, tuyến & đầu nối** để tìm cả mạng kỹ thuật.
4. Bấm kết quả hoặc nhấn **Enter** để chọn kết quả đầu tiên. Phần mềm trở về 3D, mở đúng tầng/hệ, đưa góc nhìn đến thiết bị, đánh dấu thiết bị và mở tab **Tra cứu** với thông số, vị trí và bản vẽ nguồn. Có thể chọn **Cô lập thiết bị** hoặc **Xem lân cận 3 m** trong bảng thông tin.
5. Mở lại **Tìm thiết bị** để tiếp tục; câu tìm và các bộ lọc được giữ trong phiên đang mở. **Xóa** xóa nội dung tìm; danh sách có nút **Xem thêm kết quả**.

## Phạm vi

- Tìm trên toàn bộ dữ liệu kỹ thuật, kể cả các tầng/hệ/lớp đang ẩn. Không cần bật đúng bộ môn trước khi tìm.
- Cụm “tầng 3” hoặc “tang3” trong câu tìm giới hạn đúng tầng 3; không lấy tầng 13 hoặc thiết bị có số thứ tự 3 ở tầng khác.
- Khi định vị, phần mềm bỏ mặt cắt, tách tầng, cô lập/khoanh vùng đang áp dụng và dừng tự xoay để thiết bị hiện rõ. Các bộ lọc tìm kiếm được giữ riêng với bộ lọc hiển thị.
- Tên, thông số, vị trí, trạng thái và bản vẽ nguồn lấy từ các bản ghi hiện có. Trường chưa có thông số riêng vẫn ghi rõ để đối chiếu. Ký hiệu/quan hệ chưa xác nhận không được coi là vị trí thi công đã xác nhận.
- Dữ liệu mô hình, tuyến ống, thiết bị, hồ sơ nguồn và bảng tiến độ kế thừa V18 được giữ. Không bổ sung thông số thiết kế bằng suy đoán.

## Cập nhật từ V18

Giải nén **Cap_nhat_V18_len_V19.zip**, chép toàn bộ nội dung vào thư mục V18 đang dùng và đồng ý thay thế tệp trùng tên; giữ đúng các thư mục con. Mở lại `index.html`. Khi cập nhật trên GitHub Pages, tải các tệp đã giải nén vào đúng đường dẫn cũ và nhấn **Ctrl+F5** sau khi trang triển khai xong.

Nếu dùng mới, giải nén **Tru_so_A_Vuong_3D_V19_GitHub.zip** và mở `index.html`. Mỗi tệp riêng lẻ của bộ mã dưới 25 MiB; tải nội dung đã giải nén lên GitHub.

## Kiểm tra

`node tests/check-device-search.cjs .` kiểm tra 11 tình huống trên đủ 13.271 bản ghi kỹ thuật: tên có/không dấu, mã, tầng, hệ, kết quả rỗng, phân trang, Enter, giữ câu tìm, chuyển từ tiến độ, bỏ bộ lọc gây ẩn, camera, bồn mái, HVAC, thiết bị PCCC trong nhóm mesh gộp, tuyến âm tường và giữ metadata nguồn. Chrome đã được kiểm tra thêm bằng thao tác tìm bồn nước, camera tầng 3, Ctrl+K, Enter và hiển thị thông số trên 3D.

Mã bổ sung ở `js/device-search.js` và `css/device-search.css`; `index.html` tải hai tệp này. Thay đổi trong `js/desktop.js` chỉ cập nhật nhãn phiên bản sang V19.
