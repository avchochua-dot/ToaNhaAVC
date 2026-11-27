# A Vương · PCCC V17

Ngày:26/11/2026 · Nguyễn Minh Phong.

V17 tích hợp PCCC vào nền V16. Mở `index.html` rồi chọn **10 · PCCC**. Các chức năng xem tầng, mặt cắt, đo, chụpPNG, chọn thiết bị, mở nguồn, lọc lớp, xuất JSON/CSV và quét giao nhau được dùng chung với các hệ cũ.

## Các nhóm đã dựng

- Chữa cháy nước:FP1 điện, FP2 diesel, JP bù, bình500L, van báo cháy, van tầng và công tắc dòng chảy,14 tủCH1, các nhánh sprinkler nối thiết bị với co tròn90°, trụ ngoài nhà/tiếp nước. Họng khô khác mạng thu xảHR.
- Báo cháy:IRIS4loop, đầu khói/nhiệt trên–dưới trần, MCP, còi đèn, loa, module. Có lớp quan hệ loop riêng; chưa gán địa chỉ hay circuit khi nguồn chưa xác định.
- CO₂:19 vùng,29 bình làm việc +29 bình dự phòng,20 đầu xả,19 tủFAEX, bình kích, bộ chọn chính/dự phòng, cảnh báo, xả tay/ABORT và công tắc áp riêng. Viewer chỉ tra cứu, không điều khiển hệ thực.
- EXIT, đèn sự cố hai bóng, biển thấp, bảng sơ đồ thoát nạn và thông tin thang chữa cháy. Các vùng/cụm chưa kiểm hết ký hiệu được giữ ở mức biểu diễn, xem bảng chênh bên dưới.
- Hút khói, tạo áp và khí bù:12 quạt, trục và nhánh theo tầng, van/miệng gió, tuyến riêng cho hầm/hội trường. Hành lang điển hình dùng nhánhT; không dùng hệ thông gió tiện nghi thay hệPCCC.

## Hồ sơ và phạm vi số hóa

Có đủ135 trang Q2.8,8 phần, với ảnh xem nhanh và ảnh phóng lớn ngoại tuyến. Trang075 được xoay đúng hướng. Có157 dòng vật tưKL01; đơn vị100m được giữ nguyên và có giá trị đổi sangm. Các tệp ghi nhận từng phần, điểm chưa thống nhất, dấuSHA-256 nguồn, tọa độ pixel và phương pháp đăng ký trục được đặt trong `docs/pccc`.

Đầu báo được nhận dạng từ từng mặt bằngBC01–14, bao gồm dải trước trụcA; các ký hiệu bị chữ đè được rà riêng. Vị tríXY vẫn là số hóa từscan, chưa phải tọa độCAD/Revit. Tuyến nối, cao độ chưa đủ chi tiết, kích thước thân sản phẩm, BOD và lỗ xuyên còn cần phối hợp. Vị trí có trong mô hình không tự chứng minh đủ danh mục, thủy lực, nguồn điện, khả năng bảo trì hoặc tuân thủ thiết kế.

## Phối hợp mái

Giữ bồn inox và các nhóm dàn nóng kế thừa. QuạtPCCC được phân theo mặt bằngtum/máiHK14/15. PAF03 lùi0,4m về phíaA so với tâm biểu diễn ban đầu; tuyếnSEF01 xuống trước khi rẽ vào trục; hai đầu xả được đề xuất tâm+47,80m. Đây là phương án hình học để kiểm tra, cần xác nhận mặt cắt/model.

Phép kiểm tra bao thiết bị và từng đoạn ống gió PCCC với bồn/dàn nóng đã dựng cho kết quả **0 bao thiết bị giao nhau, 0 tuyến gió gặp bao thiết bị**. Kết quả không xác nhận đã kiểm mọi cửa mở, khe bảo trì, nguồn thải nhiệt hoặc đạt mọi yêu cầu về khoảng cách.

## Đối chiếu số lượng

Có **1136 đầu phun đã số hóa**, so với **1224** đầu trênKL01. Chưa tự bổ sung vị trí chỉ để làm bằng số thống kê. Đèn, biển thấp, bình xách tay và quả cầu tự động còn cần đối chiếu hết phân loại/vị trí theo các tờ riêng. Một số tổng giữa mặt bằng, nguyên lý vàKL khác nhau nên chưa chốt một giá trị duy nhất.

