# A Vương - Ghi nhận hồ sơ điều hòa không khí, phần 01

Ngày đọc: 19/11/2026. Nguồn: `9. QUYỂN 2.9 - HỆ THỐNG ĐIỀU HÒA KHÔNG KHÍ_phan01_trang01-19.pdf`, 19 trang; hồ sơ thiết kế bản vẽ thi công phát hành 08/2025. Đã xem toàn bộ trang, phóng lớn sơ đồ, bảng điện, ghi chú và mặt bằng. PDF là bản scan không có lớp văn bản; thông số dưới đây được đọc từ ảnh.

Ghi nhận này phục vụ nối tiếp công việc mô hình BIM A Vương. Chưa sửa code V14 ở lượt đọc này. Chưa coi 19 trang đầu là toàn bộ hồ sơ điều hòa; cần đọc tiếp các mặt bằng, mặt cắt trục, chi tiết và bảng thống kê.

## 1. Chỉ mục đã nhận

| Trang PDF | Nội dung | Mã bản vẽ |
|---:|---|---|
| 1 | Bìa Quyển 2.9 | Không gán mã thiết bị từ phối cảnh bìa |
| 2 | Tổng hợp hồ sơ dự án | Danh mục chung |
| 3 | Trang phân mục thông tin chung | Trang phân mục |
| 4 | Danh mục bản vẽ điều hòa | Danh mục 41 bản vẽ |
| 5 | Trang phân mục 2.9.1 sơ đồ nguyên lý | Trang phân mục |
| 6 | Sơ đồ nguyên lý ống gas | TDAV-CDC-ZZ-BV-H-0001 |
| 7 | Sơ đồ nguyên lý điện điều khiển | TDAV-CDC-ZZ-BV-H-0002 |
| 8 | Sơ đồ nguyên lý ống nước ngưng | TDAV-CDC-ZZ-BV-H-0003 |
| 9 | Điều khiển trung tâm hệ VRF | TDAV-CDC-XX-BV-H-0004 |
| 10 | Tủ điện tầng hầm + 1 và tầng 2 | TDAV-CDC-ZZ-BV-H-0005 |
| 11 | Tủ điện tầng 3, 4 | TDAV-CDC-ZZ-BV-H-0006 |
| 12 | Tủ điện tầng 5, 6, tum | TDAV-CDC-ZZ-BV-H-0007 |
| 13 | Tủ điện tầng 7, 8 | TDAV-CDC-ZZ-BV-H-0008 |
| 14 | Tủ điện tầng 9, 10 | TDAV-CDC-ZZ-BV-H-0009 |
| 15 | Tủ điện tầng 11, 12 | TDAV-CDC-ZZ-BV-H-0010 |
| 16 | Ghi chú chung, 30 mục | TDAV-CDC-XX-BV-H-0011 |
| 17 | Ký hiệu | TDAV-CDC-XX-BV-H-0012 |
| 18 | Trang phân mục 2.9.2 điều hòa & thông gió | Trang phân mục |
| 19 | Mặt bằng thông gió tầng hầm, tỷ lệ ghi 1:100 | TDAV-CDC-B1-BV-H-1001 |

Theo danh mục trang 4, phần chưa có trong tệp này gồm các mặt bằng thông gió tầng 1 đến mái H-1002A...1008A, điều hòa H-1002B...1008B, cấp nguồn H-1009...1016, mặt cắt trục gas H-1017, nước ngưng / gió thải H-1018, louver H-1019, chi tiết H-2001 / H-2002 và thống kê H-2003. Chưa lấy số lượng / tọa độ từ những bản chưa nhận.

## 2. Hệ điều hòa và kết nối điều khiển

Sơ đồ có hệ VRF với các cụm dàn nóng theo nhóm tầng; dàn lạnh có nhiều hình thức, không dùng một mẫu duy nhất cho mọi phòng. Có các dàn lạnh nối ống gió, cassette, treo tường / áp trần được phân biệt bằng ký hiệu. Phải đối chiếu mặt bằng để xác định đúng loại và vị trí từng máy.

### Các cụm dàn nóng theo trang 9

