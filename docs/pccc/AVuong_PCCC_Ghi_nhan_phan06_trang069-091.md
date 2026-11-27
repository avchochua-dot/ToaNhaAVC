# A VƯƠNG - Ghi nhận hồ sơ PCCC, phần 06: trang 069-091

Ngày ghi nhận: 26/11/2026. Mục đích: tiếp tục tích lũy dữ liệu thiết kế để dựng mô hình BIM và phối hợp các hệ trụ sở A Vương. Nối tiếp năm phần trước; chưa chỉnh sửa mã nguồn V16 trong lần đọc này.

## 1. Nguồn và phạm vi đọc

- Tệp: `8. QUYỂN 2.8 - PCCC_phan06_trang069-091.pdf`.
- Mã nguồn: `libfile_83aab141be7c819191bfcd18e450ebf1`.
- 23 trang scan, không có lớp văn bản trích xuất; đã xem toàn bộ 23 trang, phóng to các mặt bằng, thông số, bảng tính, sơ đồ, thuyết minh và khung tên.
- Kích thước: 85.325.123 byte. SHA-256: `d20c02659de900bea634cbcf0e428dfdb5786e0b3a1ebb2018c1d03bb93f0ebb`.
- Trang tổng 075, mặt bằng khí tầng 9, bị xoay ngược trong bản scan; đã xoay hình xem để đọc đúng. Không sửa tệp nguồn.
- Khung tên các tờ kỹ thuật ghi phát hành **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**.
- Công trình: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Giữ địa danh theo hồ sơ gốc, không tự cập nhật thông tin khung tên.

Phần này bổ sung mặt bằng CO₂ tầng 3 đến tum, bảng tính lượng khí, sơ đồ điều khiển và thuyết minh vận hành; sau đó bắt đầu hệ EXIT và chiếu sáng sự cố hầm đến tầng 7. Các số liệu là dữ liệu đọc từ hồ sơ, chưa phải kết quả kiểm định hiện trạng, tính toán lại hệ thống hoặc kết luận thẩm định thiết kế. Các mô tả liên động được lưu để đối chiếu thiết kế, không phải hướng dẫn thao tác khẩn cấp hay cấu hình tủ thực tế.

## 2. Chỉ mục đủ 23 trang

| Trang PDF | Trang tổng | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 069 | CCK-04 | Mặt bằng chữa cháy khí tầng 3 |
| 2 | 070 | CCK-05 | Mặt bằng chữa cháy khí tầng 4 |
| 3 | 071 | CCK-06 | Mặt bằng chữa cháy khí tầng 5 |
| 4 | 072 | CCK-07 | Mặt bằng chữa cháy khí tầng 6 |
| 5 | 073 | CCK-08 | Mặt bằng chữa cháy khí tầng 7 |
| 6 | 074 | CCK-09 | Mặt bằng chữa cháy khí tầng 8, gồm phòng máy chủ |
| 7 | 075 | CCK-10 | Mặt bằng chữa cháy khí tầng 9, scan xoay 180° |
| 8 | 076 | CCK-11 | Mặt bằng chữa cháy khí tầng 10 |
| 9 | 077 | CCK-12 | Mặt bằng chữa cháy khí tầng 11 |
| 10 | 078 | CCK-13 | Mặt bằng chữa cháy khí tầng 12 |
| 11 | 079 | CCK-14 | Mặt bằng chữa cháy khí tầng tum |
| 12 | 080 | CCK-15 | Bảng tính lượng chất chữa cháy CO₂; sơ đồ nguyên lý nhóm một bình |
| 13 | 081 | CCK-16 | Sơ đồ nguyên lý nhóm 5, 4 và 2 bình; giao diện điều khiển |
| 14 | 082 | CCK-17 | Thuyết minh và lưu đồ hoạt động hệ CO₂ |
| 15 | 083 | Không có mã tờ kỹ thuật | Trang phân phần: HỆ THỐNG ĐÈN EXIT - SỰ CỐ |
| 16 | 084 | EX-01 | Mặt bằng EXIT - sự cố tầng hầm |
| 17 | 085 | EX-02 | Mặt bằng EXIT - sự cố tầng 1 |
| 18 | 086 | EX-03 | Mặt bằng EXIT - sự cố tầng 2 |
| 19 | 087 | EX-04 | Mặt bằng EXIT - sự cố tầng 3 |
| 20 | 088 | EX-05 | Mặt bằng EXIT - sự cố tầng 4 |
| 21 | 089 | EX-06 | Mặt bằng EXIT - sự cố tầng 5 |
| 22 | 090 | EX-07 | Mặt bằng EXIT - sự cố tầng 6 |
| 23 | 091 | EX-08 | Mặt bằng EXIT - sự cố tầng 7 |

Các mặt bằng ghi tỷ lệ 1/100. Không dùng tỷ lệ mặt bằng để đo các sơ đồ nguyên lý hoặc lấy kích thước thân bình/tủ từ biểu tượng.

## 3. Trang 069-079, CCK-04 đến CCK-14 - Mặt bằng CO₂ tầng 3 đến tum

### 3.1 Nhận dạng hệ và hình học

