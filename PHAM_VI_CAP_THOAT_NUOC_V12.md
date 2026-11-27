# Trụ sở A Vương — Cấp thoát nước V12

Ngày 19/11/2026. Kế thừa V11, đọc đủ **56 trang Quyển 2.5** từ bốn PDF người dùng cung cấp.

## Cách xem

Mở `index.html` sau khi giải nén toàn bộ. Chọn **08 · Cấp / thoát nước**.

- **Tất cả / Cấp nước / Thoát nước**: chọn nhóm, rồi bật/tắt từng lớp CP, CW, CWP, HW, SP, WP, KP, RP, VP, VPDT, bể và thiết bị.
- **WC tầng đang chọn**: xem cả ống cấp phía trên và ống thoát dưới sàn của tầng đó.
- Có góc nhìn hố thu / bơm hầm, phòng bơm cấp, bồn / thoát mái và bể xử lý dưới T1.
- **Cấp nước tầng / Thoát nước tầng** mở đúng mặt bằng. Ba nút nguyên lý mở W7 / W28 / W29. Toàn bộ 56 trang ảnh nguồn được đóng gói riêng, không cần mạng.
- **Cao độ / độ dốc** hiển thị cốt đầu–cuối, cơ sở cốt và nguồn theo phạm vi đang bật.
- **Điểm cần đối chiếu** giữ những số liệu chưa thống nhất trong hồ sơ. Chọn phần tử để đọc chi tiết và nguồn.
- **Quét ống với kết cấu**, **Quét các mạng nước**, **Phối hợp điện + nước + kết cấu** dùng bộ lọc tầng / lớp hiện tại. Phóng đậm và mũi tên không làm tăng bao vật lý khi quét.

## Đã bổ sung / cập nhật

1. Trục và nhánh thoát xí SP, nước xám WP, chậu rửa / bếp KP; hai hệ thông hơi VP và VPDT riêng.
2. Năm trục mưa chính xuống T1, cùng một nhánh xả tự do mái tum. Nhánh thứ sáu không được biến thành trục đứng toàn nhà.
3. Nhánh WC điển hình theo W33–39 và các nhánh WC riêng T10 / T11 theo W40–41. Các đoạn chuyển trục T2 được biểu diễn riêng và có cờ cần chốt đầu đứng.
4. Bốn hố thu, tám bơm chìm hầm theo W29 / W31 / W42–45. Hố 01/02 có đáy −5,200 m; hố 03/04 đáy −4,500 m theo chi tiết. Hình bơm là ký hiệu sản phẩm chưa chốt.
5. Các ngăn xử lý dạng L theo W46–47; thêm hai bơm xử lý 0,75 kW và hai blower 1,5 kW. Không dùng thông số bơm hầm thay cho bơm xử lý.
6. Chuyển bồn mái về vùng mặt bằng W16: hai bồn inox 10 m³; cụm tăng áp Q10 m³/h / H20 m và bình 100 L. Hình thân bồn / bơm chưa là kích thước chế tạo.
7. Phòng bơm cấp theo W26: Q20 m³/h / H70 m, hai bơm; phân biệt ống hút DN100 / OD114 và đẩy DN65 / OD76 theo W45, cùng nhãn CP-D75 cục bộ +1,365 m. Chưa nối giả đoạn chuyển cốt còn thiếu xác nhận.
8. Bảy bình nước nóng cục bộ 20 L theo W18–19 / W45, tách khỏi ý tưởng một trục nóng trung tâm. Thêm trục cấp vùng WC riêng và trục phục vụ theo sơ đồ / mặt bằng, còn cờ kiểm tra DN/OD.
9. Khối nước bể ngầm cập nhật đáy −5,250 m, sâu nước ghi nhãn 1,3 m theo W20–24. Ranh bể vẫn số hóa; không dùng hộp 3D tính dung tích.
10. Điểm đấu nối cấp / thoát nước thành phố có ký hiệu và nguồn W52–56; cao độ thành phố chưa được tự quy đổi thành cốt công trình.

## Quy ước hình học

Ống cấp sử dụng **tâm ống** theo ghi chú W6; giữ nguyên nhãn BOD trên nguồn để đối chiếu. Ống thoát có `invertPoints` là **đáy ống** và `points` là tim; tim = đáy + D ngoài / 2. Độ dốc được tính bằng chênh cao chia chiều dài chiếu bằng XZ. Các cốt đầu suy từ độ dốc sử dụng chiều dài XY số hóa từ scan, nên vẫn phải kiểm lại từng nhãn thiết bị.

Không đổi cao độ hàng loạt để né kết cấu. Không tự khoét dầm, sàn hoặc vách. Các nhánh còn thiếu datum / bao DN/OD / co đấu thiết bị vẫn xem được nhưng có `clashEligible:false` hoặc `physical:false`, được nêu trong báo cáo.

Hình thân thiết bị, lớp nước, ranh ngăn bể và một số tuyến liên kết là biểu diễn tham chiếu. Chưa triển khai toàn bộ co Y45, ống mềm, giá treo, cửa thông tắc, thiết bị phòng bếp, airlift / giàn khí và ống liên thông từng bể. Nút mở nguồn cung cấp bản gốc của các chi tiết này. Số phần tử 3D không phải số lượng thiết bị hoặc khối lượng xây dựng.

## Những điểm giữ lại để đối chiếu

