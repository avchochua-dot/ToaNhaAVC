# A VƯƠNG - Ghi nhận hồ sơ PCCC, phần 05: trang 053-068

Ngày ghi nhận: 26/11/2026. Mục đích: tích lũy dữ liệu thiết kế phục vụ mô hình BIM và phối hợp các hệ của trụ sở A Vương. Bản ghi này nối tiếp bốn phần trước; chưa chỉnh sửa mã nguồn V16.

## 1. Nguồn và phạm vi đã đọc

- Tệp nguồn: `8. QUYỂN 2.8 - PCCC_phan05_trang053-068.pdf`.
- Mã tệp: `libfile_2f6d00f3589881918b247a1dc4002854`.
- 16 trang scan, không có lớp văn bản trích xuất. Đã xem toàn bộ mặt bằng, sơ đồ, chi tiết, thuyết minh, bảng ký hiệu và khung tên; phóng to các vùng thông số.
- Kích thước: 84.347.181 byte. SHA-256: `ee8b2740af4ec6e7a80545bafa4a29408f687a2f49be63c374591955c492274c`.
- Tờ kỹ thuật phát hành ngày **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**.
- Công trình: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Địa chỉ trong khung tên: thửa đất số 212, tờ bản đồ số 13, phường Thạc Gián, quận Thanh Khê, thành phố Đà Nẵng; giữ theo hồ sơ gốc.

Phần 05 hoàn thành chuỗi mặt bằng chữa cháy nước đến tum, bổ sung nguyên lý nước, chi tiết lắp đặt, thang máy chữa cháy, phòng bơm và ba mặt bằng chữa cháy khí đầu tiên. Các số liệu dưới đây được đọc từ hồ sơ, không phải xác nhận hiện trạng thi công, kết quả tính thủy lực hoặc kết luận thẩm định. Viện dẫn tiêu chuẩn được ghi theo tờ thiết kế, chưa rà soát hiệu lực hay sự phù hợp của việc áp dụng trong bản ghi này.

## 2. Chỉ mục đủ 16 trang

| Trang PDF | Trang tổng | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 053 | CC-09 | Mặt bằng chữa cháy tầng 8 |
| 2 | 054 | CC-10 | Mặt bằng chữa cháy tầng 9 |
| 3 | 055 | CC-11 | Mặt bằng chữa cháy tầng 10 |
| 4 | 056 | CC-12 | Mặt bằng chữa cháy tầng 11 |
| 5 | 057 | CC-13 | Mặt bằng chữa cháy tầng 12 |
| 6 | 058 | CC-14 | Mặt bằng chữa cháy tầng tum |
| 7 | 059 | CC-15 | Sơ đồ nguyên lý hệ thống chữa cháy; thông số bơm và bảng ký hiệu |
| 8 | 060 | CC-16 | Chi tiết lắp đặt bơm, trục ống, tủ họng, trụ tiếp nước và hộp CNCH |
| 9 | 061 | CC-17 | Chi tiết ống, phụ kiện, xuyên kết cấu, giá treo và đầu phun |
| 10 | 062 | CC-18 | Chi tiết thang máy chữa cháy |
| 11 | 063 | CC-19 | Thuyết minh thang máy chữa cháy |
| 12 | 064 | CC-20 | Chi tiết phòng bơm PCCC |
| 13 | 065 | Không có mã tờ kỹ thuật | Trang phân phần: HỆ THỐNG CHỮA CHÁY KHÍ |
| 14 | 066 | CCK-01 | Mặt bằng chữa cháy khí tầng hầm |
| 15 | 067 | CCK-02 | Mặt bằng chữa cháy khí tầng 1 |
| 16 | 068 | CCK-03 | Mặt bằng chữa cháy khí tầng 2 |

Mặt bằng có ghi tỷ lệ 1/100; không dùng tỷ lệ đó để đo sơ đồ nguyên lý hoặc lấy kích thước biểu tượng thiết bị.

## 3. Trang 053-058, CC-09 đến CC-14 - Chữa cháy nước tầng 8 đến tum

### 3.1 Trục và mốc hình học

- Chuỗi trục ngang 1-5: **5700 + 2500 + 5200 + 10200 = 23600 mm**.
- Chuỗi trục dọc A-C: **11700 + 10600 = 22300 mm**.
- Các mốc tầng tiếp tục đối chiếu với kiến trúc và các phần trước: tầng 8 +25,800; tầng 9 +29,100; tầng 10 +32,400; tầng 11 +35,700; tầng 12 +39,000 m. Một số chữ cao độ trên mặt bằng bị đường ống đè, không lấy các nét chồng làm căn cứ thay đổi cao độ đã đọc rõ ở tờ khác.
- CC-15 ghi **đỉnh mái tum +44,800 m**. Đây là mốc đỉnh mái trong sơ đồ, không phải cao độ sàn tum hoặc Z mặc định cho mọi thiết bị mái. Điểm chênh +44,800/+44,900 giữa các hồ sơ vẫn cần đối chiếu, nối tiếp F-RFI-003.

### 3.2 Bố trí theo từng tờ

| Nguồn | Phạm vi và đặc điểm đọc được | Dữ liệu cần giữ khi dựng |
|---|---|---|
| CC-09, T8 | Các phòng phân xưởng sửa chữa, tổ trưởng điện, PX vận hành, kỹ thuật an toàn, trưởng phòng 3; phòng phía dưới và khu giải lao/lõi thang | Phòng máy chủ phía trên gần trục 4-5 không có lưới sprinkler như các phòng bên cạnh. Chưa có tờ khí T8 trong phần này, không tự lấp đầu nước hoặc suy ra hệ khí T8 |
| CC-10, T9 | Khối tài chính kế toán, thủ quỹ, kế toán trưởng, xây dựng và QLDA; các phòng ban kiểm soát phía dưới; giải lao và lõi thang | Nhánh bám từng phòng và vách; không sao chép nguyên lưới T8 |
| CC-11, T10 | Phòng tổng giám đốc và hai phó tổng giám đốc, các phòng phụ trợ phía sau; phòng họp, giải lao, lõi thang | Tách phạm vi phòng làm việc/phòng nghỉ/WC và phòng họp; nhãn DN thay đổi theo đoạn |
| CC-12, T11 | Khối chủ tịch HĐQT và ba thành viên HĐQT, phòng nghỉ/WC; thư ký, phòng họp và giải lao | Giữ nhánh từng phòng, không suy đầu phun bằng phép nhân số phòng |
| CC-13, T12 | Hội nghị, sân khấu/phần phụ trợ, sảnh khách, sảnh giải lao, lõi thang | Có các cặp biểu tượng đầu hướng lên/hướng xuống tại sảnh và lõi; cần tách mặt phẳng lắp phía trên/dưới trần |
| CC-14, tum | Lõi kín gồm sảnh thang và phòng kỹ thuật; phần sân mái lớn không có lưới đầu phun phủ đều | Có đầu phun chủ đạo, van kèm công tắc giám sát, đồng hồ áp và quả cầu tự động tại các vị trí được vẽ; không phủ sprinkler lên toàn sân mái |