- Tiếp tục bảng ký hiệu đã có ở CCK-01/02/03: **S = đầu báo khói quang thường**, **H = đầu báo nhiệt gia tăng thường**, đầu phun xả khí, bình **CO₂ 45 kg/68 L**, bảng đèn di tản, bảng đèn xả khí và tủ trung tâm điều khiển xả khí.
- Đầu báo thường của hệ khí có quan hệ với tủ xả; không tự dùng lại địa chỉ S/H trên loop báo cháy địa chỉ của bộ tờ BC.
- Chuỗi trục 1-5: **5700 + 2500 + 5200 + 10200 = 23600 mm**. Chuỗi A-C: **11700 + 10600 = 22300 mm**.
- Lõi phòng kỹ thuật điện tầng 3-12 chủ yếu ở vùng gần trục 1-2/C, cạnh WC nam, bên dưới phòng kỹ thuật nước. Vị trí cụm bình, tủ và bảng đèn phải lấy theo từng mặt bằng, không chỉ theo tên phòng.
- Tại tum, phòng kỹ thuật điện được bảo vệ nằm **bên phải sảnh thang, gần trục 3-4/C**, khác vị trí lặp tầng điển hình. Cụm bình được vẽ ở vùng phòng kỹ thuật nước bên trái và tuyến dẫn sang phòng điện bên phải.

### 3.2 Số bình đọc theo nhãn mặt bằng mới

| Nguồn | Tầng/khu vực | Bình chính | Bình dự phòng | Ghi nhận tại vùng bảo vệ |
|---|---|---:|---:|---|
| CCK-04, trang 069 | Kỹ thuật điện T3 | 1 | 1 | Một S, một H, một đầu xả theo biểu tượng |
| CCK-05, trang 070 | Kỹ thuật điện T4 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-06, trang 071 | Kỹ thuật điện T5 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-07, trang 072 | Kỹ thuật điện T6 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-08, trang 073 | Kỹ thuật điện T7 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-09, trang 074 | Kỹ thuật điện T8 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-09, trang 074 | Máy chủ T8 | 2 | 2 | Một S, hai H, một đầu xả; tuyến được ghi DN25 trên mặt bằng |
| CCK-10, trang 075 | Kỹ thuật điện T9 | 1 | 1 | Một S, một H, một đầu xả; đã đọc sau khi xoay hình |
| CCK-11, trang 076 | Kỹ thuật điện T10 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-12, trang 077 | Kỹ thuật điện T11 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-13, trang 078 | Kỹ thuật điện T12 | 1 | 1 | Một S, một H, một đầu xả |
| CCK-14, trang 079 | Kỹ thuật điện tum | 1 | 1 | Một S, một H, một đầu xả; bình và phòng xả ở hai phía sảnh |
| **Cộng riêng phần 06** | **12 vùng** | **13** | **13** | **26 bình vật lý theo nhãn** |

Số bình trong bảng là số đọc từ nhãn; số đầu báo/đầu xả là kiểm đếm biểu tượng để đối chiếu. Chưa thay thế BOQ được xác nhận. Các bình dự phòng là bình vật lý riêng, không cộng vào lượng khí của một lần xả làm việc.

### 3.3 Phòng máy chủ tầng 8

- Nằm phía trên gần trục 4-5/A, bên cạnh phòng trưởng phòng 3. Mặt bằng có kích thước vùng phòng khoảng **4600 × 3305 mm**; bảng tính CCK-15 dùng **4,60 × 3,30 m**.
- Cụm **2 bình chính + 2 bình dự phòng** được vẽ ngoài vùng phòng máy chủ, ở phía phòng kỹ thuật và an toàn; tủ xả và cảnh báo đặt theo cửa/vách phòng máy chủ.
- Tuyến ống từ cụm bình đi vào đầu xả trong phòng máy chủ; mặt bằng ghi **DN25**. Hai H và một S ở cùng vùng phòng này không có nghĩa là bảo vệ bằng khí toàn bộ phòng kỹ thuật và an toàn bên ngoài.
- CCK-09 bổ sung căn cứ cho khoảng trống sprinkler ở phòng máy chủ T8 trên CC-09 phần 05. Đã có hệ CO₂ riêng tại đây; không tự chèn đầu nước để lấp chỗ trống.
- Tuyến nét đứt nối đầu báo và tuyến ống khí phải được lưu riêng. Không biến đường cáp đầu báo thành ống hoặc nối S/H trực tiếp vào đường khí.

### 3.4 Phòng điện tum và những vị trí dễ đặt nhầm

- CCK-14 ghi phòng kỹ thuật điện phía phải, có đầu báo/đầu xả và bảng cảnh báo tại cửa. Phòng kỹ thuật lớn phía trái không được coi là cùng một vùng xả chỉ vì nằm cạnh cụm bình.
- Tuyến từ cụm bình phía phòng kỹ thuật nước đi qua vùng sảnh tới phòng điện; cần bổ sung Z, ống lồng/chèn bịt và chi tiết giá đỡ khi dựng.
- Không kéo nguyên cụm khí tầng điển hình lên tum tại trục 1-2/C. Không đặt bộ bình ở tâm phòng xả để rút ngắn đường ống so với bản vẽ.
- Các nhãn kết nối trung tâm báo cháy chỉ cho biết có giao diện, chưa có địa chỉ module hoặc chân terminal.

## 4. Trang 080, CCK-15 - Bảng tính lượng chất chữa cháy CO₂

### 4.1 Phạm vi và ngày của bảng

- Bảng mang tên **BẢNG TÍNH LƯỢNG CHẤT CHỮA CHÁY KHÍ CO₂**, có ngày **11/06/2025** trong thân bảng; khung tên tờ vẫn ghi **20/5/2025**. Cần giữ cả hai mốc để xác nhận revision áp dụng.
- Có **11 dòng loại phòng**, trong đó dòng “phòng kỹ thuật điện tầng 2-8” đại diện bảy tầng, dòng “tầng 10-12” đại diện ba tầng. Không cộng 11 dòng như 11 phòng vật lý duy nhất.
- Bảng có các trường L/W/H, chu vi, diện tích, thể tích, Aᵥ = P×H + 2×S, Aₒᵥ, Vz, Vg, Kᵦ và m. Đơn vị ở một số ô tiêu đề bị không thống nhất với tên đại lượng/công thức: Aᵥ ghi %, Vz ghi L, Vg ghi bar, Kᵦ ghi kg và m ghi kg/L. Không tự dùng hàng đơn vị này làm schema tính toán đã xác nhận.
- Aₒᵥ, Vz và Vg đều được điền 0,0 cho các dòng. Đây là giá trị của bảng, chưa phải kết quả kiểm tra độ kín phòng hoặc xác nhận không có lỗ mở thực tế.

