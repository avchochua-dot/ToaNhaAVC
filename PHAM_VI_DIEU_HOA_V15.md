# Trụ sở A Vương – Điều hòa và thông gió V15

Ngày 19/11/2026. Mã nguồn HTML / JavaScript ngoại tuyến, kế thừa bộ V14 hiện có. Bản phát hành bổ sung HVAC theo ba phần Quyển 2.9, tổng cộng **48 trang, 41 bản vẽ**. Giữ nút chụp PNG phía trên, phần cấp âm tường, đầu chờ, co bo và bồn inox sáng của V14.

## Mở và cập nhật

- Cài mới: giải nén `Tru_so_A_Vuong_3D_V15_GitHub.zip`, mở `index.html` bằng Chrome hoặc Edge. Giữ nguyên cấu trúc thư mục.
- Có V14: sao lưu thư mục cũ, giải nén `Cap_nhat_V14_len_V15.zip` vào đó và ghi đè đúng đường dẫn. Gói cập nhật cần toàn bộ V14, không chạy độc lập.
- Bấm **09 · Điều hòa / thông gió**. Chọn tầng hoặc các góc xem mái / hầm / WC; lọc lớp, nhóm dàn nóng; chọn thiết bị để xem thông số và nguồn.
- Nút **PNG** trên thanh đầu trang chụp góc nhìn hiện tại. Nút **Xuất dữ liệu HVAC** tải JSON của mô hình đang dựng. Không cần npm hoặc kết nối mạng để xem.
- Đưa lên GitHub: đưa các tệp đã giải nén lên đúng cấu trúc; không dùng nguyên ZIP làm trang web. Mỗi tệp riêng lẻ nhỏ hơn 25 MiB.

## Các phần đã bổ sung

| Hạng mục | Đã dựng / nội dung |
|---|---|
| Dàn lạnh | **96**: 73 giấu trần nối ống gió, 20 treo tường, 3 cassette |
| Nhóm dàn nóng | **9 nhóm**; VRF theo cặp tầng và hai hệ máy chủ độc lập T2 / T8 |
| Quạt cấp gió tươi | **12**, theo từng tầng T1–T12 |
| Quạt hút có vị trí rõ | **4**: hầm 25.000 m³/h, hai phòng bơm 550 m³/h, mái 9.100 m³/h |
| Quạt chưa định vị đủ | **35 × 550 m³/h**, giữ riêng trong đối chiếu, chưa rải vị trí giả |
| Gas | Hai mạng lỏng / hơi riêng, trục qua từng tầng, nhánh vào đúng nhóm ODU, cổng nối, co bo và nắp bịt nhánh không dùng |
| Nước ngưng | Nhánh D ngoài 27/34/42, bẫy nước biểu diễn, độ dốc, ba trục chính và đầu chờ ra thoát mưa |
| Gió | Hộp cấp / hồi cho máy nối ống gió, miệng gió, ống cứng / mềm, gió tươi, hút WC và hút hầm |
| Chi tiết | Cửa thăm, giá treo độc lập, bệ giảm chấn, hình thân máy / quạt / louver, máng bảo vệ gas mái |
| Điện / điều khiển | Tủ TD-AC, điều khiển có dây ở 1,20 m và quan hệ sơ đồ; đường quan hệ ẩn mặc định, không coi là tuyến cáp thi công |
| Tra cứu | 48 trang nguồn ngoại tuyến, ảnh thường và HD; đối chiếu số lượng, bảng đầu nối, danh sách thiết bị và điểm chưa thống nhất |

Số dàn lạnh từng tầng T1–T12: **6, 8, 6, 9, 9, 5, 8, 8, 8, 8, 10, 11**. Tên nhóm ODU là nhóm hệ thống; số vạch chia và quạt trên thân biểu diễn không dùng làm số module đặt hàng.

20 máy treo tường đã ghép mặt tường thật của mô hình; 40 nhánh gas lỏng / hơi vào các máy này có đoạn xuống nằm trong bề dày tường. Mặc định chỉ ẩn những phần hình học đã kiểm nằm trong khối tường; bật **Hiện nhánh gas trong tường** để xem lại. Phần qua trần và đầu nối còn có thể nhìn thấy.

Tầng 2 có điều chỉnh phân vùng Y tế / Máy chủ / Đảng đoàn theo H-1003B và mặt bằng kiến trúc để tạo đúng mặt tường đặt máy; thay cách chia phòng sơ bộ của nền cũ. Phần định vị ngang vẫn cần chốt theo kích thước kiến trúc.