Tầng 8-11 tiếp tục có nhãn **SPR1-DN100, SPR3-DN100, HR-DN32** ở lõi. Tờ tầng 12 và tum cần đọc cùng sơ đồ đứng để hiểu kết nối, không kết luận bỏ một tuyến chỉ vì thiếu nhãn lặp. Các nhánh có DN25, DN32, DN40, DN50 theo từng đoạn. DN là thông số tuyến, không phải đường kính của mọi đầu/phụ kiện trên cùng một nhánh.

### 3.3 Ký hiệu và các ngoại lệ cần bảo toàn

- CC-09 đến CC-13 có bảng ký hiệu CH1: **tủ chữa cháy vách tường trọn bộ, cuộn vòi dài 20 m**; quả cầu chữa cháy tự động; sprinkler hướng lên 68°C; sprinkler hướng xuống 68°C; họng khô HK; bình chữa cháy xách tay; van bi; van bướm kèm công tắc giám sát; công tắc dòng chảy.
- CC-14 có bảng ký hiệu riêng gồm quả cầu, đầu hướng xuống 68°C, đồng hồ áp lực nước, bình xách tay, van bi, van bướm giám sát, công tắc dòng chảy. Không áp nguyên bảng tầng điển hình lên tum.
- Các quả cầu trong hố thang/phòng kỹ thuật là thiết bị chữa cháy tự động, không phải đầu báo khói S.
- Chú dẫn **ĐẦU PHUN CHỦ ĐẠO**, van kèm giám sát và đồng hồ áp nằm trong cụm phòng kỹ thuật bên trái của tum. Cần giữ đây là cụm có vai trò riêng; chưa có model hoặc mô tả đủ để tự viết logic điều khiển.
- Có các cặp đầu hướng lên/hướng xuống trong lõi và sảnh. Hai biểu tượng là hai thiết bị trên hai mặt phẳng lắp, không phải lỗi trùng để tự gộp.

### 3.4 Bảng tính bình chữa cháy xách tay

| Tầng | Nguồn | Diện tích theo bảng (m²) | Nguy hiểm cháy | Công suất nhỏ nhất | Khoảng cách di chuyển lớn nhất (m) | Diện tích bảo vệ lớn nhất/bình (m²) | Tính toán | Cột dự phòng 10% | Tổng cần trang bị |
|---|---|---:|---|---|---:|---:|---:|---:|---:|
| 8 | CC-09 | 566 | Trung bình | 3-A* | 20 | 150 | 4,0 | 1 | 5 |
| 9 | CC-10 | 566 | Trung bình | 3-A* | 20 | 150 | 4,0 | 1 | 5 |
| 10 | CC-11 | 566 | Trung bình | 3-A* | 20 | 150 | 4,0 | 1 | 5 |
| 11 | CC-12 | 566 | Trung bình | 3-A* | 20 | 150 | 4,0 | 1 | 5 |
| 12 | CC-13 | 566 | Trung bình | 3-A* | 20 | 150 | 4,0 | 1 | 5 |

Tổng năm bảng mới: **25 bình**. Cộng 44 bình của tám bảng hầm và tầng 1-7 đã ghi phần 04: **69 bình theo 13 bảng hầm + tầng 1-12**. Đây là tổng cột “cần trang bị”, chưa phải kiểm đếm vị trí hoặc phân bổ ABC/CO₂ theo phòng. CC-14 chưa có bảng tính tương tự để cộng tum. Cột dự phòng ghi 10% nhưng số đã chọn là 1; giữ số trong hồ sơ, không tự thay bằng 0,4 bình.

### 3.5 Đầu dự phòng và ghi chú xuyên kết cấu

- CC-09 đến CC-13 lặp thuyết minh: mỗi tầng bố trí **<100 đầu sprinkler**, nhóm nguy cơ phát sinh cháy **nhóm 1**, viện dẫn bảng 1 và mục 5.1.12 TCVN 7336:2021; chọn **3 đầu sprinkler dự phòng mỗi tầng**.
- Năm thuyết minh mới tương ứng **15 đầu dự phòng được chỉ định**, không phải 15 đầu lắp thêm trên trần. Điều kiện <100 chưa được xác nhận bằng bảng đếm độc lập từng loại đầu.
- Ghi chú chung phía trên trần giả: cáp luồn ống SP bằng vật liệu không cháy; ống kỹ thuật bằng vật liệu không cháy; xuyên tường/sàn/vách phải chèn bịt hoặc xử lý để không làm giảm chỉ tiêu cháy của kết cấu.
- Tiếp tục giữ điểm SP/PVC của F-RFI-032; phần này không tự giải quyết khác biệt với các tờ báo cháy.

## 4. Trang 059, CC-15 - Nguyên lý nước, bơm và bể

### 4.1 Thông số bơm đọc từ bảng

| Ký hiệu | Chức năng và loại theo hồ sơ | Q (m³/h) | H (m cột nước) | Số lượng |
|---|---|---:|---:|---:|
| FP1 | Bơm chữa cháy trục đứng, động cơ điện, thường trực | 198 | 75 | 01 |
| FP2 | Bơm chữa cháy trục đứng, động cơ diesel, dự phòng | 198 | 75 | 01 |
| JP | Bơm bù áp | 5 | 80 | 01 |