### 4.2 Thông số hình học và kết quả m đọc từ bảng

| STT | Loại phòng | L × W × H theo bảng (m) | S (m²) | V phòng (m³) | Kᵦ theo bảng | m theo bảng |
|---:|---|---|---:|---:|---:|---:|
| 1 | Bơm PCCC | 5,10 × 4,30 × 3,30 | 21,93 | 72,4 | 1,2 | 86,206 |
| 2 | Kỹ thuật điện hầm B1 | 2,50 × 3,10 × 3,30 | 7,75 | 25,6 | 1,2 | 34,073 |
| 3 | Máy phát điện T1 | 7,82 × 3,12 × 3,90 | 24,40 | 95,2 | 2,0 | 186,867 |
| 4 | Bồn dầu T1 | 3,30 × 1,75 × 3,30 | 5,78 | 19,1 | 2,0 | 44,633 |
| 5 | Kỹ thuật điện T1 | 3,81 × 1,84 × 3,90 | 9,23 | 36,0 | 1,2 | 45,245 |
| 6 | Máy chủ T2 | 4,80 × 5,05 × 3,00 | 24,24 | 72,7 | 2,25 | 162,945 |
| 7 | Kỹ thuật điện T2-8, mỗi tầng | 3,81 × 1,84 × 3,00 | 7,01 | 21,0 | 1,2 | 29,167 |
| 8 | Máy chủ T8 | 4,60 × 3,30 × 3,00 | 15,18 | 45,5 | 1,2 | 56,916 |
| 9 | Kỹ thuật điện T9 | 3,81 × 1,84 × 3,20 | 7,01 | 22,4 | 1,2 | 30,887 |
| 10 | Kỹ thuật điện T10-12, mỗi tầng | 3,81 × 1,84 × 3,00 | 7,01 | 21,0 | 1,2 | 29,167 |
| 11 | Kỹ thuật điện tum thang | 3,81 × 1,84 × 1,50 | 7,01 | 10,5 | 1,2 | 16,266 |

m là cột mang tên “khối lượng chất chữa cháy”. Các trị số được chép theo bảng; chưa sử dụng làm kết quả tính lại hoặc chứng nhận lượng khí cần thiết. Chiều cao **1,50 m** của phòng điện tum là dữ liệu đầu vào bảng tính cần đối chiếu với thể tích phòng kín/kiến trúc, không dùng làm chiều cao tầng tum. Các chiều cao 3,00/3,20/3,30/3,90 m cũng là chiều cao vùng tính, không mặc định là chênh cốt hai sàn.

Riêng dòng **kỹ thuật điện T1**, L×W đọc là 3,81×1,84 = **7,0104 m²**, trong khi cột S ghi **9,23 m²** và V ghi **36,0 m³**. Hai giá trị S/V trong bảng phù hợp nhau khi dùng H=3,90 m, nhưng chưa khớp cặp L/W. Giữ nguyên cả hai nhóm số và cần xác nhận kích thước vùng tính; không tự đổi S/V, m hoặc số bình đã chọn.

### 4.3 Chọn bình, đầu phun và đường kính theo bảng

Tất cả dòng chọn loại bình **45 kg - 68 L**. Lưu lượng đầu phun được ghi theo đơn vị **kg/10 s** trong bảng, không phải kg/s.

| STT | Loại phòng | Thường trực | Dự phòng | Số đầu xả | Lưu lượng mỗi đầu, theo cột kg/10 s | Cỡ đầu phun | Ống chính |
|---:|---|---:|---:|---:|---:|---|---|
| 1 | Bơm PCCC | 2 | 2 | 1 | 90,00 | DN20 | DN20 |
| 2 | Điện B1 | 1 | 1 | 1 | 45,00 | DN15 | DN15 |
| 3 | Máy phát T1 | 5 | 5 | 2 | 112,50 | DN20 | DN32 |
| 4 | Bồn dầu T1 | 1 | 1 | 1 | 45,00 | DN15 | DN15 |
| 5 | Điện T1 | 2 | 2 | 1 | 90,00 | DN20 | DN20 |
| 6 | Máy chủ T2 | 4 | 4 | 1 | 180,00 | DN25 | DN25 |
| 7 | Điện T2-8 | 1/tầng | 1/tầng | 1/tầng | 45,00 | DN15 | DN15 |
| 8 | Máy chủ T8 | 2 | 2 | 1 | 90,00 | DN20 | DN20 |
| 9 | Điện T9 | 1 | 1 | 1 | 45,00 | DN15 | DN15 |
| 10 | Điện T10-12 | 1/tầng | 1/tầng | 1/tầng | 45,00 | DN15 | DN15 |
| 11 | Điện tum | 1 | 1 | 1 | 45,00 | DN15 | DN15 |

Cỡ DN của đầu phun trong bảng chưa xác định đường kính lỗ tiết lưu hoặc mã đầu phun hãng. Không dựng lỗ phun DN20/DN25 bằng cách coi DN kết nối là đường kính lỗ xả. Cột kg/10 s chưa thay thế đường cong xả hay kiểm chứng thời gian xả thực tế.