| Hạng mục | KL01 | Đã dựng | Chênh |
|---|---:|---:|---:|
| Sprinkler hướng xuống | 854 | 819 | -35 |
| Sprinkler hướng lên | 346 | 295 | -51 |
| Hướng lên dưới ống gió | 24 | 22 | -2 |
| Tủ họng CH1 | 14 | 14 | 0 |
| Bơm điện | 1 | 1 | 0 |
| Bơm diesel | 1 | 1 | 0 |
| Bơm bù | 1 | 1 | 0 |
| Bình áp 500 L | 1 | 1 | 0 |
| CO₂ 45 kg/68 L, cả hai bộ | 58 | 58 | 0 |
| Tủ xả CO₂ | 19 | 19 | 0 |
| Đầu xả khí | 20 | 20 | 0 |
| Khói thường hệ khí | 19 | 19 | 0 |
| Nhiệt thường hệ khí | 25 | 26 | 1 |
| Khói địa chỉ dưới trần | 220 | 220 | 0 |
| Khói địa chỉ trên trần | 70 | 70 | 0 |
| Nhiệt địa chỉ | 62 | 62 | 0 |
| Nhiệt thường qua module CZ | 71 | 71 | 0 |
| Nút nhấn báo cháy | 26 | 26 | 0 |
| Còi đèn | 26 | 26 | 0 |
| Loa báo cháy | 26 | 26 | 0 |
| EXIT một mặt | 55 | 59 | 4 |
| EXIT chỉ hai hướng | 29 | 26 | -3 |
| Đèn sự cố hai bóng | 113 | 119 | 6 |
| Biển an toàn thấp | 75 | 56 | -19 |
| Quạt hút khói | 3 | 3 | 0 |
| Quạt cấp bù | 3 | 3 | 0 |
| Quạt tạo áp | 6 | 6 | 0 |
| Trụ ngoài nhà DN100 | 2 | 2 | 0 |
| Trụ tiếp nước | 3 | 3 | 0 |
| Họng khô DN65 | 13 | 13 | 0 |
| ABC 6kg xách tay (khác bảng ABC8/CO₂5) | 71 | 59 | -12 |
| Quả cầu ABC 6kg | 32 | 13 | -19 |

Dòng bằng số chỉ xác nhận phép đếm, không tự xác nhận bố trí và model. Phần tử tuyến, chạc và cổng nối không cộng thành số thiết bị của bảng này.

## Các điểm quan trọng còn cần chốt

- Bể342 m³ giai đoạn1 /54 m³ giai đoạn2, vị trí khoang và dung tích hữu dụng; ánh xạ với14 khoangW-PCCC theoQ2.5. Khối bểPCCC mới là ký hiệu nguyên lý, không dùng để quét va chạm hoặc cộng396 m³ vào dung tích đang có.
- JP:H80 theoCC15 /H85 theoKL; PAF03:20.100/21.000; PAF06 và dòngquạt17.100/975 chưa ánh xạ; aliasPAF04/05 vàCBK/CKB.
- Sâu tủCH1 180/200mm; MCP1250/1500mm; chênh áp20–50/25–50Pa; DN khíCO₂ củaT8 và máy phát khác giữa mặt bằng/bảng tính.
- MIO40FIREPUMP chỉ4 đầu vào giám sát. Địa chỉ, I/O, tải giữ/cắt, phản hồi van/quạt, chế độ ưu tiênCO₂ và trình tự xả tay/ABORT cần bảng nguyên nhân–kết quả xác nhận. Không dựng nút xả thực hoặc setpoint giả.
- BOD tương đối/tuyệt đối, vùng trần, xuyên ngăn cháy và khoảng thu–xả theo model thực. BảngSĐTN cần artwork đúng hướng nhìn; chưa có tờSĐTNtum/mái trong bộ này.

## Tệp và kiểm tra

Mã PCCC ở `js/fire-*.js`; giao diện ở `css/fire.css`; ảnh ở `images/fire`; nguồn/BOQ/ghi nhận ở `docs/pccc`. Dữ liệu và liên kết đầu nối xuất được qua các nútJSON/CSV. Khi không cóWebGL, toàn nhà dùng hình giản lược để thao tác; chọn tầng sẽ dùng hình chi tiết.

Các phép kiểm tra tự động kiểm nguồn đủ135 trang, ID/tọa độ hợp lệ, đầu nối khớp, các mạng nước–khô–HR–khí không trộn, CO₂ tách vùng, hình học co, chọn tầng/lọc lớp/cô lập/chọn thiết bị và giữ dữ liệuV16. Bằng chứng nằm trong `checks/fire-test-result.json`, `checks/fire-v17.json`, các báo cáoHVAC/mái và hướng dẫn `tests/README.md`. Việc kiểm tra này không thay kiểm định kỹ thuậtPCCC.

Đã xem trong trình duyệt: điều khiển tầng3, lọc hệPCCC, bảng số lượng, mở bản vẽHK04, góc phối hợp mái và bảng rà bao. Môi trường kiểm tra trình duyệt dùng bộ vẽCanvas dự phòng doWebGL không được cấp.

## Cài đặt

**Bản đầy đủ:**giải nén, giữ nguyên các thư mục rồi mở `index.html`.

**Bản cập nhật V16→V17:**chép đè toàn bộ nội dungZIP vào đúng thư mục đang chứa `index.html`V16. Không cần tải lại các ảnh cũ. Nếu mở quaGitHubPages, tải các tệp sau giải nén và làm mớiCtrl+F5. Mọi tệp riêng lẻ dưới25MiB.