CC-16 ghi bơm turbine trục đứng tại cụm bơm chữa cháy. Không thay bằng mô hình bơm ly tâm trục ngang chỉ vì thư viện sẵn có.

- Ống góp chính ghi **DN200**, các nhánh bơm FP ghi **DN150**, nhánh JP ghi **DN50**.
- Có đồng hồ áp, công tắc áp, van một chiều, van khóa, khớp nối mềm/giãn nở, tuyến thử/đo và các phụ kiện trên sơ đồ. Thiết bị phải có quan hệ kết nối tới đúng tuyến, không chỉ đặt cạnh bơm.
- Có ba tủ riêng: **tủ điều khiển bơm bù áp**, **tủ điều khiển bơm PCCC dự phòng**, **tủ điều khiển bơm PCCC chính**.
- Chưa có đường đặc tính, công suất động cơ, model, các mức đặt áp suất khởi động/dừng hoặc bảng tính thủy lực trong phần này. Q/H trong bảng không thay thế các dữ liệu đó.
- Không suy ra FCP trực tiếp cho phép dừng/khởi động mọi bơm từ module FIRE PUMP MIO40 của BC-15; tờ đó chỉ định 4 INPUT giám sát. Mạch điều khiển tay và tủ bơm là các giao diện phải đối chiếu riêng.

### 4.2 Hai phần bể chữa cháy và kết nối thông đáy

| Nhãn trên CC-15 | Dung tích ghi | Quan sát sơ đồ |
|---|---:|---|
| FIRE TANK - BỂ NƯỚC CHỮA CHÁY GIAI ĐOẠN 1 | 342 m³ | Các bơm lấy nước từ phía bể này trên sơ đồ |
| FIRE TANK - BỂ NƯỚC CHỮA CHÁY GIAI ĐOẠN 2 | 54 m³ | Nối với phần giai đoạn 1 bằng ống thông đáy |
| ỐNG THÔNG ĐÁY | DN100 | Nhãn chỉ rõ vị trí liên thông ở đáy hai phần bể |

Phép cộng hai nhãn là 396 m³, nhưng chưa dùng số đó làm dung tích hữu ích đang có của công trình: cần xác nhận phạm vi giai đoạn, mực nước làm việc, dung tích chết và hiện trạng kết nối. Đây là **bể chữa cháy**, tách khỏi hai bồn inox sinh hoạt 10 m³ đã có trong mô hình cấp nước.

### 4.3 Phân tuyến trục: SPR, tuyến xả HR và họng khô

| Tuyến | Thể hiện trên CC-15 | Cách lưu dữ liệu |
|---|---|---|
| SPR1, SPR3 | DN100, tiếp tục phục vụ các tầng trên và lên cụm tum | Trục liên tục theo sơ đồ, nhánh tách theo mặt bằng từng tầng |
| SPR2, SPR4 | DN100, kết thúc tại tầng 6 trên sơ đồ, có phụ kiện tại đầu trên | Không kéo tự động lên toàn bộ tầng 7-12 |
| HR-DN32 | Nhận các nhánh DN25 từ cụm tầng; đầu dưới có nhãn **XẢ VỀ HỐ GA GẦN NHẤT** | Theo kết nối được vẽ, đây là tuyến gom xả/thử cần tách riêng. Giữ nguyên mã HR, chờ xác nhận tên chính thức |
| Họng khô | Trục riêng phía trái sơ đồ, các họng DN65 và tuyến tiếp nước riêng bên dưới | Không gán tuyến HR-DN32 làm trục họng khô |

CC-15 bổ sung căn cứ cho F-RFI-037: chỉ còn SPR1/SPR3 ở các tầng cao phù hợp việc SPR2/SPR4 kết thúc tại T6 trên sơ đồ. Vẫn cần tọa độ, Z và chi tiết kết thúc thực để dựng, không tự nối tắt giữa các trục.

Sơ đồ còn có trụ chữa cháy ngoài nhà, trụ tiếp nước vào hệ chữa cháy và trụ tiếp nước họng khô. Cần giữ các điểm này thành các đối tượng và mạng kết nối riêng. Không gộp cả ba thành một trụ chỉ vì nằm cạnh nhau trên chi tiết.

### 4.4 Bảng ký hiệu CC-15 và những dữ liệu mới

- Van tràn DV, van báo động AV, van một chiều, van OS&Y, van bi, van bướm kèm giám sát, van hút/rọ hút, Y lọc, khớp nối mềm/giãn nở, công tắc áp suất, công tắc dòng chảy FL, đồng hồ áp, van xả khí và đồng hồ lưu lượng M được phân biệt bằng ký hiệu.
- Bảng có **trụ tiếp nước hai cửa 2×DN65** và **bốn cửa 4×DN65**. Đây là các loại trong chú giải; chưa được dùng để khẳng định công trình lắp cả hai loại với số lượng cụ thể.
- Bình xách tay trong bảng có **CO₂ 05 kg** và **ABC 08 kg**. Chưa có đủ phân bổ từng vị trí để chia tổng 69 bình theo hai loại.
- Có ký hiệu nút điều khiển tay bơm tại phòng giám sát/điều khiển PCCC; chưa đủ sơ đồ đấu dây để gán nút cho từng bơm.
- Dòng hộp họng trong chú giải có tiếng Việt **“HỘP HỌNG ĐƠN CHỮA CHÁY DN65”**, nhưng tiếng Anh lại ghi **“DOUBLE INDOOR HYDRANT DN65”**. Giữ khác biệt này để đối chiếu với tủ hai họng DN50 ở CC-16; chưa chốt một cấu hình cho toàn công trình.
- Cụm đầu phun chủ đạo/đồng hồ áp/van giám sát trên tum xuất hiện cả ở nguyên lý và mặt bằng; chỉ tạo một cụm thiết bị có hai nguồn tham chiếu.

## 5. Trang 060, CC-16 - Chi tiết lắp đặt

### 5.1 Cụm bơm và trục đứng