### 4.4 Tổng hợp có phạm vi, chưa chốt BOQ

- Phần 05 đã ghi bảy vùng B1/T1/T2: **16 chính + 16 dự phòng**.
- Phần 06 có 12 vùng mới: **13 chính + 13 dự phòng**.
- Theo nhãn các mặt bằng CCK-01 đến CCK-14: **19 vùng, 29 chính + 29 dự phòng = 58 bình vật lý CO₂ 45 kg/68 L**.
- Mở rộng đúng các dòng gộp của bảng CCK-15 cũng cho **29 + 29**; không cộng bình kích ở sơ đồ nguyên lý vào số bình chữa cháy 45 kg này.
- Số bình và phạm vi nhóm ở CCK-16 còn cần đối chiếu như mục 5.3. Do đó tổng 58 được lưu là **tổng tạm theo mặt bằng/bảng tính**, chưa phải BOQ cuối cùng.
- Không cộng tổng 58 này vào tổng 69 bình xách tay của phần 05 như thể cùng một loại thiết bị. Hai tổng thuộc hai nhóm tài sản và chức năng khác nhau.

### 4.5 Khác biệt cỡ ống đã thấy

| Vùng | Mặt bằng | Bảng CCK-15 | Trạng thái |
|---|---|---|---|
| Máy chủ T8 | CCK-09 ghi DN25 tại tuyến vào đầu xả | Ống chính DN20, cỡ đầu DN20 | Cần xác nhận tuyến/đoạn và revision |
| Máy phát T1 | CCK-02 phần 05 có nhãn DN40 và nhánh DN25 | Ống chính DN32, cỡ đầu DN20 | Cần đối chiếu lại sơ đồ đẳng trục và tính thủy lực |
| Phòng điện tầng điển hình | Mặt bằng phần lớn biểu diễn ngắn, không chú đủ DN trên mọi đoạn | DN15 cho các nhóm T2-8/T9/T10-12/tum | Chưa gán DN15 cho mọi đoạn góp/đầu bình chỉ từ dòng loại phòng |

Không tự sửa một nguồn để khớp nguồn khác hoặc chọn cỡ lớn hơn làm mặc định. Giữ nguồn từng giá trị và đánh dấu cần đối chiếu.

## 5. Trang 080-081, CCK-15/16 - Nguyên lý bộ bình và điều khiển

### 5.1 Bốn cấu hình được vẽ

| Khối nguyên lý | Bộ bình ghi trên sơ đồ | Nhãn phạm vi dưới khối |
|---|---|---|
| CCK-15 | 1 bình chính + 1 bình dự phòng, 45 kg/68 L | Phòng bồn dầu T1 và phòng KT tum thang |
| CCK-16, trái | 5 chính + 5 dự phòng | Phòng MPĐ T1 |
| CCK-16, giữa | 4 chính + 4 dự phòng | Phòng máy chủ T2 |
| CCK-16, phải | 2 chính + 2 dự phòng | Chú thích gộp: “PHÒNG MÁY CHỦ TẦNG 8; TẦNG 1-12 / PHÒNG BƠM PCCC; PHÒNG KỸ THUẬT ĐIỆN HẦM B1” |

Các bộ chính/dự phòng có hàng bình và các tuyến riêng, van/thiết bị kích, nhãn E và PS ở cụm kích/giám sát. Lưu đồ CCK-17 gọi phần kích hoạt là van điện bình kích. Chưa có đủ thông số để chốt dung tích/chất nạp các bình kích nhỏ hoặc coi đó là bình chữa cháy 45 kg.

### 5.2 Các giao diện tủ xả trên sơ đồ

Khối tủ được ghi **FAEX**. Chưa dùng chữ này để khẳng định hãng/model tủ khi chưa có danh mục sản phẩm.

| Nhóm | Nhãn/chức năng được thể hiện |
|---|---|
| Đầu vào phát hiện | ZONE 1 và ZONE 2, có thiết bị đầu báo và phần tử cuối tuyến theo biểu tượng |
| Nguồn | 220 V AC; 24 V DC; tiếp địa |
| Giao diện tòa nhà | Kết nối đến báo cháy tòa nhà |
| Cảnh báo di tản | EVC, đèn cảnh báo xả khí di tản khẩn cấp |
| Cảnh báo cấm vào | DNE, đèn cảnh báo xả khí cấm vào |
| Âm thanh/ánh sáng | Còi báo cháy; còi kết hợp đèn báo xả khí |
| Đầu ra xả | Kích hoạt van điện **24 V DC**, ghi **DELAY 30S** |
| Giám sát | Áp lực bình khí; xả khí; chú giải có module giám sát công tắc áp lực xả khí |
| HVAC/cửa gió | “NGẮT ĐIỀU HÒA/CỬA GIÓ”, ghi phần cấp của bên khác theo chú dẫn |
| Nút thao tác tại chỗ | Nút ấn xả khí; nút ấn tạm dừng xả khí |

Bảng ký hiệu phân biệt đầu khói thường, nhiệt thường, nút trì hoãn thường, nút kích hoạt thường, chuông, còi/đèn xả, tủ xả, đèn di tản, đèn xả, module giám sát áp lực, cáp tín hiệu, cáp cấp nguồn, tủ địa chỉ và bình khí. Không gộp toàn bộ thành thiết bị địa chỉ trên loop IRIS.

Hai ZONE phát hiện trong sơ đồ không đồng nghĩa hai phòng xả; là các mạch trong khối bảo vệ được biểu diễn. Sơ đồ biểu diễn ký hiệu khói/nhiệt theo dạng tổng quát, chưa xác định thứ tự đầu cuối/mạch của từng S/H trên mặt bằng hoặc trị số phần tử cuối tuyến.