| Nhãn nguồn | Công suất lạnh ghi trên sơ đồ điều khiển trung tâm, kW |
|---|---:|
| ODU-T1+2 | 165,0 |
| ODU-T3+4 | 158,0 |
| ODU-T5+6 | 138,0 |
| ODU-T7+8 | 151,0 |
| ODU-T9+10 | 141,0 |
| ODU-T11 | 68,0 |
| ODU-T12 | 138,0 |
| ODU-T2 | 14,0 |
| ODU-T8 | 11,2 |

Đây là nhãn cụm trên sơ đồ, không phải số module dàn nóng thực lắp và không phải công suất điện. Chưa chốt kích thước thân / hãng / mã model từ các hình tượng trưng.

Trang 9: PC nối switching hub bằng LAN; bộ điều khiển trung tâm và bộ mở rộng cũng nối LAN. Tuyến từ các bộ này ra thiết bị ghi 2 x 1,25 mm²; nguồn cho bộ điều khiển ghi 1 pha 100-240 V. Trang 7 thể hiện mạng điều khiển các dàn lạnh / dàn nóng với tuyến ghi 2C x 1,25 mm².

Danh mục trang 4 gọi H-0004 là kết nối BACnet, nhưng tên tờ thực ở trang 9 là điều khiển trung tâm VRF. Tờ này chưa cho đủ đối tượng / địa chỉ điểm BMS, gateway hay BACnet/IP hoặc MS/TP để lập bảng điểm hoặc tự nối vào DDC hiện có. Khi phối hợp phải giữ rõ hai thông tin này và đọc thêm hồ sơ BMS.

## 3. Gas lạnh

Trang 6 thể hiện các cặp đường kính, gồm Ø6,4/Ø12,7; Ø9,5/Ø15,9; Ø9,5/Ø19,1; Ø9,5/Ø22,2; Ø12,7/Ø28,6; Ø15,9/Ø28,6; Ø19,1/Ø34,9; Ø19,1/Ø41,3 mm. Giữ riêng từng đường trong cặp, không biến thành một đường ống đơn có đường kính trung bình. Cỡ thực tại từng đoạn phải truy theo đúng nhánh và đối chiếu hãng; chưa tự quy đổi về DN.

Theo ghi chú trang 16: ống gas chạy trên tường phải chôn âm; chạy trên trần phải treo độc lập. Cách nhiệt cao su dày ít nhất 13 mm, lớp chống ẩm bên ngoài; đoạn ngoài trời đặt trong trunking tráng kẽm cùng các tuyến được quy định. Khi tính bao hình phải tính cả cách nhiệt và trunking, không chỉ tim ống đồng.

Ghi chú còn yêu cầu thổi nitơ 99,99% khi hàn và giữ đường ống khô, sạch, kín. Đây là yêu cầu hồ sơ, chưa xác nhận thi công thực tế.

## 4. Nước ngưng

Trang 8 thể hiện ba tuyến đứng gom nước ngưng và các nhánh từng tầng, có ký hiệu PVC cùng các cỡ D27, D34, D42 và i=1,0% ở các đoạn đọc rõ. Giữ cách ghi cỡ D của nguồn, chưa tự gán DN tương đương. Đáy sơ đồ ghi gom xuống tầng hầm và về hệ thoát nước mưa tòa nhà; chưa có đủ tọa độ, cao độ cuối để tự nối vào một điểm trong hệ cấp thoát nước V14.

Theo trang 16:

- Vật liệu nước ngưng là uPVC, có cách nhiệt bên ngoài trừ quy định khác.
- Độ dốc đường xả tối thiểu 1%; cao độ phải theo từng tuyến và yêu cầu thiết bị.
- Cao su cách nhiệt tối thiểu 10 mm; ống treo độc lập bằng ty và bộ treo.
- Dàn lạnh âm trần có bẫy nước xả ngưng; chú ý bẫy mùi / bẫy nước khi cần.

Khi dựng phải nối từ đầu xả của máy qua bẫy và nhánh có dốc tới trục. Chưa đủ căn cứ ấn định đồng loạt cao độ toàn nhà hoặc nối xuyên cột / dầm để khớp hình.

## 5. Cấp điện điều hòa / thông gió

Các tủ lấy nguồn từ busway, nguồn ghi AC 220/380 V - 50 Hz, dây cấp 5. Bảng ghi riêng công suất điện ở cột kW và công suất lạnh trong nhãn phụ tải; phải lưu thành hai trường khác nhau.