- Phối cảnh cụm bơm chỉ rõ **bình tích áp 500 L**, các bơm turbine trục đứng, bơm bù và hệ phụ kiện nối tới ống góp.
- Nhãn DN200 tại ống góp; DN150 tại các tuyến/van của cụm bơm chính; có van báo động DN150 và van OS&Y DN150.
- Có cụm **van giảm áp DN100** giữa các van khóa DN100; chưa thấy trị số đặt áp để mô phỏng.
- Phối cảnh trục gồm bốn ống DN100 và một ống DN32; van bướm giám sát, công tắc dòng chảy, các co và nhánh phải được giữ đúng tuyến.
- Ống góp, tuyến thử và tuyến xả cần đọc theo sơ đồ CC-15; không coi tất cả ống có cùng cao độ chỉ vì giao nhau ở hình chiếu.

### 5.2 Tủ chữa cháy vách tường hai họng

| Hạng mục | Dữ liệu ghi trong chi tiết |
|---|---|
| Kích thước tủ | Rộng 600 × cao 1200 × sâu 180 mm |
| Họng/van góc | D50, nhãn áp lực 0,4 MPa |
| Cuộn vòi | DN50, L = 20 m, 16 bar; hình thể hiện hai cuộn |
| Lăng phun | D50 × D13; hình thể hiện hai lăng |
| Đường cấp | Hai đường DN50 vào hai van theo chi tiết |
| Cao độ kích thước lắp | Có kích thước 1250 mm từ mặt sàn theo đường dóng tới vùng van; cần giữ đúng mốc của chi tiết, không gán cho đáy tủ |

Các trị số 0,4 MPa, 16 bar và Ø13 thuộc các thành phần khác nhau trong chi tiết, không thay thế lẫn nhau. Không dùng 16 bar của vòi làm áp suất vận hành toàn mạng.

### 5.3 Trụ tiếp nước và trụ chữa cháy ngoài nhà

- Trụ tiếp nước **họng khô DN100**.
- Trụ thứ hai được chi tiết ghi **“trụ tiếp nước vào bể DN100”**, có van một chiều DN100.
- Trụ chữa cháy ngoài nhà **ba cửa DN100**.
- Kích thước đứng chỉ dẫn 1250 mm tại cụm tiếp nước và 700 mm tại trụ chữa cháy ngoài nhà; khoảng cách tim giữa các trụ là **500 + 500 mm** trong chi tiết.
- Nhãn “vào bể” ở CC-16 khác cách gọi “vào hệ thống chữa cháy” ở mặt bằng/nguyên lý. Chưa tự đồng nhất chức năng hoặc sửa nhãn; cần lần đúng tuyến đích.

### 5.4 Hộp đựng phương tiện cứu nạn cứu hộ

Kích thước hộp **800 × 1000 × 200 mm** (rộng × cao × sâu).

| STT | Phương tiện | Thông số đọc được |
|---:|---|---|
| 1 | Rìu cứu nạn | 2 kg; cán dài 90 cm; thép carbon cường độ cao |
| 2 | Xà beng | Một đầu nhọn, một đầu dẹt; dài 100 cm |
| 3 | Búa tạ | 5 kg; cán dài 50 cm; thép carbon cường độ cao |
| 4 | Kìm cộng lực | Dài 60 cm; dòng thông số ghi “tải cắt 60 kg” |

Giữ “tải cắt 60 kg” như chữ trong bản vẽ; chưa diễn giải thành lực chuẩn hoặc khả năng cắt một loại vật liệu cụ thể. Đây là một hộp riêng, không gộp với tủ vòi chữa cháy.

## 6. Trang 061, CC-17 - Ống, giá đỡ, đầu phun và xuyên kết cấu

### 6.1 Vật liệu, nối ống và xuyên kết cấu

- Chi tiết **DN15-DN50**: ống thép tráng kẽm; các đoạn/phụ kiện nối ren.
- Chi tiết **DN65-DN100**: ống thép, co/tê và các mối hàn; có chi tiết mặt bích, gioăng cao su, bulông M14 và vòng đệm M16 theo chú dẫn.
- Tại chi tiết mặt bích có nhãn D150 dù tiêu đề nhóm DN65-DN100. Chưa áp toàn bộ chi tiết đó cho tuyến DN150/DN200 của phòng bơm khi chưa có xác nhận.
- Xuyên tường có **ống lồng thép dày 1,2 mm** và vật liệu chèn bịt chống cháy; xuyên sàn cũng có chi tiết ống lồng/chèn bịt.
- Giá đỡ gồm kiểu đai treo vòng, U-bolt trên thép V50×50 và giá ống đứng dùng thép U100×50×50 theo cách ghi trên tờ. Không tự bổ sung chiều dày thép khi chưa có chỉ định.

### 6.2 Bảng khoảng cách giá treo đọc từ CC-17

| DN ống | Khoảng cách tối đa ống ngang (m) | Khoảng cách tối đa ống đứng (m) | Đường kính ty treo (mm) |
|---:|---:|---:|---:|
| 15 | 2,00 | 2,4 | 9 |
| 20 | 2,40 | 3,0 | 9 |
| 25 | 2,40 | 3,0 | 9 |
| 32 | 2,40 | 3,0 | 9 |
| 40 | 3,00 | 3,6 | 9 |
| 50 | 3,00 | 3,6 | 9 |
| 65 | 3,00 | 4,5 | 12 |
| 80 | 3,60 | 4,5 | 12 |
| 100 | 4,00 | 4,5 | 16 |
| 125 | 4,80 | 4,5 | 16 |
| 150 | 4,80 | 4,5 | 22 |
| 200 | 6,00 | 4,8 | 22 |
| 250 | 6,00 | 4,8 | 22 |
| 300 | 6,00 | 4,8 | 22 |

Đây là bảng trong hồ sơ để đối chiếu mô hình, không phải khuyến nghị thiết kế độc lập. Số lượng giá thực còn phụ thuộc điểm đầu/cuối, van, tê, thiết bị nặng và kết cấu neo; chưa lấy chiều dài chia khoảng cách rồi coi là BOQ hoàn chỉnh.