### 5.3 Phạm vi cụm 2 + 2 cần làm rõ

Khối bên phải CCK-16 dùng một cấu hình 2 + 2 cho chú thích nhiều vùng, trong đó có cụm chữ “TẦNG 1-12” chưa ghi rõ tên phòng đi kèm. Mặt bằng và bảng tính lại phân biệt:

- Bơm PCCC, điện T1, máy chủ T8: **2 + 2**.
- Điện hầm B1, điện T2-12: **1 + 1** tại từng vùng.

Chưa xác định khối CCK-16 là chi tiết điển hình cho nhóm nào, có lược bớt cấu hình một bình hay chưa cập nhật chú thích. Không tự nhân cụm 2 + 2 cho mọi phòng điện tầng 1-12. Tổng 58 ở mục 4.4 giữ căn cứ mặt bằng/bảng tính và trạng thái chưa chốt với sơ đồ gộp.

## 6. Trang 082, CCK-17 - Thuyết minh và lưu đồ CO₂

### 6.1 Điều kiện phát hiện tự động theo nguồn

- Thuyết minh nêu hai tín hiệu đồng thời trong **cùng một khu vực bảo vệ**; đoạn chi tiết gọi rõ **một đầu dò nhiệt và một đầu dò khói**.
- Một tín hiệu khói **hoặc** nhiệt trước hết tạo cảnh báo; không tự coi một đầu báo tác động là lệnh xả.
- Hai đầu báo ở hai phòng khác nhau không được ghép để đạt điều kiện cùng vùng. Chưa diễn giải “hai tín hiệu” thành hai đầu khói bất kỳ hoặc bất kỳ hai thiết bị trên toàn nhà.
- Lưu đồ vẽ tín hiệu thứ nhất khói, tín hiệu thứ hai nhiệt; thuyết minh một tín hiệu lại cho phép khói hoặc nhiệt đến trước. Cần xác nhận logic tủ có yêu cầu thứ tự hay chỉ yêu cầu đủ hai loại tín hiệu; không mặc định phải khói trước mới hợp lệ.

### 6.2 Các trạng thái và đầu ra được mô tả

| Điều kiện/trạng thái | Nội dung ghi theo CCK-17 | Dữ liệu còn cần chốt |
|---|---|---|
| Một tín hiệu | Hiển thị vùng/đầu báo đang tác động; gửi cảnh báo 1 tới tủ chữa cháy, cảnh báo nhân viên giám sát; chuông, đèn chớp và cảnh báo di tản trong vùng | Mạch đầu báo, địa chỉ giao diện và các đầu ra cụ thể từng tủ |
| Điều khiển khi cảnh báo | Thuyết minh nêu các điều khiển cần thiết như ngắt nguồn khóa cửa, dừng HVAC nếu có | Cửa/khóa/quạt/MFD cụ thể, thời điểm tác động và phản hồi |
| Đủ hai tín hiệu cùng vùng | Còi/đèn xả khí, bảng cảnh báo cấm vào; bắt đầu thời gian trễ | Giá trị cài từng vùng và điều kiện khóa/liên động |
| Tạm dừng trong đếm ngược | Nút tạm dừng ngăn việc xả trong thời gian đếm theo thuyết minh; khi nhả sẽ có khoảng trễ được cài đặt thêm trước xả | Dừng/giữ/khởi động lại timer, giá trị trễ sau nhả và ưu tiên tín hiệu |
| Hết thời gian trễ | Tín hiệu tới van điện/bình kích và bộ bình; khí theo tuyến tới phòng bảo vệ | Xác nhận điều kiện cho phép, bộ bình đang chọn, giám sát hỏng mạch |
| Khi xả | Công tắc áp lực trên đường ống gửi tín hiệu về tủ | Phân biệt lệnh xả và xác nhận đã có dòng/áp xả |
| Xả bằng tay | Nguồn mô tả tác động ngay, bỏ qua trễ và tác động của nút tạm dừng | Phải xác nhận ưu tiên này với ma trận và cấu hình hãng trước khi triển khai mô phỏng thao tác hoặc cấu hình thực |

Bảng trên lưu hành vi được viết trong hồ sơ để đối chiếu. Không phải đề xuất thay đổi hoặc cách thao tác hệ thống ngoài hiện trường.

### 6.3 Thời gian trễ và ưu tiên điều khiển

- CCK-15/16 ghi **DELAY 30S** ở đầu ra van điện 24 V DC.
- Lưu đồ CCK-17 ghi **đếm ngược 0-60 s**, sau nhả nút tạm dừng còn một khối **thời gian trễ nếu có**.
- Chưa kết luận hai chỉ dẫn mâu thuẫn: có thể một giá trị là mức chọn, một giá trị là dải cài. Tuy nhiên chưa có bảng thông số từng tủ/vùng để chốt 30 s, dải cho phép hoặc thời gian sau nhả.
- Cần giữ khác biệt giữa điều kiện tự động có trễ và nhánh xả bằng tay được mô tả bỏ qua trễ/tạm dừng; chưa tự viết đoạn mã điều khiển có quyền ưu tiên như vậy từ riêng bản tóm tắt này.
- Chưa có bảng nguyên nhân-kết quả đầy đủ cho hỏng nguồn, mất một zone, lỗi mạch xả, áp bình thấp, chọn chính/dự phòng, cô lập bảo trì hoặc reset sau xả.

### 6.4 Các yêu cầu sơ tán và phối hợp ghi trong thuyết minh