| Hạng mục | Nội dung | Nguồn PDF |
|---|---|---|
| Cốt nhánh cấp WC | W17 ghi nam +2.475 m, khác +2.455 m ở một số mặt bằng tầng. Cốt nữ ở mặt bằng và hình 3D W17 cũng khác. Giữ cốt mặt bằng riêng của tầng; chi tiết dùng để đọc nhánh và chân chờ, không thay hàng loạt cao độ. | W11, W17 |
| BOD / cốt tim | W6 quy định cấp nước lấy tâm ống; thoát nước lấy đáy ống. W32 ghi BOD so với nền tầng 1, nhưng một số số liệu / hình mặt cắt chưa thống nhất datum. Các tuyến ngoài nhà và tuyến gom T1 chưa chốt datum có cờ loại khỏi quét. | W6, W32, W55 |
| DN và đường kính ngoài | W45 có D50 PP-R và đầu chuyển D75/DN65; ghi chú chung W6 và bảng W7 chưa thống nhất quy đổi DN/OD. Cụm CW/CWP kế thừa vẫn có cờ chưa chốt bao. Không dùng bao đó xác nhận khoảng hở. | W6, W7, W45 |
| Ống đẩy hố bơm | Chi tiết W42–43 ghi WP-DN50; sơ đồ / mặt bằng và thống kê có D90, D110. Thân bơm và tuyến đẩy biểu diễn riêng, chưa dùng chúng quét khoảng hở thi công. | W29, W31, W42, W43, W45 |
| Dung tích bể xử lý | W28 ghi tổng dung tích tính toán 30 m³; W46 có các nhãn dung tích ngăn và kích thước chi tiết khác. V12 dựng phân ngăn theo W46 và giữ các nhãn nguồn, không cộng thành dung tích đã xác nhận. | W28, W46 |
| Ống thông bể ngầm | Mặt cắt W20 có ống trên cách đáy 1,2 m; W23–24 có ghi 1 m. V12 dùng ký hiệu vị trí thông bể, chưa chốt cao độ toàn bộ các ống liên thông. | W20, W23, W24 |
| Độ dốc khác nhau giữa các tờ | W29 sơ đồ có nhánh mái 2%; W38 có 0%, 0,5% và 1%. W33 có đoạn SP ghi 0%. Giữ nhãn đoạn trên mặt bằng; đoạn 0% gắn cảnh báo cần đối chiếu, không tự sửa số liệu thiết kế. | W29, W33, W38 |
| Thiết bị xử lý | Airlift DN80 trong W48–49, D90 trong thống kê W50. Bơm, blower và thân van là ký hiệu chưa có model sản phẩm. Giữ cả hai nguồn. | W48, W49, W50 |
| Đấu nối thành phố | Các tờ W30 / W54–56 có cao độ 4.45, 3.45, 3.32, 2.65 và ghi chú tương đối khác nhau. Điểm đấu nối được đánh dấu; chưa nối giả bằng một ống nghiêng từ hệ cao độ chưa quy đổi. | W30, W54, W55, W56 |

## Kiểm tra đã thực hiện

- Giữ nguyên hình học **1,034 phần tử điện / ELV / BMS** so với V11: ID, loại, vị trí, kích thước và đỉnh tuyến. Chức năng bật/tắt đèn kế thừa.
- **910 phần tử cấp thoát nước biểu diễn**; 399 phần tử có bao đưa vào quét, 511 hình / tuyến tham chiếu bị loại. Không lấy số phần tử này làm BOQ.
- Kiểm tra ID duy nhất, tọa độ hữu hạn, nguồn tồn tại, liên kết tra cứu không thiếu / không vòng, cốt tim từ đáy, độ dốc, lọc tầng và đủ 56 ảnh nguồn.
- Kiểm tra các lớp, nút mở nguồn, góc nhìn, ẩn thiết bị, phóng đậm / mũi tên, nút quét, reset và dữ liệu bao không đổi khi tách tầng bằng bộ kiểm tra logic DOM cục bộ.
- Quét AABB cục bộ với kết cấu đã nạp, dung sai 5 mm và có tính tiếp xúc: **778 cặp cần đối chiếu**, gồm 433 ứng viên xuyên sàn, 240 giao bao và 105 tiếp xúc. Một tuyến có thể gặp nhiều mảnh sàn / tường; đây không phải số lỗi thiết kế độc lập.

Bài kiểm tra cục bộ chưa nạp phần mặt dựng / tiếp cận V04, chưa là phép giao khối đặc BIM chính xác và chưa quan sát lại WebGL trong trình duyệt. Các vách / sàn / lỗ chừa kế thừa có phần sơ bộ, nên không dùng số cặp trên kết luận bản vẽ thiết kế đã xung đột hay đã hết xung đột. Quét trong web theo lớp / phạm vi người dùng bật có thể cho số khác.

Xem `DOI_CHIEU_CAP_THOAT_NUOC_V12.json` để đọc danh sách cặp và phần bị loại; `KIEM_TRA_V12.txt` ghi phép kiểm tra.

## Đưa lên GitHub

- Dùng **bản đầy đủ V12** nếu dựng lại thư mục; giải nén và đưa các file bên trong lên repository.
- Nếu đang dùng V11, dùng **Cap_nhat_V11_len_V12.zip**, giải nén và chép đè đúng đường dẫn. Gói cập nhật cần nền V11 đầy đủ.
- Giữ `index.html`, `js`, `css`, `images` cùng cấu trúc. Không mở HTML trực tiếp bên trong ZIP và không chỉ đưa riêng `index.html` lên GitHub.
- Mọi tệp riêng lẻ dưới 25 MiB. ZIP tổng lớn hơn 25 MiB: tải các tệp đã giải nén lên GitHub, không đưa nguyên ZIP qua nút Upload files.
- Sau khi cập nhật, nhấn Ctrl+F5; giao diện phải có nhãn V12 và mục Cấp thoát nước ghi đủ 56 trang.