| Tủ / phạm vi | Thiết bị đầu vào ghi trên sơ đồ | Tổng công suất điện ghi bảng, kW | Quạt cấp gió tươi ghi bảng, m³/h |
|---|---|---:|---:|
| TĐ AC-1, hầm + tầng 1 | MCB-3P 25 A | 6,766 | FAF-1F-01: 850 |
| TĐ AC-2 | MCB-3P 32 A | 5,792 | FAF-2F-01: 1.800 |
| TĐ AC-3 | MCB-3P 25 A | 1,544 | FAF-3F-01: 1.900 |
| TĐ AC-4 | MCB-3P 25 A | 1,474 | FAF-4F-01: 1.100 |
| TĐ AC-5 | MCB-3P 25 A | 1,474 | Bảng vẫn ghi FAF-4F-01: 1.100, cần đối chiếu mã |
| TĐ AC-6 | MCB-3P 25 A | 1,644 | FAF-6F-01: 1.100 |
| TĐ AC-7 | MCB-3P 25 A | 1,540 | FAF-7F-01: 1.250 |
| TĐ AC-8 | MCB-3P 32 A | 1,816 | FAF-8F-01: 950 |
| TĐ AC-9 | MCB-3P 25 A | 1,730 | FAF-9F-01: 1.250 |
| TĐ AC-10 | MCB-3P 25 A | 1,584 | FAF-10F-01: 800 |
| TĐ AC-11 | MCB-3P 25 A | 1,511 | FAF-11F-01: 800 |
| TĐ AC-12 | MCB-3P 25 A | 2,651 | FAF-12F-01: 2.500 |
| TĐ AC-13, tum | MCCB-3P 630 A | 281,12 | EAF-TUM-01: 9.100 m³/h, là quạt hút |

Các nhánh dàn lạnh thường ghi MCB-1P 16 A, cáp CU/PVC/PVC 2C x 2,5 mm² + E2,5 và ống D20. Không áp chung cho dàn nóng / các quạt khác. Ví dụ dàn nóng T2 có nhánh 25 A riêng, công suất điện 3,84 kW.

Tủ AC-13 có các công suất điện dàn nóng lần lượt: ODU-T1+2 50,45; T3+4 48,17; T5+6 40,00; T7+8 34,99; T9+10 45,89; T11 15,34; T12 40,00; ODU-T8 2,78 kW. Quạt EAF-TUM-01 3,0 kW và dự phòng 0,5 kW. Cáp / MCCB từng nhánh khác nhau, không suy ra theo hình dàn nóng.

## 6. Thông gió tầng hầm, trang 19

- Tuyến gió thải chính chạy dọc khu đỗ xe phía trục B, chuyển hướng xuống phía C gần vùng trục 4, nối thiết bị hút tại vùng phía đông lõi thang.
- Các nhãn kích thước đoạn đọc rõ: EAD-800x300, EAD-800x350, EAD-1200x350, EAD-1000x450 mm. Trang 16 quy định kích thước ống gió là kích thước trong ống.
- Miệng EAG 1000x200, ghi NOS:16. Phải đối chiếu phân bố đủ 16 chiếc theo mặt bằng / chi tiết trước khi dựng số lượng chính thức.
- Quạt hút chính ghi EAF-B1-01, 25.000 m³/h, 300 Pa, 380 V / 3 pha / 50 Hz; bảng điện trang 10 ghi công suất điện 5,0 kW.
- Hai quạt tại vùng phòng bơm sinh hoạt / phòng bơm PCCC: nhãn EAF-B1-01 và EAF-B1-02, mỗi quạt 550 m³/h, 220 V / 1 pha / 50 Hz. Bảng điện ghi 0,1 kW mỗi chiếc.
- Nhãn EAF-B1-01 bị dùng cả cho quạt chính và một quạt nhỏ; khi tạo ID nội bộ phải phân biệt đối tượng và giữ nguyên nhãn nguồn kèm cờ cần đối chiếu.
- Cao độ trên mặt bằng: khu đỗ xe -3,340 m; sảnh thang -3,300 m. Không dùng hai giá trị đó làm cao độ đáy ống gió. Tờ này chưa chốt đầy đủ BOD của tuyến gió.

