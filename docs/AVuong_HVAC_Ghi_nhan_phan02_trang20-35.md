# A Vương - Ghi nhận hồ sơ điều hòa không khí, phần 02

Ngày đọc: 19/11/2026. Nguồn: `9. QUYỂN 2.9 - HỆ THỐNG ĐIỀU HÒA KHÔNG KHÍ_phan02_trang20-35.pdf`, 16 trang, tương ứng trang 20-35 của hồ sơ. PDF là bản scan, không có lớp chữ. Đã xem toàn bộ trang và phóng lớn các mặt bằng, thông số quạt, nhãn dàn lạnh, mái và mặt cắt trục gas.

Đọc nối tiếp bản ghi nhận phần 01, trang 1-19. Tổng phạm vi đã đọc: 35 trang. Lượt này là nạp hồ sơ và đối chiếu, chưa cập nhật code V14.

## 1. Chỉ mục thực tế của phần 2

| Trang hồ sơ | Nội dung | Mã bản vẽ |
|---:|---|---|
| 20 | Thông gió tầng 1 | TDAV-CDC-01-BV-H-1002A |
| 21 | Thông gió tầng 2, 3 | TDAV-CDC-ZZ-BV-H-1003A |
| 22 | Thông gió tầng 4, 5 và tầng 6 | TDAV-CDC-ZZ-BV-H-1004A |
| 23 | Thông gió tầng 7, 8 | TDAV-CDC-ZZ-BV-H-1005A |
| 24 | Thông gió tầng 9, 10 | TDAV-CDC-ZZ-BV-H-1006A |
| 25 | Thông gió tầng 11, 12 | TDAV-CDC-ZZ-BV-H-1007A |
| 26 | Thông gió tum thang, mái | TDAV-CDC-ZZ-BV-H-1008A |
| 27 | Cấp nguồn ĐHKK & thông gió tầng hầm | TDAV-CDC-B1-BV-H-1009 |
| 28 | Cấp nguồn ĐHKK & thông gió tầng 1 | TDAV-CDC-01-BV-H-1010 |
| 29 | Cấp nguồn ĐHKK & thông gió tầng 2, 3 | TDAV-CDC-ZZ-BV-H-1011 |
| 30 | Cấp nguồn ĐHKK & thông gió tầng 4, 5 và tầng 6 | TDAV-CDC-ZZ-BV-H-1012 |
| 31 | Cấp nguồn ĐHKK & thông gió tầng 7, 8 | TDAV-CDC-ZZ-BV-H-1013 |
| 32 | Cấp nguồn ĐHKK & thông gió tầng 9, 10 | TDAV-CDC-ZZ-BV-H-1014 |
| 33 | Cấp nguồn ĐHKK & thông gió tầng 11, 12 | TDAV-CDC-ZZ-BV-H-1015 |
| 34 | Cấp nguồn ĐHKK & thông gió tum, mái; bố trí cụm dàn nóng và trunking | TDAV-CDC-ZZ-BV-H-1016 |
| 35 | Mặt cắt trục đứng ống gas | TDAV-CDC-ZZ-BV-H-1017 |

**Thứ tự thực trong tệp:** sau H-1008A là nhóm cấp nguồn H-1009...1016 rồi H-1017. Không tự gán các trang 27-33 thành nhóm H-1002B...1008B chỉ vì thứ tự trong danh mục phần 1.

Theo danh mục đã đọc ở trang 4, vẫn cần nhận / đọc nhóm mặt bằng điều hòa H-1002B...1008B, H-1018 (nước ngưng và gió thải), H-1019 (louver), H-2001 / H-2002 (chi tiết), H-2003 (thống kê). Những thông tin chưa có không được coi là đã chốt chỉ vì mặt bằng thông gió / cấp nguồn có hình dàn lạnh.

## 2. Tổ chức các mạng gió

### Gió tươi