- Trễ thời gian được mô tả dành cho sơ tán người hoặc chuẩn bị phun khí; báo động trước phun phải đủ thời gian cho sơ tán theo nội dung nguồn.
- Cửa mở ra ngoài, có thể mở từ bên trong theo mô tả. Chi tiết khóa/cửa thực phải ghép với bảng cửa và kiểm soát ra vào.
- Cảnh báo ánh sáng/âm thanh trong vùng và tại cửa; cảnh báo ánh sáng bên ngoài duy trì đến khi vùng được bảo vệ an toàn theo thuyết minh.
- Có các cảnh báo và hướng dẫn thích hợp. Chưa có nồng độ an toàn tái nhập, cách xác nhận phòng an toàn, trình tự thông gió hoặc phân quyền cho phép trở lại trong phần này.
- Nhánh lưu đồ có các khối kiểm tra cháy, bình xách tay, kích hoạt bằng tay và reset. Lưu làm nội dung sơ đồ gốc, chưa dùng lưu đồ để tạo hướng dẫn tiếp cận phòng CO₂ hoặc tự xác nhận điều kiện an toàn.

## 7. Trang 083-091 - EXIT, chiếu sáng sự cố và biển tầm thấp

### 7.1 Phạm vi thực có

Trang 083 là trang phân phần. EX-01 đến EX-08 gồm **hầm, tầng 1, tầng 2, tầng 3, tầng 4, tầng 5, tầng 6 và tầng 7**. Chưa có mặt bằng EX tầng 8-12/tum hoặc sơ đồ điện/chi tiết lắp tương ứng trong tệp phần 06.

### 7.2 Phân loại theo bảng ký hiệu

| Loại | Thông số/chức năng ghi trên nguồn | Cách tách đối tượng BIM |
|---|---|---|
| Đèn EXIT một mặt | Có bộ lưu điện **2 h** | Mặt nhìn và hướng lắp tại lối ra; không nhầm thành hai mặt |
| Đèn EXIT chỉ hướng | Có bộ lưu điện **2 h** | Mũi tên và hướng nhìn theo vị trí; không đổi theo góc camera |
| Đèn EXIT chỉ hai hướng | Xuất hiện ở chú giải T2-7 | Hai hướng chỉ đường không tự có nghĩa là đèn hai mặt; dòng này chưa lặp thông số bộ lưu điện |
| Đèn sự cố SC | **2 × 5 W**, có bộ lưu điện **2 h** | Một bộ hai đầu đèn; không đếm thành hai bộ độc lập |
| Biển an toàn tầm thấp - lối ra | Ký hiệu EXIT trong khung gạch chéo | Đặt riêng với đèn EXIT cao tại cùng cửa |
| Biển an toàn tầm thấp - trái/phải | B1 có loại phải; T2-7 chú giải loại trái | Giữ chiều chỉ hướng và mặt phẳng lắp thực |
| Biển an toàn tầm thấp chỉ hai hướng | Có trong chú giải T2-7 | Thiết bị/biển riêng, không tự coi có pin hay nguồn điện nếu chưa được chỉ định |
| Bảng đèn phòng bơm PCCC | Có trong chú giải EX-01 hầm | Liên kết với cùng bảng đèn ở CC-20, tránh sinh bản sao |

Chú giải T1 có ba dòng: EXIT một mặt, SC 2×5 W và biển tầm thấp lối ra. Không gán toàn bộ bảy loại của T2-7 vào mọi tầng. Các thời gian 2 h là thông số được chỉ định, chưa phải kết quả thử dung lượng pin hoặc tính thời gian dự phòng.

### 7.3 Ghi nhận từng mặt bằng

| Nguồn | Phạm vi bố trí đọc được | Điểm cần bảo toàn khi dựng |
|---|---|---|
| EX-01, B1 | Đèn tại vùng ram/dốc và lối thoát nạn, bãi xe, hai thang/lõi, sảnh đệm và phòng kỹ thuật; bảng đèn phòng bơm ở vùng phòng bơm | Mặt bằng hầm mở rộng, không áp footprint tầng điển hình. Phân biệt mũi tên xe chạy trên ram và biển EXIT chỉ đường cho người |
| EX-02, T1 | Đại sảnh/lối ra bên trái, cửa khu lõi, các cửa thang và sảnh đệm, phòng trực điều khiển chống cháy, hành lang thoát hiểm bên phải, kỹ thuật điện/bồn dầu/máy phát | T1 có nhiều cửa ra ngoài và hành lang riêng; không sao bố trí T2 xuống T1. Đèn EXIT và biển tầm thấp cùng cửa là hai đối tượng |
| EX-03, T2 | Hành lang trục B, hai đầu dẫn về thang, biển hai hướng vùng giữa, sảnh thang/sảnh đệm và phòng điện | Giữ hướng biển theo đường đi và vị trí cửa; tránh che bởi máng/ống trên trần |
| EX-04, T3 | Hành lang phục vụ thí nghiệm/dự phòng và thư viện; thiết bị tập trung vùng lõi/hành lang thoát nạn | Không phủ lưới đèn sự cố vào toàn phòng chỉ bằng khoảng cách đều |
| EX-05, T4 | Sảnh/hành lang các phòng nghỉ, sinh hoạt chung; các điểm cửa/thang/lõi và phòng điện | Đường từ phòng ra hành lang và hướng biển cần ghép với thoát nạn TN tương ứng |
| EX-06, T5 | Bố trí theo sảnh/hành lang và hai thang của tầng phòng nghỉ/sinh hoạt chung | Giữ nguồn riêng T5 dù hình thức lặp T4 |
| EX-07, T6 | Hành lang/sảnh phục vụ cantin và thể thao; các điểm thoát về lõi và phòng điện | Không coi toàn phòng cantin là lối thoát; giữ các cửa và nhánh chỉ hướng thực |
| EX-08, T7 | Sảnh phục vụ hành chính/lao động, kế hoạch vật tư, phòng họp; các điểm tại hai lối thang và lõi | Biển chỉ hai hướng ở vùng giữa, biển/đèn tại cửa và đèn SC phải được tách loại |

