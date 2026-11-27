# Cấp thoát nước — cập nhật V11

Ngày: 19/11/2026. Kế thừa V10 mà người dùng tạm chấp nhận. Nguồn mới: Quyển 2.5, PDF phần trang 01–15. Gói này bổ sung **cấp nước**; chưa có các tờ chuyên ngành thoát nước / nước mưa trong phần PDF đã nhận.

## Nội dung mới trong mô hình

- Nút **08 · Cấp / thoát nước**, nhóm điều khiển riêng, lọc CP / CW / CWP / HW / bể–bơm / thiết bị vệ sinh; xem toàn nhà hoặc từng tầng.
- CP lên mái: D75, PPR PN16 theo thuyết minh W7; phân đoạn từ hầm qua các tầng. Vị trí cụm HKT1 được số hóa xấp xỉ theo W11, không đặt ở tâm thang bộ để làm đường đi quy ước. Lỗ chừa thực tế chưa được xác nhận nên các ứng viên xuyên sàn được giữ lại.
- CW thường và CWP tăng áp phân biệt theo sơ đồ áp lực. W7 ghi tăng áp cho WC T10–12 và cụm van giảm áp vùng T6. Cụm trục CW/CWP vẫn là biểu diễn sơ bộ, chưa chốt mọi đường bypass, co và liên kết cân bằng áp.
- 24 nhánh chính WC, hai nhánh mỗi tầng 1–12, dùng nhãn D25 và cốt riêng đọc trên W10–15. Tầng 5 theo mặt bằng ghi chung T4–5 trên W12. Không lặp máy móc cốt của tầng điển hình cho T1 / T3.
- Đoạn CP-D75 trên trần hầm đọc BOD +3.760 từ W9. Theo FFL hầm −3.300 m, tim ống tương ứng +0.460 m. Các ống hầm khác có cốt riêng, chưa được thay bằng cùng một tuyến / cao độ.
- Nhánh CW-D20 phòng phục vụ ở các vùng đọc rõ cốt; các điểm đấu trục chưa rõ không được nối tắt xuyên nhà.
- W15 ghi bốn bình nước nóng cục bộ 20 L tại T11. Có hình bình và nhánh HW-D20 minh họa riêng; chưa tạo một trục nước nóng trung tâm từ phần chú thích chung.
- Bể sinh hoạt 1 ghi 35,49 m³ và các ô bể PCCC thể hiện ở W9 được đưa vào lớp bể. Đây là các khối nước / hộp tham chiếu, không phải vỏ bê tông đã dựng đúng chi tiết. 1,3 m trên nhãn bể là chiều sâu nước ghi trong hồ sơ, không tự coi là chiều cao tường bể.
- Sơ đồ W7 ghi 2 bồn mái inox, mỗi bồn 10 m³; 2 bơm sinh hoạt Q=20 m³/h, H=70 m, 01 LV + 01 DP luân phiên; 2 bơm tăng áp Q=10 m³/h, H=20 m và bình áp lực 100 L. Hình bồn / bơm là **ký hiệu 3D chưa theo tỷ lệ sản phẩm**. Chưa có mặt bằng tum–mái và chi tiết sản phẩm để xác nhận vị trí / kích thước / tải trọng chân đỡ.
- Giữ tra cứu thiết bị, nguồn bản vẽ, quan hệ nguồn–thiết bị và xuất JSON. Bổ sung đủ 15 ảnh nguồn riêng trong `images/water`, mở được ngoại tuyến trong trình xem bản vẽ.
- Có phóng đậm ống và chỉ chiều dòng để quan sát. Hai hiệu ứng nằm ngoài bao hình vật lý, không làm ống lớn lên trong phép quét.

## Cách hiểu cao độ và đường kính

Ghi chú W6 quy định cao độ ống cấp nước sinh hoạt tính theo **tâm ống so với cốt sàn hoàn thiện**. Vì các mặt bằng lại ghi chữ BOD, mô hình giữ nguyên nhãn nguồn và diễn giải theo ghi chú chung W6; không dùng cách tính đáy máng điện, không cộng thêm nửa đường kính. Nếu bộ hồ sơ có hiệu chỉnh khác, cần xác nhận trước khi chốt.

| Tầng | Tim nhánh WC nam D25, m so FFL | Tim nhánh WC nữ D25, m so FFL | Nguồn PDF |
|---|---:|---:|---|
| 1 | 2,475 | 2,990 | W10 |
| 2 | 2,455 | 2,455 | W11 |
| 3 | 2,455 | 2,840 | W11 |
| 4–5 | 2,455 | 2,455 | W12 |
| 6 | 2,455 | 2,455 | W12 |
| 7–8 | 2,455 | 2,455 | W13 |
| 9–10 | 2,455 | 2,455 | W14 |
| 11–12 | 2,455 | 2,455 | W15 |