Mỗi tầng 1-12 có quạt FAF lấy gió qua FAL tại mặt ngoài phía trục 5, gần dải hành lang A-B / trục B. Phía hút có ghi lọc bụi và lưới chống côn trùng. Ống FAD chạy dọc phía hành lang rồi chia vào các phòng / đầu cấp gió tươi của dàn lạnh; phải theo nhánh cụ thể của từng tầng, không nối sang miệng hồi RAG.

| Tầng | Nhãn quạt trên mặt bằng | Lưu lượng, m³/h | Áp suất ghi, Pa | Trang |
|---|---|---:|---:|---:|
| 1 | FAF-1F-01 | 850 | 200 | 20 |
| 2 | FAF-2F-01 | 1.800 | 200 | 21 |
| 3 | FAF-3F-01 | 1.900 | 200 | 21 |
| 4, 5 | FAF-4,5F-01, tờ dùng chung hai tầng | 1.100 mỗi tầng biểu diễn | 200 | 22 |
| 6 | FAF-6F-01 | 1.100 | 200 | 22 |
| 7 | FAF-7F-01 | 1.250 | 200 | 23 |
| 8 | FAF-8F-01 | 950 | 200 | 23 |
| 9 | FAF-9F-01 | 1.250 | 200 | 24 |
| 10 | FAF-10F-01 | 800 | 200 | 24 |
| 11 | FAF-11F-01 | 800 | 200 | 25 |
| 12 | FAF-12F-01 | 2.500 | 200 | 25 |

Các FAF này ghi 220 V / 1 pha / 50 Hz. Ví dụ FAL: tầng 1 700x250, tầng 2-3 1300x400, tầng 12 1200x400 mm. Đây là thông số trên nguồn; chưa tự suy ra cấp lọc, loại lọc hoặc công suất động cơ từ lưu lượng.

Các cỡ FAD đọc được có 100x100, 150x150, 200x150, 200x200, 250x200, 300x200, 300x250, 300x350, 400x250, 550x250 mm và nhánh tròn Ø100 / Ø150 / Ø200 tại các vị trí khác nhau. Không gán một tiết diện chung cho toàn tầng.

### Gió cấp và hồi điều hòa

Các mặt bằng thể hiện dàn lạnh nối hộp / đầu nối mềm và các nhánh mềm tới SAG / RAG. Có các cỡ miệng 450x450, 600x600, 800x800, 1200x150, 1400x150 mm; ống mềm tương ứng xuất hiện Ø250, Ø300, Ø350. Phải dùng đúng kích thước tại từng đầu máy / nhánh, không suy rằng mọi miệng cùng cỡ hay cùng số lượng.

Hình mũi tên trên máy, vị trí cấp / hồi và VCD cần được giữ khi dựng. Phân biệt máy nối ống gió với máy treo tường và cassette; không đặt một khối máy chung rồi nối tất cả bằng cùng một hình ống.

Tầng 6 có ba dàn lạnh 16 kW tại khu ăn uống và hai dàn cassette 14 kW ở khu thể thao. Tờ này chưa là căn cứ tự thêm chụp hút bếp / quạt hút bếp riêng ở khu pha chế.

### Hút vệ sinh

Hai WC lõi có các TEG, thường ghi 300x300 + OBD; nhánh TED chạy về vùng hộp kỹ thuật gần trục 3-4/C, có ký hiệu FD + VCD tại chỗ đấu. Các phòng phục vụ / WC riêng ở tầng cao có thêm nhánh; không chỉ nhân một WC điển hình cho mọi tầng.

Ví dụ các nhãn trên hình: TED 150x150, 200x150, 250x200, 350x200; kích thước trục / chỗ chuyển thể hiện 250x200 ở tầng 1, 400x300 ở tầng 2-3, 450x400 ở tờ tầng 4-5, 500x500 tại một số tầng sau, 550x550 tại tờ tầng 9. Cần theo mặt cắt H-1018 để chốt các chỗ thay đổi; không coi kích thước trục là hằng số.