### 7.4 Cao độ và tuyến điện chưa chốt

- Mặt bằng chỉ cho vị trí chiếu bằng; chưa đủ chiều cao lắp đèn, biển tầm thấp, kích thước thân, kiểu treo tường/trần, quang thông, góc chiếu và model.
- Hai biểu tượng EXIT sát nhau theo mặt bằng có thể thuộc đèn lối ra và biển tầm thấp trên hai cao độ khác nhau; không tự gộp vì nhìn như trùng hoặc đặt cả hai ở cùng Z.
- Các đường nét gạch/chấm nối vùng thiết bị chưa có đầy đủ chú giải mạch/cáp trong phần này. Chưa coi đường đó là tuyến cáp thi công có tiết diện/nguồn đã xác định hoặc ống kỹ thuật.
- Chưa có sơ đồ circuit, nguồn từ tủ nào, dây cấp/sạc, MCB, thử pin hoặc trạng thái thường sáng/không thường sáng của từng loại.
- Chưa có kiểm tra độ rọi, thời gian chuyển sang pin hoặc xác nhận tầm nhìn từng biển. Không kết luận đạt chiếu sáng thoát nạn chỉ vì có biểu tượng SC trên mặt bằng.
- Biển tầm thấp và bảng đèn phòng bơm không tự dùng cùng thông số pin 2 h với các dòng đèn có lưu điện, khi nguồn chưa ghi.
- Chưa tổng hợp BOQ đèn/biển cuối cùng; phải đếm theo loại, từng mặt, hướng và tầng, đối chiếu các biểu tượng ở hai phía cửa/vách.

## 8. Nối với hồ sơ và các điểm mở phần trước

| Mã cũ | Dữ liệu mới của phần 06 | Trạng thái cập nhật |
|---|---|---|
| F-RFI-035 | CCK-15/16 có nguồn, zone, giám sát và đầu ra tủ xả về báo cháy tòa nhà | Đã rõ hơn giao diện khí; còn module/địa chỉ, chân I/O và phạm vi thiết bị liên động |
| F-RFI-040 | Phòng máy chủ T8 có CCK-09, bên cạnh T2 đã biết | Đã có căn cứ bảo vệ khí hai phòng máy chủ; phân bổ bình xách tay/tum vẫn cần đối chiếu |
| F-RFI-049 | CCK-17 có mô tả dừng HVAC/khóa cửa khi cảnh báo và CCK-16 có ngắt điều hòa/cửa gió | Chưa chốt quạt/MFD phòng bơm cụ thể, thời điểm, xác nhận đóng và điều kiện cho xả |
| F-RFI-050 | Có bảng tính lượng khí, bộ chính/dự phòng, tín hiệu, trễ và thuyết minh | Đã bổ sung nhiều dữ liệu; còn khác biệt DN, phạm vi cụm 2+2, tính thủy lực và cài đặt/ma trận đầy đủ |
| F-RFI-051 | S/H vẫn loại thường; có tủ FAEX và module giám sát công tắc áp xả theo chú giải | Chưa xác định dùng chung/tách riêng đầu báo, circuit và module giao diện với IRIS |
| F-RFI-036 | EX-02 bổ sung vị trí đèn/biển vùng phòng trực chống cháy | Không thay thế bố trí tủ/máy tính/loa và khoảng thao tác đã nêu phần 04 |
| F-RFI-041 | Có các mặt bằng EXIT và SC | Vẫn cần chi tiết lắp và Z theo khu vực, ghép trần/máng/HVAC |

Những vấn đề cao độ, thủy lực nước, tủ họng, loop báo cháy, cửa thang và thoát nạn không có dữ liệu mới để giải quyết vẫn giữ trạng thái từ phần trước.

## 9. Các điểm đối chiếu mới, nối tiếp F-RFI-052

Mã F-RFI là mã theo dõi bản ghi, không phải mã của đơn vị thiết kế hoặc kết luận hồ sơ sai.

| Mã | Nội dung cần đối chiếu | Nguồn | Căn cứ bổ sung cần có |
|---|---|---|---|
| F-RFI-053 | DN25 máy chủ T8 trên mặt bằng so với DN20 trong bảng; DN40/25 máy phát so với bảng DN32/DN20 | CCK-02/09/15 | Sơ đồ đẳng trục, bảng đầu phun và tính thủy lực/revision thống nhất |
| F-RFI-054 | Phạm vi khối 2 chính + 2 dự phòng và chữ “tầng 1-12” ở sơ đồ gộp | CCK-16 đối chiếu CCK-01-15 | Bảng phân vùng/bộ bình xác nhận và chú thích hiệu chỉnh nếu có |
| F-RFI-055 | Ngày bảng tính 11/06/2025 khác khung tên 20/5/2025; hàng đơn vị không thống nhất | CCK-15 | Bảng tính gốc có đơn vị đúng, lịch sử revision và bản phát hành áp dụng |
| F-RFI-056 | Trễ 30 s, dải 0-60 s, trễ sau nhả; ưu tiên xả tay/tạm dừng và thứ tự khói/nhiệt | CCK-15/16/17 | Ma trận nguyên nhân-kết quả, thông số tủ, logic hãng và cấu hình từng vùng |
| F-RFI-057 | HVAC/MFD, khóa cửa và tín hiệu báo xả; thời điểm tác động/xác nhận trước xả | CCK-15-17, CC-20, BC-15 | Danh sách tải/cửa/quạt/van, I/O, feedback và ma trận liên động |
| F-RFI-058 | Vị trí, chiều cao, mặt nhìn và chiều mũi tên của EXIT/biển tầm thấp | EX-01-08, TN tương ứng | Chi tiết lắp, cao độ, phối hợp cửa/kiến trúc/trần và kiểm tra tầm nhìn |
| F-RFI-059 | Mạch cấp/sạc đèn EXIT/SC; dòng EXIT hai hướng và các biển chưa ghi rõ lưu điện | EX-01-08, hồ sơ điện | Sơ đồ circuit, bảng đèn/model, chế độ sáng, tính pin và chiếu sáng thoát nạn |
| F-RFI-060 | Thể tích vùng CO₂; L×W điện T1 không khớp S/V; chiều cao điện tum 1,50 m; lỗ mở/chiếm chỗ đều 0 | CCK-15, kiến trúc, HVAC | Kích thước vùng tính xác nhận, mặt cắt vùng kín, trần/sàn nâng nếu có, lỗ mở và dữ liệu tính lượng khí |