Bảo ôn có công tắc hiển thị riêng, nhưng khối bao quét vẫn dùng cả lớp bảo ôn. Bộ lọc nhóm ODU tác động đồng thời đến hình hiện, danh sách và phạm vi quét.

## Kết quả kiểm tra phát hành

- Nạp đúng thứ tự tất cả script trong `index.html`, kiểm tra cú pháp JavaScript và tài sản được tham chiếu.
- Kiểm tra **1.644 quan hệ đầu nối đã khai báo**, không thấy khe hở lớn hơn 0,01 mm giữa tuyến và cổng. Đây là kiểm tọa độ khai báo, không thay việc xác nhận model / kích thước nozzle thực tế.
- Duyệt mạng gas độc lập: toàn bộ **96 dàn lạnh** đều đến đúng một nhóm dàn nóng của nó; không có nối chéo giữa nhóm trong mạng đã dựng.
- Kiểm tra 20 máy treo tường có tường đỡ; cả 40 nhánh gas xuống các máy có đoạn nằm trọn trong tường, kể cả bảo ôn. Có **142 phần tuyến** được phân loại nằm trong tường.
- Kiểm tra chiều dài từng đoạn ống mềm không vượt 3 m và tọa độ hình học hữu hạn.
- Thử sự kiện xem tầng, lọc nhóm, lớp bảo ôn, danh sách thiết bị, số lượng, đầu nối, nguồn H48, chọn thiết bị, xuất JSON và Reset.
- Dữ liệu đầy đủ của **2.860 phần tử MEP cũ**, gồm **1.826 phần tử cấp thoát nước**, khớp mã băm SHA-256 với V14 sau khi chuẩn hóa JSON. Không chỉ đối chiếu tổng số. Không thiếu tệp nguồn của V14.
- Quét thử HVAC với kết cấu tại T3 tạo **77 vị trí cần đối chiếu**, từ 709 khối bao; kết quả là sàng lọc AABB, chưa phải kết luận va chạm thi công. Có thể quét lại từng tầng trong ứng dụng.

Kiểm tra chạy bằng **Node VM, bộ DOM giả lập và bộ vẽ CPU hiện có của ứng dụng**. Đã xem ảnh CPU của T2, T3, T4, mái và hầm. Chưa kiểm tra giao diện CSS, tải PNG trên trình duyệt thật hoặc WebGL/GPU trong môi trường này. Kết quả chi tiết nằm trong `checks/`.

## Phạm vi hình học và các điểm cần chốt

Đây là mã nguồn hoàn chỉnh để xem, tra cứu và phối hợp mô hình theo hồ sơ đã đọc. Thân máy, kích thước nozzle, một số XY, cỡ tuyến nhánh và BOD là hình biểu diễn từ scan, chưa phải bộ family sản phẩm hay mô hình thi công được phê duyệt. Vị trí và số lượng miệng gió phân phối trong hình không thay bảng khối lượng nguồn. Không dùng chiều dài tuyến tự dựng thay chiều dài thống kê.

Đầu chờ ngưng được ghi đúng hướng thoát mưa theo nguồn; chưa tự nối sang ống phân / thoát xám hoặc gán vào một trục mưa V14 khi chưa định vị đủ. Máng gas tôn 2 mm tách khỏi máng điện nhẹ 1,2 mm. Khối lượng nguồn 95 bộ chia gas và 73 hộp gió được giữ trong dữ liệu; số fitting hình học không được ghi thành số lượng đặt hàng.