Mái có **EAF-TUM-01: 9.100 m³/h, 450 Pa, 380 V / 3 pha / 50 Hz**, nằm tại vùng phía trục C trên mái tum. Phải đọc nối với trục gió thải và chi tiết, không gộp quạt này với FAF cấp gió tươi hay quạt hầm 25.000 m³/h.

## 3. Vị trí và số hình dàn lạnh đã đối chiếu

Mặt bằng thông gió và cấp nguồn cùng chỉ một tập thiết bị. Cần liên kết nhiều nguồn vào cùng đối tượng, không tạo thêm máy chỉ vì thấy máy ở hai tờ khác nhau.

Bảng dưới đếm sơ bộ các vị trí dàn lạnh từ hai nhóm mặt bằng; công suất là **công suất lạnh**, chưa phải thống kê khối lượng H-2003 và không dùng thay bảng điện. Các nhãn IDU-Tn lặp ở nhiều máy, cần thêm định danh vị trí / phòng trong mô hình.

| Tầng | Số vị trí đếm sơ bộ | Nhóm công suất lạnh ghi trên mặt bằng, kW | Nguồn |
|---|---:|---|---|
| 1 | 6 | 16x2; 14x1; 9x3 | Trang 20, 28 |
| 2 | 8 | 16x3; 14x2; 11,2x2; 2,8x1 | Trang 21, 29 |
| 3 | 6 | 16x2; 11,2x4 | Trang 21, 29 |
| 4 | 9 | 11,2x5; 5,6x4 | Trang 22, 30, tờ dùng chung T4-5 |
| 5 | 9 | 11,2x5; 5,6x4 | Trang 22, 30, cần gắn đúng tầng |
| 6 | 5 | 16x3; 14x2 | Trang 22, 30 |
| 7 | 8 | 16x1; 9x5; 5,6x2 | Trang 23, 31 |
| 8 | 8 | 16x2; 14x1; 11,2x2; 7,1x2; 4,5x1 | Trang 23, 31 |
| 9 | 8 | 14x1; 11,2x3; 7,1x3; 3,6x1 | Trang 24, 32 |
| 10 | 8 | 16x1; 11,2x2; 9x2; 3,6x3 | Trang 24, 32 |
| 11 | 10 | 11,2x1; 9x3; 7,1x1; 5,6x1; 3,6x4 | Trang 25, 33 |
| 12 | 11 | 14x7; 11,2x2; 7,1x2 | Trang 25, 33 |

Tổng đếm sơ bộ: 96 vị trí. Chưa coi đây là số máy / chủng loại đã chốt đặt hàng. Loại thân, hướng máy, đầu gas, đầu ngưng và chỗ bảo trì còn phải kiểm trên mặt bằng điều hòa / chi tiết và model sản phẩm.

Những vùng cần giữ riêng khi phối hợp:

- Tầng 1: hai máy 16 kW tại đại sảnh, hai máy 9 kW phòng khánh tiết, một 9 kW ở sảnh thang và một cassette 14 kW phòng vận hành / trực chống cháy.
- Tầng 2: phòng truyền thông 2 máy 16 kW; đào tạo 2 máy 11,2 kW; Đảng đoàn 16 kW; y tế 2,8 kW; phòng máy chủ 2 máy 14 kW. Có ODU-T2 14 kW ngoài phía C, vùng giữa trục 3-4. Không tự nối cả hai máy chủ vào một dàn nóng độc lập nếu chưa lần tuyến gas.
- Tầng 4-5: bốn phòng nghỉ nhỏ có máy 5,6 kW; các phòng sinh hoạt / phòng nghỉ lớn dùng các máy 11,2 kW ở vị trí khác nhau. Một hình mặt bằng dùng cho hai tầng, nhưng cao độ và ID nội bộ phải tách theo tầng.
- Tầng 8 có hai vị trí 11,2 kW tại vùng máy chủ; một hệ độc lập liên quan ODU-T8 đặt mái. Phải phân biệt với mạng VRF phục vụ các phòng khác.
- Tầng 10-11: phòng làm việc và phòng nghỉ có dàn lạnh riêng; WC riêng có nhánh hút riêng, không kéo ống cấp gió lạnh xuyên vào WC để khớp vị trí máy.
- Tầng 12: hội nghị có bảy vị trí 14 kW, sảnh giải lao hai vị trí 11,2 kW, phòng khách hai vị trí 7,1 kW.