### 6.3 Hướng lắp và mặt phẳng đầu sprinkler

- Đầu hướng xuống dưới trần: 68°C. Ghi chú khoảng cách từ **tâm phần tử cảm nhiệt đến mặt phẳng trần 0,08-0,3 m**, áp suất đầu phun tối đa **≤1 MPa**, viện dẫn TCVN 7336:2021 trên bản vẽ.
- Đầu hướng lên dưới sàn kết cấu: chi tiết ghi khoảng **80-300 mm** tại vùng đầu phun tới mặt dưới sàn.
- Chi tiết ống gió có ống chính **DN100**, nhánh **DN25**, đầu hướng lên ở phía trên và **đầu hướng lên phía dưới ống gió**. Không tự đổi đầu dưới ống gió thành pendent chỉ theo thói quen dựng.
- Có bao che ống gió bằng thạch cao chống cháy **EI60**. Không để ống/đầu phun xuyên tùy ý qua lớp bao che hoặc dùng một Z chung cho toàn bộ đầu phun.
- Trị số ≤1 MPa ở ghi chú đầu phun không phải mức đặt công tắc áp suất bơm và không cung cấp áp suất tối thiểu để tính lưu lượng.

### 6.4 Quả cầu tự động

- Chi tiết ghi **bình cầu nổ ABC-6 kg**.
- Phụ kiện treo: bulông mạ kẽm M8, tắc kê D8, thép góc V4 sơn chống gỉ hai lớp, ty treo 12 theo chú dẫn.
- Có kích thước treo 400 mm trong chi tiết; khi dựng phải bám đường dóng gốc, không tự xem là Z tâm bình.
- Tách loại này khỏi bình xách tay ABC 8 kg và bình CO₂ cố định 45 kg/68 L.

## 7. Trang 062-063, CC-18/19 - Thang máy chữa cháy

### 7.1 Hình học và cấu tạo đọc được

| Nội dung | Giá trị/chỉ định từ hồ sơ |
|---|---|
| Tải trọng tối thiểu | 1000 kg |
| Kích thước cabin trên mặt bằng | 2100 × 1100 mm |
| Cửa tầng/cabin theo chi tiết | 1100 × 2300 mm; giới hạn chịu lửa **E30** |
| Tường bao giếng | Bê tông cốt thép, **REI150** |
| Vách sảnh đệm theo thuyết minh | **EI120**; bộ phận ngăn cháy theo mô tả CC-19 |
| Cửa cứu hộ trên nóc cabin | 700 × 700 mm |
| Thang cứu hộ | Thang di động và thang bên ngoài cabin theo hình |
| Bậc thang khẩn cấp trong giếng | Khoảng cách bậc ≤0,4 m theo mặt cắt |
| Hố pit | Có bơm thoát nước tự động khi nước tràn vào |
| Giới hạn thời gian đến tầng cao nhất | 60 s tính từ tầng phục vụ chữa cháy theo thuyết minh |
| Công thức tốc độ trong CC-19 | v ≥ H/60 m/s, H là hành trình thang |

Có biển chỉ dẫn thang máy chữa cháy, chiếu sáng giếng, liên lạc chữa cháy và hướng dẫn mở khóa ở các vị trí trên/dưới theo hình. Tờ CC-18 ghi hành trình 39 m; cần đối chiếu tầng phục vụ, điểm dừng và cao độ trước khi dùng để dựng/mô phỏng.

Một chuỗi kích thước ở hình đứng chưa thống nhất: kích thước bao ghi **6459 mm**, nhưng chuỗi thành phần **250 + 1350 + 1100 + 770 + 250 = 3720 mm**. Ghi riêng cả hai, chưa chọn một giá trị làm chiều rộng xây dựng. Không lấy hình đứng này thay thế kích thước giếng/cabin của hồ sơ thang chuyên ngành.

### 7.2 Nguồn và công tắc phục vụ chữa cháy

- Cabin và các bộ phận được thuyết minh yêu cầu bằng vật liệu không cháy; cửa ghi E30, không tự đổi thành EI30.
- Có sảnh bảo vệ/đệm cho phép vận chuyển cáng theo mô tả.
- Nguồn chính, nguồn dự phòng, cáp điều khiển được yêu cầu chịu lửa và độc lập với nhau, độc lập hệ điện khác của công trình theo CC-19. Chưa có sơ đồ feeder/ATS hoặc danh mục cáp cụ thể ở hai tờ này.
- Công tắc thang chữa cháy tại sảnh đệm: cách thang theo phương ngang không quá **2 m**, lắp cao **1,8-2,1 m**, có biển nhận biết.

### 7.3 Hai pha điều khiển theo thuyết minh, để dành đối chiếu ma trận liên động

| Pha | Hành vi được mô tả trong CC-19 |
|---|---|
| Pha 1 | Nút/công tắc phục vụ chữa cháy hoặc tín hiệu báo cháy tự động ưu tiên gọi thang về tầng phục vụ chữa cháy; hủy các cuộc gọi tầng, vô hiệu hóa điều khiển cabin thông thường theo thuyết minh |
| Đến tầng phục vụ | Cửa cabin và cửa tầng mở; chức năng báo động còn hoạt động; thang hoạt động độc lập với các thang khác; bật chiếu sáng giếng/buồng máy theo mô tả |
| Chuyển pha 2 | Sau khi về tầng phục vụ, thang chưa nhận hoạt động tiếp cho đến khi công tắc phục vụ chữa cháy được thao tác theo yêu cầu |
| Pha 2 | Chỉ nhận một lệnh chọn tầng cabin tại một thời điểm; cửa tại tầng đến giữ đóng cho đến lệnh mở |
| Mở cửa pha 2 | Giữ nút mở; thả trước khi mở hết thì cửa đóng lại; khi đã mở hết, cửa giữ mở đến lệnh cabin tiếp theo theo mô tả nguồn |

Chưa xác định tầng phục vụ chữa cháy cụ thể, tag thang trong bốn giếng, chân I/O ELE và điều kiện reset. Bảng trên là trích ý nguyên lý thiết kế, chưa đủ để triển khai chu trình điều khiển thực hoặc tự chọn tầng hồi về trong mã mô phỏng.

