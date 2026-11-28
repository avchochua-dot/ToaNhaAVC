# Nội thất và quan sát BIM – V24.2

Bản cập nhật ngày 28/11/2026. Bố cục được dựng riêng theo 5 tờ phối cảnh người dùng cung cấp, đối chiếu trục và cao độ từ các mặt bằng KT1010–1017 hiện có. Không còn rải bàn làm việc tự động theo diện tích phòng.

## Đối chiếu theo tầng

| Tầng | Phối cảnh | Bố trí đã thay |
|---|---|---|
| Hầm | 7001 | Kho, kỹ thuật điện, máy tạo áp, phòng đệm và bao phòng bơm; giữ hệ xe / thiết bị kỹ thuật |
| 1 | 7002 | Quầy lễ tân, ghế khánh tiết, vận hành / trực PCCC, hành lang và khu máy phát / dầu |
| 2 | 7003 | Tủ và bệ trưng bày, bàn đào tạo, giường khám, phòng máy chủ, bàn họp Đảng đoàn |
| 3 | 7003 | Tủ thiết bị thí nghiệm, kệ dự án và kệ sách thư viện; bỏ bàn văn phòng rải sai công năng |
| 4–5 | 7003 | Tách phòng nghỉ 1A/1B, 2A/2B, phòng nghỉ nữ; giường, sofa, bàn ăn / họp theo từng khu |
| 6 | 7004 | 6 nhóm bàn ăn, quầy bếp, bàn soạn, kho thực phẩm, 3 bàn bóng bàn và ghế băng |
| 7 | 7004 | Cụm bàn HC-LĐ / KHVT, phòng trưởng phòng, phục vụ, giải lao và họp |
| 8 | 7004 | Cụm bàn phân xưởng / tổ, phòng máy chủ, trưởng phòng, kỹ thuật an toàn và DVKT |
| 9 | 7004 | Thủ quỹ, kế toán trưởng, cụm tài chính / QLDA; tách trưởng và thành viên Ban kiểm soát |
| 10 | 7005 | Một bàn lãnh đạo mỗi phòng, ghế khách / sofa, bàn họp; phòng nghỉ và WC riêng |
| 11 | 7005 | HĐQT, phòng nghỉ riêng; tách thư ký khỏi phòng họp HĐQT |
| 12 | 7005 | Khách, phục vụ, hậu cần sân khấu; sân khấu và 168 ghế chia 2 khối |
| Mái | 7005 | Giữ thiết bị mái; phân biệt phòng kỹ thuật thấp và mái tum +44,90 m |

Có 94 khu phòng được dựng / bố trí lại, 388 cụm nội thất; kết hợp 55 khu lõi và WC được giữ để có 149 biển phòng. Cụm nội thất gồm nhiều bộ phận: bàn, ghế, màn hình, tay vịn, ngăn kéo, nệm, gối, chân / bánh xe, kệ và sách. Mỗi cụm có mã, phòng, loại, vị trí, nguồn; các chi tiết hình học có kích thước biểu diễn theo mét.

## Cách sử dụng

Chọn Kiến trúc → chọn tầng. Ở bảng phải, mục Vật liệu & lớp mô hình có:

- **Chân thực**: vật liệu gỗ / gạch, ánh sáng dịu, bóng tiếp xúc và bóng đổ WebGL.
- **BIM kỹ thuật**: màu kỹ thuật, tắt bóng tiếp xúc; Canvas dự phòng có nét cạnh.
- **Nhẹ**: giảm độ phân giải và tắt bóng để dùng trên máy yếu.
- **Đối chiếu phối cảnh nội thất**: mở đúng tờ 7001–7005 của tầng đang chọn.

Nút **Biển phòng** vẫn bật / tắt riêng. **Quan sát tầng** mặc định dùng góc nhìn BIM ở tầm mắt. Camera giữ phương ngang, không quét qua lại hay tự ngước / cúi khi dừng. Chỉ rẽ theo tuyến hoặc theo thao tác nhìn quanh của người dùng. Có tăng / giảm tốc, giới hạn tốc độ quay, bo góc sau kiểm tra va chạm; nút ẩn bảng điều khiển và minimap vẫn dùng được.

## Phối hợp kỹ thuật

Các mô hình thiết bị nhìn trong kiến trúc là bản trình bày từ thiết bị kỹ thuật hiện có, không thêm một thiết bị vào bảng khối lượng. Giữ 13.271 mã phần tử kỹ thuật. Ba thiết bị SERVER, BMS-SERVER, RACK-2 được đưa về vùng phòng máy chủ tầng 2 thực tế trong mô hình. Vị trí gắn thiết bị báo cháy / đèn chỉ dẫn và các đầu nối, đoạn tuyến liên quan đến máy treo tường được tính lại theo tường / cửa mới, kèm kiểm tra thông mạng; các thay đổi được liệt kê trong báo cáo tích hợp. Vị trí máy treo tường tiếp tục dựa vào tường kiến trúc; phần tường trên cửa được nhận đúng khi vách chia thành nhiều đoạn.

Không ép nhân viên xuyên vách, nhảy qua lỗ sàn hoặc vào khoang mái thấp. Các vùng chưa có lối liên tục đủ rộng vẫn được ghi rõ trong danh sách quan sát. Bao phòng bơm dưới ramp và các phòng kỹ thuật mái thấp cần chốt mặt cắt / cao độ tiếp cận từ hồ sơ chi tiết trước khi dùng cho phối hợp thi công.

## Giới hạn độ chính xác

Bố cục và loại đồ dựa vào phối cảnh, còn trục / cao độ dựa vào mặt bằng. Hồ sơ đính kèm chưa có đầy đủ bản vẽ triển khai nội thất, lịch cửa, mã sản phẩm và bảng hoàn thiện; vì vậy kích thước sản phẩm, màu, vân gỗ, phụ kiện và một số khoảng lùi là mô phỏng để trình diễn. Đây là bản web 3D có dữ liệu đối tượng; không phải tệp RVT/IFC hay kết quả render ray tracing của Revit.

Bóng đổ và vật liệu đầy đủ cần trình duyệt có WebGL. Nếu WebGL không hoạt động, ứng dụng dùng Canvas dự phòng; các hiệu ứng GPU sẽ không giống bản WebGL.

## Tài liệu Autodesk đã tham khảo

1. [About Realistic Visual Style](https://help.autodesk.com/cloudhelp/2024/ENU/Revit-DocumentPresent/files/GUID-E84B38F7-CCD8-4F3E-B580-EE27A07D818A.htm): phối hợp bề mặt vật liệu, ánh sáng và bóng; phân biệt xem chân thực thời gian thực với ảnh render.
2. [Graphic Display Options](https://help.autodesk.com/cloudhelp/2024/ENU/Revit-DocumentPresent/files/GUID-6AFBA7D1-D5BC-4B80-B889-B6D2409CA875.htm): cạnh, khử răng cưa, bóng, phơi sáng và nguồn sáng.
3. [Edit Camera Positions and Views for a Walkthrough](https://help.autodesk.com/cloudhelp/2024/ENU/Revit-DocumentPresent/files/GUID-E1665709-05AE-455B-BBB5-C360F36E009D.htm): tách đường đi, vị trí camera và mục tiêu nhìn; áp dụng để loại động tác quét tự động gây khó quan sát.

Các nguyên tắc trên được áp dụng trong khả năng bộ dựng web hiện có, không sử dụng bộ render của Autodesk.