## 4. Cấp điện và bố trí mái

Các tờ H-1009...1016 cho nhãn mạch Pn/TĐ AC-m. Tủ tầng nằm tại vùng phòng kỹ thuật điện cạnh lõi WC. Ví dụ T1 có P4, P5 cấp hai máy sảnh; P6, P7 ở khánh tiết; P8 ở sảnh thang; P9 ở phòng vận hành; P10 ở quạt gió tươi. Pn chỉ có nghĩa khi đi kèm tên tủ / tầng, không phải mã thiết bị duy nhất toàn nhà.

Trên mặt bằng xuất hiện tuyến ghi 2C x 0,75 mm² và 2C x 1,25 mm²; bảng tủ ở phần 1 lại ghi nhánh dàn lạnh CU/PVC/PVC 2C x 2,5 mm² + E2,5. Cần phân biệt đúng mạch nguồn, điều khiển máy / điều khiển có dây và kiểm hồ sơ điện; chưa tự thay cỡ 2,5 bằng 1,25 trong dữ liệu kế thừa.

H-1009 tầng hầm đối chiếu P1/TĐ AC-1 với quạt 25.000 m³/h; P2 và P3 với hai quạt 550 m³/h. Nhãn quạt EAF-B1-01 vẫn lặp giữa hai đối tượng như đã ghi ở phần 1, không vì lặp nhãn mà hợp nhất thiết bị.

H-1016 xác định khu dàn nóng trên mái tum, chủ yếu vùng trục 1-4/B-C. Các cụm ghi ODU-T1+2 165 kW, T3+4 158 kW, T5+6 138 kW, T7+8 151 kW, T9+10 141 kW, T11 68 kW, T12 138 kW và ODU-T8 11,2 kW. Cụm trên mái là tổ hợp nhiều hình module; không coi một nhãn ODU là mặc định một module đơn.

Trunking trên mái có nhãn 500x200, 300x200 và 200x200 mm. Khi dựng cần phân biệt hình bao trunking với từng cặp ống / dây bên trong, bảo đảm đầu nối vào máy, chỗ rẽ, hướng thải nóng và khoảng bảo trì. Chưa có model hãng / kích thước chi tiết để xác nhận toàn bộ khoảng hở.

Tủ TĐ AC-13 ở vùng phòng kỹ thuật tum thang, không đặt tùy ý cạnh mọi dàn nóng vì cùng có nhãn tầng mái.

## 5. Mặt cắt trục gas và cao độ

H-1017 trình bày ba dải liên tiếp của cùng hệ trục, không phải ba trục độc lập để nhân ba số lượng. Các cặp gas đứng cạnh vùng tường, có các chỗ bẻ / đổi hướng theo từng đoạn, lấy nhánh ra tại các tầng. Không dựng các ống đứng rời nhau chỉ để trông giống hình.

Các mốc ghi trực tiếp trên mặt cắt:

| Mốc | Cao độ, m |
|---|---:|
| Đỉnh mái tum | +44,900 |
| Tum thang | +43,200 |
| Tầng 12 | +39,000 |
| Tầng 11 | +35,700 |
| Tầng 10 | +32,400 |
| Tầng 9 | +29,100 |
| Tầng 8 | +25,800 |
| Tầng 7 | +22,500 |
| Tầng 6 | +18,900 |
| Tầng 5 | +15,600 |
| Tầng 4 | +12,300 |
| Tầng 3 | +9,000 |
| Tầng 2 | +5,700 |

Đáy phần mặt cắt nhận được thể hiện tới tầng 2 và đoạn ống tiếp xuống dưới; chưa dùng nó để tự chốt hình chuyển ngang tầng 1.