### 7.4 Liên lạc trong pha 1 và pha 2

- Liên lạc giữa cabin và tầng phục vụ chữa cháy; giữa cabin và buồng máy hoặc bảng vận hành khẩn cấp nếu thang không có buồng máy.
- CC-19 viện dẫn TCVN 6395:2008 và TCVN 6396-2:2009 (EN 81-2:1998) theo cách ghi trên nguồn.
- Micro tại buồng máy hoạt động bằng nút nhấn điều khiển trên micro.
- Thiết bị liên lạc trong cabin và tại tầng phục vụ được mô tả là **micro + loa, không phải máy điện thoại cỡ nhỏ**.
- Đường dây liên lạc đặt trong giếng thang theo thuyết minh.
- Cách gọi “điện thoại” trong các chi tiết/nhãn khác cần đối chiếu với yêu cầu micro + loa này trước khi chọn family; không tự dựng một điện thoại cầm tay cho mọi điểm liên lạc.

## 8. Trang 064, CC-20 - Phòng bơm PCCC

- Mặt bằng tách **phòng bơm sinh hoạt 22 m²** và **phòng bơm PCCC 22 m²**, vách phân cách ghi **REI150**.
- Có vị trí FP-01, FP-02, JP-01, tủ điều khiển bơm và hố thu nước tràn. Không dùng phòng bơm sinh hoạt làm vị trí thay thế cho cụm PCCC.
- Các kích thước 700 mm giữa vùng bơm, 1000 mm tới tường và 1500 mm tới vùng hố thu là các kích thước vị trí theo đường dóng của tờ; chưa biến thành quy tắc khoảng hở chung cho mọi thiết bị.
- Có đèn chiếu sáng sự cố, biển **PHÒNG BƠM PCCC** được ghi luôn sáng; tủ bơm liên hệ về phòng giám sát.
- Cửa được ghi **DCC EI70 / cửa chống cháy EI70**. Giữ đúng 70 như nguồn để đối chiếu bảng cửa, không tự sửa sang EI60 hoặc EI90.
- Quạt thông gió có **MFD-EI60**, chụp che, cao su đệm và khung/bulông theo chi tiết.
- Ghi chú thiết kế phòng bơm trong nhà viện dẫn **mục 2.1 QCVN 02:2020/BCA**; chữa cháy CO₂ theo **2.1.6**; quạt có van MFD điều khiển bằng tín hiệu báo cháy, EI60 theo **2.1.9**, như nội dung tờ CC-20.
- Tờ này chưa cho lưu lượng/cột áp quạt, trình tự đóng MFD/dừng quạt trước xả khí, thời gian duy trì hoặc mạch xác nhận trạng thái. Phải ghép với hồ sơ khí và điều khiển khi có đủ.

## 9. Trang 065-068 - Chữa cháy khí CO₂, hầm đến tầng 2

### 9.1 Bảng ký hiệu CCK và cấu trúc hệ

Trang 065 là trang phân phần, không có thiết bị để cộng khối lượng. CCK-01 đến CCK-03 phân biệt các nhóm sau:

| Ký hiệu/thiết bị | Diễn giải theo bảng ký hiệu |
|---|---|
| S | Đầu báo cháy khói quang **thường** |
| H | Đầu báo cháy nhiệt gia tăng **thường** |
| Đầu xả | Đầu phun xả khí |
| Bình khí | **CO₂ 45 kg/68 L** |
| Bảng đèn thứ nhất | Cảnh báo di tản |
| Bảng đèn thứ hai | Cảnh báo xả khí |
| Tủ | Tủ điều khiển xả khí |

Đầu báo thường của hệ khí không tự có cùng địa chỉ/ID với đầu S/H địa chỉ trên mặt bằng BC. Đường tín hiệu nét đứt và tuyến ống khí nét liền phải tách mạng. Các tuyến khí có nhãn DN25/DN40 tại vị trí tương ứng; không coi dây nối đầu báo là ống khí.

Các tủ xả có tuyến liên hệ về hệ báo cháy chính theo chú dẫn. Thông tin này bổ sung ý nghĩa giao diện “Báo cháy khí” ở BC-15 đối với các vùng đã có mặt bằng, chưa xác định toàn bộ chân I/O hoặc các vùng tầng cao chưa cung cấp.

### 9.2 Số bình CO₂ theo nhãn từng khu vực

| Nguồn | Tầng | Khu vực bảo vệ | Bình làm việc | Bình dự phòng | Tổng bình vật lý theo nhãn |
|---|---|---|---:|---:|---:|
| CCK-01 | Hầm | Phòng bơm PCCC gần trục 5/A | 2 | 2 | 4 |
| CCK-01 | Hầm | Phòng kỹ thuật điện trong lõi | 1 | 1 | 2 |
| CCK-02 | 1 | Phòng kỹ thuật điện | 2 | 2 | 4 |
| CCK-02 | 1 | Phòng bồn dầu | 1 | 1 | 2 |
| CCK-02 | 1 | Phòng máy phát điện | 5 | 5 | 10 |
| CCK-03 | 2 | Phòng kỹ thuật điện | 1 | 1 | 2 |
| CCK-03 | 2 | Phòng máy chủ | 4 | 4 | 8 |
| **Cộng phạm vi ba tờ** | | **7 khu vực** | **16** | **16** | **32** |

Tổng 32 chỉ gồm ba tờ CCK-01/02/03, không phải tổng hệ khí toàn nhà. Bình dự phòng là bình vật lý riêng; chưa coi tất cả bình làm việc và dự phòng cùng xả vào một đường. Chưa có sơ đồ chọn bộ bình/van góp để xác định cách chuyển dự phòng.

### 9.3 Vị trí và phạm vi cần giữ đúng