Có điểm chưa thống nhất về DN/OD: bảng quy đổi chung W6 có DN50 ↔ PP-R OD63, trong khi bảng PPR riêng W7 ghi cột danh nghĩa bằng đường kính ngoài 50. Thuyết minh W7 và một số mặt bằng dùng D50 / D75, nhưng tag đứng dùng DN50 / DN75. Mô hình giữ nhãn nguồn và bao tham chiếu hiện tại, **không tự chuyển mọi DN thành OD**. Các cụm CW/CWP chưa chốt đường kính / định vị chi tiết được loại khỏi quét hình học; không dùng chúng để xác nhận khoảng hở.

## Phân biệt phần tham gia quét

- 44 phần tử ống có cốt / đường kính được dùng trong bài kiểm tra hình học cục bộ: CP phân tầng, các nhánh WC D25, đoạn CP hầm và một số nhánh phục vụ.
- 205 phần tử còn lại là hình ký hiệu bể / bồn / bơm / van / thiết bị vệ sinh hoặc ống chưa chốt hình học. Các phần tử này vẫn xem được nhưng có `clashEligible:false`, bị loại khỏi phép quét và được liệt kê trong báo cáo xuất từ web.
- Số 249 phần tử mới là số biểu diễn mô hình, **không phải khối lượng thiết kế / thi công**. Số thiết bị vệ sinh minh họa không thay thống kê; các dây ống đến từng vòi / xí / lavabo chưa được bóc đầy đủ khi thiếu tờ chi tiết WC.
- Chưa dựng mạng thoát xí, nước rửa, nước mưa, thông hơi và xử lý nước chỉ từ hình thiết bị vệ sinh hoặc giao diện BMS.
- Không tự khoét dầm, sàn hoặc vách. Không đặt co chéo để nối hai điểm mà mặt cắt / chi tiết chưa xác định. Vị trí ống và kết cấu hiện vẫn cần số hóa chính xác hơn tại HKT, đặc biệt chỗ nối hầm lên T1.

## Kiểm tra đã thực hiện

Đã chạy kiểm tra bằng Node / Three.js, không dùng trình duyệt:

- Toàn bộ 1.034 bản ghi MEP kế thừa giữ nguyên ID và dữ liệu hình học vị trí / kích thước / điểm tuyến so với V10. Các chức năng đèn được kế thừa.
- Kiểm tra mã mới không trùng, tọa độ hữu hạn, tuyến cấp dựng trực giao, liên kết nguồn tồn tại, nguồn ảnh đủ và cú pháp mọi tệp JS.
- Kiểm tra cao độ / đường kính hình học của 24 nhánh WC: bao Y đúng tâm ±12,5 mm, không lấy BOD làm đáy rồi cộng sai nửa đường kính.
- Kiểm tra lọc tầng / hệ cấp nước, danh sách loại khỏi quét, số bồn / thông số bơm và bốn bình nóng 20 L theo dữ liệu đã nhập.
- Quét AABB cục bộ 44 phần tử ống với kết cấu đã nạp, dung sai 5 mm, tính tiếp xúc mặt. Có **68 cặp cần đối chiếu**: 36 ứng viên xuyên sàn, 26 tiếp xúc với sàn, 5 giao bao tường và 1 tiếp xúc tường. Một tuyến có thể gặp nhiều mảnh sàn trong mô hình; số cặp không phải số lỗi thiết kế độc lập.

Bài kiểm tra cục bộ không nạp bổ trụ mặt dựng và công trình tiếp cận V04; các vách / thang / lỗ mở lõi và khung dầm vẫn có phần sơ bộ. Do đó các cặp trên là vị trí rà soát mô hình, chưa xác nhận thiết kế đang xuyên bê tông thật. Quét trên web dùng phạm vi và lớp người dùng bật nên số lượng có thể khác.

Chi tiết và phần bị loại nằm trong `DOI_CHIEU_CAP_NUOC_V11.json`. Chưa kiểm thử lại giao diện trong trình duyệt ở lượt này; không dùng kết quả UI của phiên bản trước làm bằng chứng cho V11.

## Phần hồ sơ cần tiếp theo

Tiếp tục gửi các trang từ 16 của Quyển 2.5, ưu tiên:

1. Mặt bằng cấp nước tum–mái P-1008; chi tiết cấp nước WC 5000–5002.
2. Mặt bằng / mặt cắt / chi tiết bể ngầm, phòng bơm; vị trí các lỗ chừa và ống lồng HKT.
3. Sơ đồ nguyên lý thoát nước thải, nước mưa; mặt bằng thoát nước các tầng, tuyến thông hơi và xử lý nước.
4. Các chi tiết lắp đặt, bảng thiết bị để chốt kích thước sản phẩm và điểm DN/OD chưa thống nhất.

## Mở gói V11

Giải nén toàn bộ ZIP rồi mở `index.html`, hoặc đưa các tệp đã giải nén lên GitHub. Giữ nguyên thư mục `js`, `css`, `images` ở cạnh HTML. Vào nút **08 · Cấp / thoát nước**, chọn tầng rồi bật lớp cần xem. Nút **Quét ống với kết cấu** rà riêng cấp nước; **Phối hợp điện + nước** mở phối hợp các hệ trong phạm vi tầng đang chọn. Gói không yêu cầu npm để sử dụng.