Chưa tự coi quạt thông gió này là đầy đủ chức năng hút khói / liên động PCCC. Cần đọc tiếp các mặt bằng, mặt cắt, mô tả vận hành và hồ sơ liên quan.

## 7. Quy tắc lắp đặt và ký hiệu để nối tiếp mô hình

Theo trang 16-17:

- Bộ điều khiển có dây ở cao độ 1.200 mm trên sàn hoàn thiện.
- Thiết bị giấu trần phải có cửa thăm; phải kiểm không gian bảo trì, không chỉ sự khớp đầu nối.
- Ống mềm không dài quá 3 m. Gió cấp / hồi phải cách nhiệt chống đọng sương; ghi chú có giới hạn tổn thất nhiệt 5% công suất lạnh thiết bị.
- Miệng gió / lưới ghi kích thước cổ; vị trí phải phối hợp trần / kiến trúc. Ghi chú cho phép điều chỉnh trong phạm vi nêu 1,5 m trước thi công; đây không phải tọa độ 3D đã chốt.
- Xuyên sàn / tường phải bịt kín phù hợp, thiết bị phải có giảm chấn, quạt cần tiêu âm khi vượt yêu cầu ồn.
- Ghi chú yêu cầu dàn nóng có khả năng hoạt động ở nhiệt độ ít nhất 52°C; không coi đây là nhiệt độ cài đặt phòng.
- R: gas lạnh; D: nước ngưng; SAD: gió cấp; RAD: gió hồi; FAD: gió tươi; TED: gió thải toilet; EAF: quạt hút khí thải; FAF: quạt cấp gió tươi.
- NRD: van một chiều; V.D: van chỉnh gió; MFD: van chống cháy có mô tơ; F.D: van chống cháy; T.V: cánh hướng dòng. Có ký hiệu lọc, tiêu âm, bộ chia gas, miệng slot, miệng hồi, louver kèm lưới chống côn trùng.
- Trang 17 phân biệt BOD cho ống gió và ký hiệu COP cho ống nước. Khi quy đổi tọa độ Y phải đối chiếu mốc cao độ trong hình chi tiết, không dùng lẫn cao độ đáy ống gió và cao độ của đường ống nước.

Danh sách ký hiệu có nhiều loại thiết bị; sự có mặt trong bảng ký hiệu không chứng minh tất cả loại đó đều được lắp trong công trình.

## 8. Điểm cần đối chiếu và phạm vi tiếp theo

1. **ODU-T9+10:** trang 9 / H-0004 ghi 141,0 kW lạnh; bảng điện tum trang 12 / H-0007 ghi phụ tải lạnh 145,6 kW. Công suất điện cùng hàng là 45,89 kW. Giữ hai giá trị lạnh theo nguồn, chưa tự chọn một số.
2. **Mã quạt lặp / nhầm tầng:** EAF-B1-01 dùng hai vị trí / công suất khác nhau; dòng quạt tầng 5 còn ghi FAF-4F-01. Chưa tự sửa nhãn thiết kế.
3. **Số nhánh và công suất dàn lạnh:** cần đối chiếu H-0001 / H-0002 / H-0003 với từng bảng AC, mặt bằng và H-2003; đặc biệt tầng 2 có số nhánh biểu diễn cần rà tiếp. Không lấy số hình trên sơ đồ làm ngay bảng khối lượng.
4. **BACnet / BMS:** giữ sự khác nhau giữa tên trong danh mục và tờ thực; chưa tự tạo gateway, địa chỉ hay danh sách điểm điều khiển.
5. **Vị trí / cao độ:** hiện chỉ có mặt bằng thông gió hầm; chưa nhận mặt bằng điều hòa các tầng, vị trí chính xác các dàn nóng, bộ chia gas, hướng máy, cửa gió, lỗ chừa, BOD, kích thước thân và chi tiết treo.
6. **Nối nước ngưng vào hệ thoát:** cần chốt trục gom, bẫy, điểm đấu và cao độ từ phần mặt bằng / mặt cắt tiếp theo; không nối hình học tùy ý vào ống WC.

Khi nhận thêm tài liệu sẽ tiếp tục từ chỉ mục này, cập nhật thông số nguồn và cờ đối chiếu trước khi bổ sung hệ điều hòa vào code.