- **Hầm, phòng bơm PCCC:** vùng phía trên bên phải, kích thước phòng khoảng 5073 × 4300 mm trên mặt bằng; cụm 2 làm việc + 2 dự phòng đặt theo biên phòng. Quan sát ký hiệu có bốn H thường, một S thường và một đầu xả trong vùng phòng bơm.
- **Hầm, phòng kỹ thuật điện:** một S, một H và một đầu xả trong phòng; cụm 1 + 1 theo nhãn. Không tạo hệ khí phủ toàn bãi xe chỉ vì sơ đồ nằm trên mặt bằng hầm lớn.
- **Tầng 1, phòng kỹ thuật điện:** cụm 2 + 2 bố trí tại vùng phòng van PCCC kế bên theo mặt bằng; đầu báo và đầu xả thuộc phòng điện được bảo vệ, không nhầm phòng đặt bình với phòng bảo vệ.
- **Tầng 1, bồn dầu:** cụm 1 + 1, một S, một H và một đầu xả trong vùng phòng bồn dầu.
- **Tầng 1, máy phát:** cụm 5 + 5, quan sát một S, hai H và hai đầu xả; tuyến có đoạn DN40 và các nhánh DN25. Giữ phân nhánh thực, không đặt hai đầu lên một điểm.
- **Tầng 2, kỹ thuật điện:** cụm 1 + 1; một S, một H và một đầu xả trong vùng phòng điện.
- **Tầng 2, máy chủ:** cụm 4 + 4 đặt ở vùng hành lang cạnh phòng y tế, có tuyến dẫn vào phòng máy chủ; quan sát trong phòng máy chủ một S, hai H và một đầu xả. Không gán phòng y tế là vùng xả khí chỉ do cụm bình nằm gần nhãn phòng đó.
- Các bảng đèn cảnh báo di tản/xả khí và tủ điều khiển được thể hiện theo cửa/vách từng cụm; chưa có cao độ lắp và model để tạo thiết bị với Z xác định.

Các số đầu báo/đầu xả ở mục này là kiểm đếm biểu tượng tại vùng phòng trên bản scan để phục vụ đối chiếu; số bình ở bảng là số đọc từ nhãn. Chưa thay thế bảng khối lượng được xác nhận hoặc bảng tính lưu lượng xả.

### 9.4 Những gì ba tờ khí chưa cho

Chưa có tính toán nồng độ/lượng khí theo thể tích bảo vệ, lưu lượng và cỡ lỗ đầu phun, thời gian xả, tính thủy lực tuyến, van chọn vùng, sơ đồ góp bình chính/dự phòng, ma trận nguyên nhân-kết quả, thời gian trễ, mạch xả tay/ngừng xả, selector hoặc trình tự thông gió sau xả. Không tự suy logic “S và H cùng tác động thì xả ngay” từ biểu tượng hai loại đầu báo.

Không gộp bình CO₂ cố định **45 kg/68 L** với bình xách tay CO₂ **5 kg** hoặc quả cầu ABC **6 kg**. Phòng máy chủ T2 được làm rõ có hệ khí riêng; chưa dùng căn cứ này để tự sinh hệ khí cho phòng máy chủ T8 khi chưa có tờ tương ứng.

## 10. Cập nhật các điểm mở từ phần trước

| Mã theo dõi cũ | Dữ liệu mới | Trạng thái sau phần 05 |
|---|---|---|
| F-RFI-003 | CC-15 ghi đỉnh mái tum +44,800 | Chưa đóng khác biệt cao độ với kiến trúc; không đồng nhất đỉnh mái và sàn tum |
| F-RFI-009, 025, 039 | CC-15/16/20 có sơ đồ nước, FP1/FP2/JP, bể 342/54 m³, bình tích áp 500 L và phòng bơm | Đã có cấu trúc và thông số chính; còn thủy lực, mức đặt áp, model, phân vùng áp và phối hợp bể |
| F-RFI-035 | CCK-01/02/03 có tủ xả và tuyến về hệ báo cháy; CC-18/19 mô tả thang chữa cháy | Đã rõ thêm đối tượng giao diện; còn I/O và ma trận liên động, khác biệt MFD/MSB T1 chưa được giải quyết |
| F-RFI-037 | CC-15 cho SPR2/SPR4 kết thúc T6, SPR1/SPR3 tiếp tục lên cao | Đã có căn cứ nguyên lý giải thích nhãn T7; còn kết thúc/định vị cụ thể để dựng |
| F-RFI-038 | CC-17 có chi tiết đầu trên/dưới ống gió và hai mặt phẳng đầu phun | Đã có chi tiết hướng lắp; còn Z theo khu vực và phối hợp bao che/trần/HVAC |
| F-RFI-040 | Có thêm 25 bình theo năm bảng T8-12; tổng 69 trong B1/T1-12; T2 máy chủ có CO₂ | Đã bổ sung phạm vi; còn vị trí/phân loại bình, tum và hồ sơ khí các tầng sau |
| F-RFI-041 | Khoảng cách đầu cảm nhiệt tới trần, cách treo và chi tiết giá được cung cấp | Chưa có đủ cao độ trần/tuyến theo phòng để chốt toàn bộ Z |
| F-RFI-042 | Thuyết minh <100 đầu và 3 dự phòng lặp T8-12 | Chưa kiểm đếm toàn bộ đầu từng tầng, không đóng theo số ghi chú |

Các điểm báo cháy/thoát nạn khác của phần 01-04 vẫn giữ nguyên trạng thái khi phần 05 không cung cấp thêm dữ liệu giải quyết.

## 11. Điểm cần đối chiếu mới, nối tiếp F-RFI-042

Mã F-RFI là mã theo dõi trong bản ghi, không phải mã thiết kế hoặc kết luận hồ sơ sai.