H-1008A / H-1016 có mốc mặt bằng mái **+44,850 m**, trong khi H-1017 ghi **đỉnh mái tum +44,900 m**. Hai tên mốc khác nhau; cần phân biệt mặt hoàn thiện / đỉnh kết cấu / vị trí máy, không tự coi là cùng mặt phẳng hoặc dịch toàn bộ hệ 50 mm.

Mặt cắt có nhiều nhãn Ø19,1 x 41,3 và các nhãn Ø15,9 x 28,6, Ø9,5 x 15,9. Sơ đồ H-0001 có các cặp khác theo từng hệ. Phải lần theo hệ / nhánh trước khi thống nhất đường kính, không gán mọi trục cùng cặp Ø19,1 / Ø41,3 chỉ vì nhãn lặp trong mặt cắt. Vị trí XY thực và lỗ xuyên phải phối hợp mặt bằng / kết cấu; không lấy tọa độ trên hình mặt cắt làm tọa độ mặt bằng.

## 6. Điểm đối chiếu được cập nhật

1. **ODU-T9+10:** mặt bằng mái H-1016 tiếp tục ghi 141 kW, cùng giá trị với sơ đồ điều khiển H-0004. Bảng điện tum H-0007 ở phần 1 ghi phụ tải lạnh 145,6 kW và công suất điện 45,89 kW. Chưa loại bỏ một trong hai giá trị lạnh.
2. **Tầng 2:** mặt bằng H-1011 ghi hai dàn lạnh phòng đào tạo 11,2 kW, trong bảng H-0005 các hàng P3/P4 ghi 14 kW. Mặt bằng còn thể hiện dàn lạnh 14 kW thứ hai ở phòng máy chủ với nhãn P10/TĐ AC-2, trong khi hàng P10 ở bảng tủ ghi dự phòng. Cần lần tiếp mặt bằng gas, đấu nối điều khiển và bảng khối lượng.
3. **Tầng 4-5:** nhãn P ở mặt bằng và số thứ tự trong bảng tủ có chỗ lặp; chỉ giữ nhãn nguồn như dữ liệu tham chiếu, không sử dụng trực tiếp làm khóa ID duy nhất.
4. **Cỡ dây:** giữ riêng các giá trị trên mặt bằng với cỡ dây trong bảng tủ, xác định vai trò mạch trước khi đưa vào dữ liệu điện.
5. **Trục gas:** nhãn cặp đường kính trong mặt cắt cần khớp với từng hệ trên nguyên lý; không giải quyết bằng đổi tất cả ống về cùng một cỡ.
6. **Cao độ mái:** phân biệt +44,850 của mặt bằng và +44,900 đỉnh mái tum; chưa tự đồng nhất.
7. **Vị trí miệng gió / nhánh máy:** có thể số hóa XY từ các mặt bằng đã nhận, nhưng chưa chốt mọi BOD, lớp cách nhiệt, hộp nối, ty treo, cửa thăm, lỗ xuyên và kích thước hãng. Không tự xuyên cột / dầm để khớp đầu thiết bị.

## 7. Hướng nối tiếp khi nhận phần còn lại

Tiếp tục đọc H-1002B...1008B nếu có trong tệp sau để chốt tuyến gas / nước ngưng ngang và bộ chia. Đọc H-1018 để nối trục nước ngưng / gió thải theo cao độ; H-1019 để gắn louver đúng mặt đứng; H-2001 / H-2002 để dựng đầu nối, treo đỡ, bẫy nước, xuyên sàn / tường và H-2003 để đối chiếu số lượng.

Khi bổ sung mô hình: một thiết bị liên kết nhiều nguồn; tách mạng gas đôi, nước ngưng, FAD, cấp / hồi, TED và điện / điều khiển; nối qua đầu chờ / cổng thực của máy và phụ kiện. Tuyến trên tường / trên trần phải theo cách lắp nguồn và không gian kiến trúc thực, không chỉ ẩn bằng bộ lọc để che lỗi định vị.