- **ODU-T9+10: 141 / 145,6 kW**: Gas, mặt bằng mái và thống kê ghi 141 kW; bảng điện tum H-0007 ghi phụ tải lạnh 145,6 kW, công suất điện 45,89 kW. Mô hình giữ 141 kW và cả giá trị bảng điện để đối chiếu. Nguồn: H6, H12, H44, H48.
- **Mã EAF-B1-01 bị lặp**: Cùng mã cho quạt 550 và 25.000 m³/h. Mô hình tách mã nội bộ theo vị trí, giữ nguyên nhãn nguồn. Nguồn: H19, H48.
- **35 quạt 550 m³/h chưa định vị đủ**: H-2003 ghi FAF-1F-12F, số lượng 35. Chưa tự phân bổ hoặc đổi thành EAF. Xem dòng chưa dựng trong bảng số lượng. Nguồn: H48.
- **T2: công suất / mạch P10**: Hai máy 11,2 kW đào tạo khác dòng 14 kW trong bảng tủ; P10 có chỗ ghi dự phòng. Không tự sửa số liệu bảng điện. Nguồn: H10, H21, H29, H39, H48.
- **T5: tên quạt trong bảng điện**: Bảng tủ tầng 5 còn ghi FAF-4F-01; mặt bằng dùng chung T4–5 và thống kê xác nhận hai quạt. Nguồn: H12, H22, H48.
- **Nhánh nước ngưng ghi i=0,0%**: H-1004B tại phòng nghỉ phía trục 1 có nhãn 0,0%, khác ghi chú ≥1%. Tuyến biểu diễn dùng độ dốc 1% để xem, đánh dấu cần chốt, không thay nhãn nguồn. Nguồn: H16, H40.
- **Chiều dài ngưng: tiêu đề ghi mm**: H-2003 ghi D ngoài 27/34/42, giá trị 202/725/198 nhưng tiêu đề chiều dài (mm). Chưa tự đổi thành m hoặc DN. Nguồn: H48.
- **PN10 và CLASS 1**: Bảng khối lượng ghi uPVC PN10, chi tiết ghi CLASS 1. Cần xác nhận vật tư thực. Nguồn: H47, H48.
- **Điểm đấu nước ngưng khác phạm vi chi tiết**: H-1018/H-1002B chỉ điểm về thoát mưa; H-2002 có chi tiết điển hình vào WC. Ba điểm cuối chỉ đặt đầu chờ tại vùng nguồn, chưa nối tùy ý vào trục V14 khi chưa chốt đầu nối. Nguồn: H8, H36, H38, H47.
- **Mốc mái +44,850 / +44,900**: Mặt bằng ghi +44,850, mặt cắt ghi đỉnh mái tum +44,900. Mô hình dùng mặt đặt máy +44,850 và lưu riêng mốc đỉnh. Nguồn: H35, H37, H44.
- **Số lõi điều khiển 0,75 mm²**: Mặt bằng có 2C×0,75; bảng thống kê ghi 3C×0,75. Không thay nhánh nguồn 2C×2,5+E2,5 bằng dây điều khiển. Nguồn: H29, H30, H48.
- **Bảo ôn và máng ngoài trời**: Chi tiết ống gió ghi 15/12 mm; hình dàn giấu trần có lớp bảo ôn/tiêu âm 50 mm. Máng gas ngoài trời t=2 mm khác máng ELV t=1,2 mm. Chưa đồng nhất vật tư. Nguồn: H46, H47, H48.
- **BOD / nozzle / lỗ xuyên cần phối hợp**: XY theo scan; cốt tim/đáy biểu diễn theo không gian trần, không là BOD đã được ghi đủ trên nguồn. Model hãng, bán kính phụ kiện, khoảng bảo trì và lỗ xuyên chưa chốt; quét chỉ bao hình. Nguồn: H16, H17, H35, H36, H46, H47.
- **BMS chưa có bảng điểm HVAC chi tiết**: Giữ PC/hub/LAN và bus theo sơ đồ VRF. Chưa tạo địa chỉ BACnet, điểm điều khiển hoặc logic vận hành trực tiếp. Nguồn: H7, H9.

## Cấu trúc mã nguồn bổ sung

- `js/hvac-data.js`: danh mục 96 dàn lạnh, nhóm ODU, quạt, thông số / bảng nguồn, điểm đối chiếu.
- `js/hvac-refs.js`: liên kết 48 trang ảnh nguồn.
- `js/hvac-geometry.js`: sinh hình học, cổng và các mạng kết nối.
- `js/hvac-review.js`, `css/hvac.css`: nút 09, bộ lọc, kiểm tra và xuất dữ liệu.
- `DOI_CHIEU_DIEU_HOA_V15.json`: dữ liệu số hóa có thể kiểm tra ngoài ứng dụng.
- `tools/build_hvac_data.py`: tái tạo dữ liệu; `tools/build_hvac_assets.py`: tạo ảnh từ ba PDF gốc nếu cần.
- `tests/` và `checks/`: mã kiểm tra, phạm vi kiểm tra và kết quả phát hành.
- `docs/AVuong_HVAC_Ghi_nhan_...md`: ba bản ghi nhận đọc hồ sơ.

Các hệ cũ vẫn nằm trong thư mục nguồn ban đầu. Mục 08 tiếp tục dùng dữ liệu / bảng kiểm V14. Các điểm tồn tại kế thừa của kiến trúc, kết cấu, điện và cấp thoát nước vẫn theo báo cáo của từng phiên bản.