| Mã | Nội dung cần đối chiếu | Nguồn | Căn cứ cần bổ sung |
|---|---|---|---|
| F-RFI-043 | Chức năng/tên chính thức HR-DN32; các nhánh DN25 và đầu xả về hố ga; phân biệt trục họng khô | CC-09-16 | Sơ đồ phân mạng có mũi dòng, chi tiết thử/xả và đích thoát thực |
| F-RFI-044 | Bể giai đoạn 1 342 m³, giai đoạn 2 54 m³, thông đáy DN100; phạm vi dung tích hữu ích | CC-15, hồ sơ CTN | Mặt bằng/mặt cắt bể, mực nước, giai đoạn áp dụng và kết nối thực |
| F-RFI-045 | Chi tiết nối DN65-100 có nhãn D150; ống góp DN200 và nhánh bơm DN150 cần quy cách riêng | CC-15-17 | Vật liệu, chiều dày/cấp ống, cấp bích, kiểu nối và chi tiết phù hợp từng DN |
| F-RFI-046 | Họng đơn DN65 tiếng Việt, double tiếng Anh, tủ hai họng DN50 ở chi tiết; nhãn tiếp nước vào bể/vào hệ | CC-01-16 | Danh mục tủ/họng theo vị trí, đường kính thực và tuyến đích từng trụ |
| F-RFI-047 | Kích thước bao hình đứng thang 6459 khác chuỗi 3720 mm; hành trình 39 m | CC-18/19, kiến trúc | Shopdrawing/chỉ định thang, kích thước giếng và danh sách tầng phục vụ |
| F-RFI-048 | Tag thang chữa cháy, tầng hồi về, pha 1/2, I/O ELE, nguồn và cấu hình liên lạc | CC-18/19, BC-15/18 | Ma trận liên động, danh sách I/O, sơ đồ nguồn và cấu hình hãng thang |
| F-RFI-049 | Cửa phòng bơm EI70; quạt/MFD-EI60 và trình tự phối hợp CO₂ | CC-20, CCK-01 | Bảng cửa, mặt cắt ngăn cháy, sơ đồ điều khiển và xác nhận quạt/van trước xả |
| F-RFI-050 | 7 vùng CO₂, bộ bình làm việc/dự phòng, đầu xả, thủy lực và logic xả | CCK-01-03 | Sơ đồ nguyên lý khí, tính toán, bảng khối lượng, ma trận nguyên nhân-kết quả |
| F-RFI-051 | Đầu báo thường CCK và đầu báo địa chỉ BC có cùng vùng phòng; quan hệ tủ xả với FCP | CCK-01-03, BC-01-03/15 | Mạch zone, địa chỉ module giao diện và phạm vi dùng chung/tách riêng |
| F-RFI-052 | Cụm đầu phun chủ đạo/van giám sát/đồng hồ áp trên tum | CC-14/15 | Model, chức năng, cách thử và cấu tạo kết nối cụm, cao độ thực |

## 12. Quy tắc dữ liệu cho bước dựng BIM sau khi đủ tài liệu

- Lưu nguồn đến cấp `tờ/trang`, tag, loại thiết bị, thông số đọc được và trạng thái xác nhận. Chưa biết model, cao độ, mức đặt áp hoặc địa chỉ I/O thì để trống và đánh dấu cần đối chiếu.
- Tách mạng sprinkler/CH1, họng khô, tuyến xả HR, trụ ngoài nhà, tiếp nước, ống khí CO₂, dây đầu báo thường hệ khí và loop báo cháy địa chỉ.
- Giữ kết nối bằng các nút/đầu nối thật: bơm-van-ống góp-trục-nhánh-đầu phun; không dùng hai mesh cắt nhau để coi là đã thông mạng. Co/tê/chuyển cỡ phải có kích thước và hướng theo tuyến thực.
- Tuyến sprinkler có thể lắp nổi trên trần/giếng theo hồ sơ; không áp yêu cầu đi âm tường của ống cấp nước vệ sinh cho toàn bộ ống chữa cháy.
- Không sao chép toàn tầng điển hình khi các phòng, trần và lưới đầu phun thay đổi. Đặc biệt tách hội nghị T12, tum kỹ thuật, phòng máy chủ và các vùng bảo vệ bằng khí.
- Cặp đầu hướng lên/hướng xuống, đầu dưới ống gió, quả cầu ABC và cụm đầu chủ đạo là các đối tượng khác nhau. Chưa dùng một family/mesh thay cho tất cả.
- Bình tích áp 500 L, bể PCCC giai đoạn 1/2 và bồn inox sinh hoạt là ba nhóm khác chức năng. Không di chuyển hoặc đổi bồn mái dựa trên biểu tượng bể PCCC trong sơ đồ.
- Một bơm/van/quạt/thang/tủ có thể xuất hiện trong nhiều tờ chuyên ngành; dùng ID liên kết và nhiều nguồn tham chiếu, không sinh bản sao chỉ do được vẽ lại.
- Lưu cả bình CO₂ dự phòng, nhưng chưa nối vào cùng manifold hoặc mô phỏng xả đồng thời khi chưa có nguyên lý. Không lập logic xả hoặc điều khiển thực từ các biểu tượng mặt bằng.
- Khi quét xung đột, cần cao độ tuyến, khoảng thao tác thiết bị, cửa tủ/bơm, vùng tiếp cận và lớp bao che chống cháy. Chồng hình trên bản vẽ 2D chưa đủ kết luận hai vật thể đụng nhau trong không gian.

## 13. Trạng thái hồ sơ đã tích lũy

| Phần | Trang tổng | Phạm vi chính | Bản ghi |
|---|---|---|---|
| 01 | 001-012 | Chung, tiếp cận chữa cháy, ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md` |
| 02 | 013-025 | Thoát nạn tầng 1-12; phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md` |
| 03 | 026-039 | BC-01-14, mặt bằng báo cháy hầm-tum | `AVuong_PCCC_Ghi_nhan_phan03_trang026-039.md` |
| 04 | 040-052 | BC-15-18; nguyên lý/lắp đặt báo cháy/loa; CC-01-08 chữa cháy nước hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan04_trang040-052.md` |
| 05 | 053-068 | CC-09-20; nước T8-tum và nguyên lý/chi tiết; CCK-01-03 khí B1/T1/T2 | Tệp hiện tại |

Đã đọc liên tục đến **trang tổng 068**. Chuỗi mặt bằng chữa cháy nước CC-01-14 từ hầm đến tum và các tờ CC-15-20 đã được ghi nhận; chuỗi chữa cháy khí mới có **CCK-01 đến CCK-03, hầm/tầng 1/tầng 2**. Tiếp tục đọc phần kế tiếp trước khi triển khai full code PCCC. Mã nguồn và bố trí mô hình V16 được giữ nguyên trong lần ghi nhận này.