## 10. Dữ liệu cần giữ khi triển khai BIM sau khi đủ tài liệu

- Tách các đối tượng: bình CO₂ chính/dự phòng, cụm kích, manifold/ống khí, đầu xả, đầu khói/nhiệt thường, tủ xả, nút xả, nút tạm dừng, còi/còi đèn, bảng EVC/DNE và module giao diện. Không thay cả cụm bằng một biểu tượng bình lớn.
- Gắn `vùng bảo vệ` riêng với `phòng đặt bình/tủ`. T8 và tum có tuyến đi từ vị trí đặt bình ngoài phòng được bảo vệ; không nhầm vị trí bình với ranh giới xả khí.
- Duy trì tag theo `tờ/trang/tầng/vùng`, nguồn thông số và mức xác nhận. Một van/quạt/module có nhiều nguồn tham chiếu vẫn là một đối tượng vật lý, không tạo bản sao do xuất hiện ở sơ đồ báo cháy và sơ đồ khí.
- Lưu thông số cỡ ống theo từng nguồn ở những điểm chưa thống nhất; không tự chọn DN và hiển thị như số thiết kế đã được chốt. Phải có đầu nối/nhánh/co thực tới đầu phun, không chỉ các mesh giao cắt.
- Quan hệ Z lấy từ chi tiết/kiến trúc; L/W/H bảng khí là đầu vào thể tích vùng tính, không phải tọa độ hoặc cao độ tuyến ống. H=1,50 m của tum không phải cao độ mái.
- Mô phỏng tủ cần tách cảnh báo 1, đủ điều kiện hai tín hiệu cùng vùng, chờ trễ, tạm dừng, lệnh xả và xác nhận áp xả. Các quyền ưu tiên chưa xác nhận giữ trạng thái cần đối chiếu, chưa dùng để điều khiển thiết bị thực.
- Đối với EXIT/SC, tách lớp đèn lối ra, đèn chỉ hướng, đèn sự cố và biển tầm thấp. Mũi tên gắn với hướng thoát nạn thực trong công trình, không tự xoay theo camera 3D.
- Cặp EXIT/biển tầm thấp tại một cửa có thể là hai thiết bị ở hai Z; một bộ SC 2×5 W có hai đầu chiếu nhưng là một bộ. Không xử lý trùng bằng cách xóa nhầm thiết bị.
- Giữ thông số lưu điện 2 h chỉ ở các dòng có chỉ định; còn loại biển/vật liệu phát sáng, nguồn và model chưa biết thì để trống. Không sinh thời gian pin bằng mặc định từ đèn khác.
- Khi phối hợp với cấp nước/HVAC, kiểm tra không gian đặt cụm bình/tủ, đường mở cửa, vùng thao tác, ống khí xuyên ngăn cháy, biển bị che và các tuyến quanh tum. Chưa kết luận xung đột từ hai nét giao nhau trên bản vẽ 2D.

## 11. Trạng thái hồ sơ tích lũy sau phần 06

| Phần | Trang tổng | Nội dung đã đọc | Bản ghi |
|---|---|---|---|
| 01 | 001-012 | Chung, tiếp cận chữa cháy, ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md` |
| 02 | 013-025 | Thoát nạn tầng 1-12; phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md` |
| 03 | 026-039 | BC-01-14, mặt bằng báo cháy hầm-tum | `AVuong_PCCC_Ghi_nhan_phan03_trang026-039.md` |
| 04 | 040-052 | BC-15-18; nguyên lý/lắp báo cháy, loa, phòng trực; CC-01-08 nước hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan04_trang040-052.md` |
| 05 | 053-068 | CC-09-20, nước T8-tum, nguyên lý/chi tiết nước, thang chữa cháy; khí CCK-01-03 | `AVuong_PCCC_Ghi_nhan_phan05_trang053-068.md` |
| 06 | 069-091 | CCK-04-17, khí T3-tum, bảng tính/nguyên lý/thuyết minh; EX-01-08 hầm-T7 | Tệp hiện tại |

Đã đọc liên tục đến **trang tổng 091**. Chuỗi mặt bằng khí CCK-01-14 và các tờ CCK-15-17 đã được ghi nhận. Chuỗi EXIT - sự cố hiện mới có **EX-01 đến EX-08, hầm đến tầng 7**; chưa tự suy phần tầng 8-12/tum hoặc kết luận đã đủ toàn bộ hồ sơ PCCC. Tiếp tục ghép các phần sau khi được cung cấp; mô hình V16 chưa thay đổi trong lần ghi nhận này.
