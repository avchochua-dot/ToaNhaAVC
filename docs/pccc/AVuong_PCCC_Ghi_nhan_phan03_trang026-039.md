# A VƯƠNG — Ghi nhận hồ sơ PCCC, phần 03: trang 026–039

Ngày ghi nhận: 26/11/2026. Mục đích: tích lũy dữ liệu thiết kế để xây dựng và phối hợp mô hình BIM trụ sở A Vương khi có đủ hồ sơ.

## 1. Nguồn và giới hạn sử dụng

- Tệp nguồn: `8. QUYỂN 2.8 - PCCC_phan03_trang026-039.pdf`.
- Mã tệp nguồn: `libfile_edb13beb929881919202993f75fad64e`.
- 14 trang PDF scan, tương ứng trang tổng 026–039; đã đọc mặt bằng, bảng ký hiệu, ghi chú và khung tên của cả 14 trang.
- SHA-256: `f4dabe21dabebf988b4733863575b862070fde8c04636ec2e5ed3ebf06d968f7`.
- Bộ bản vẽ: **BC-01 đến BC-14**, ngày phát hành ghi trong khung tên **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**. Tỷ lệ ghi dưới mặt bằng: **1/100**.
- Công trình trong khung tên: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Địa chỉ ghi trên bản vẽ: thửa đất số 212, tờ bản đồ số 13, P. Thạc Gián, quận Thanh Khê, thành phố Đà Nẵng. Đây là thông tin của hồ sơ, không cập nhật lại địa danh trong bản ghi này.

Phần này cung cấp **bố trí thiết bị báo cháy và các giao diện giám sát/điều khiển trên mặt bằng**. Chưa thấy sơ đồ nguyên lý loop, địa chỉ từng thiết bị, ma trận nguyên nhân–kết quả, chi tiết đấu dây hay bảng khối lượng chính thức trong 14 trang này. Các con số kiểm đếm dưới đây là kết quả đọc ký hiệu từ bản scan, không phải khối lượng nghiệm thu hoặc dự toán.

Không thay đổi mã nguồn mô hình V16 trong lần đọc này. Không tự xác lập trình tự khởi động bơm/quạt hoặc kết luận tuân thủ tiêu chuẩn chỉ từ mặt bằng.

## 2. Chỉ mục đủ 14 trang

| Trang PDF | Trang tổng | Mã bản vẽ | Nội dung | Cao độ đọc trên mặt bằng, m |
|---:|---:|---|---|---|
| 1 | 026 | BC-01 | Mặt bằng báo cháy tầng hầm | Khu đỗ xe −3,340; sảnh lõi −3,300 |
| 2 | 027 | BC-02 | Mặt bằng báo cháy tầng 1 | +1,500 |
| 3 | 028 | BC-03 | Mặt bằng báo cháy tầng 2 | +5,700 |
| 4 | 029 | BC-04 | Mặt bằng báo cháy tầng 3 | +9,000 |
| 5 | 030 | BC-05 | Mặt bằng báo cháy tầng 4 | +12,300 |
| 6 | 031 | BC-06 | Mặt bằng báo cháy tầng 5 | +15,600 |
| 7 | 032 | BC-07 | Mặt bằng báo cháy tầng 6 | +18,900 |
| 8 | 033 | BC-08 | Mặt bằng báo cháy tầng 7 | +22,500 |
| 9 | 034 | BC-09 | Mặt bằng báo cháy tầng 8 | +25,800 |
| 10 | 035 | BC-10 | Mặt bằng báo cháy tầng 9 | +29,100 |
| 11 | 036 | BC-11 | Mặt bằng báo cháy tầng 10 | +32,400 |
| 12 | 037 | BC-12 | Mặt bằng báo cháy tầng 11 | +35,700 |
| 13 | 038 | BC-13 | Mặt bằng báo cháy tầng 12 | +39,000 |
| 14 | 039 | BC-14 | Mặt bằng báo cháy tầng tum | Chưa chốt cao độ từ tờ này |

Cao độ trên là mốc mặt bằng, **không phải cao độ lắp đầu báo**. Không cộng một chiều cao lắp đặt giả định cho tất cả các phòng hoặc tất cả các tầng.

### Hệ trục phục vụ đăng ký vào mô hình

- Tầng nổi: trục 1–5 có các nhịp **5700 + 2500 + 5200 + 10200 = 23600 mm**; trục A–C có các nhịp **11700 + 10600 = 22300 mm**.
- BC-01 có chuỗi trục kéo dài về phía trái: **23050 + 5700 + 2500 + 5200 + 10200 = 46650 mm**. Đây là chuỗi trục đọc trên mặt bằng báo cháy hầm; không đồng nhất với kích thước bao ngoài hầm/sân/ramp trong bản vẽ kiến trúc.
- Khi dựng, bám giao điểm trục và kích thước đã ghi, không căn giữa ảnh theo khung trang. Lấy tọa độ phẳng từ kích thước; hình scan dùng để đối chiếu vị trí.

## 3. Từ điển ký hiệu thiết bị

Tên gọi dưới đây theo bảng ký hiệu của bộ BC. Mã trong ngoặc là nhãn trên bản vẽ, không mặc nhiên là địa chỉ loop.

| Ký hiệu nhận diện | Tên theo bản vẽ | Phân biệt cần giữ khi dựng |
|---|---|---|
| S trong vòng tròn có khung vuông | Đầu báo cháy khói địa chỉ | Một thiết bị; không gộp với đầu báo phía trên trần giả |
| S có chỉ số TR | Đầu báo cháy khói địa chỉ trên trần giả | Thiết bị riêng trong khoảng không phía trên trần giả |
| H trong vòng tròn có khung vuông | Đầu báo cháy nhiệt địa chỉ | Khác với đầu báo nhiệt thường ở hầm |
| H trong vòng tròn, không khung vuông | Đầu báo cháy nhiệt thường | Nhánh đầu báo thường, có giao diện CZ; không tự gán địa chỉ cho từng đầu báo |
| Ký hiệu điện trở/cuối tuyến | Thiết bị kiểm tra hệ thống cuối nguồn | Lưu riêng, chưa có trị số điện trở trong phần này |
| P trong ô vuông | Nút nhấn địa chỉ | Tách khỏi còi đèn và loa; chưa chốt cao độ lắp |
| Ký hiệu còi đèn | Còi đèn báo cháy địa chỉ | Không nhầm với ký hiệu đầu báo nhiệt |
| Ký hiệu loa | Loa thông báo và hướng dẫn thoát nạn | Không gộp thành còi đèn, không tự nối vào loop đầu báo |
| FCP | Tủ trung tâm báo cháy | Có tại tầng 1; tách khỏi tủ BMS/tủ điện |
| CZ | Module giám sát đầu báo thường | Giao diện cho nhánh đầu báo thường; không phải đầu báo khói |
| I/O, nhãn MFD | Module giám sát van hút khói tầng | Bảng ký hiệu gọi là **giám sát**; không tự nâng thành điều khiển |
| I/O, nhãn MSB | Module điều khiển tủ điện | Có trong BC-02; không suy ra phạm vi cắt điện từ tên MSB |
| I/O, nhãn SEAF | Module điều khiển quạt hút khói | Chờ đối chiếu đúng quạt và tủ điều khiển trong hồ sơ cơ điện |
| I/O, nhãn PAF | Module điều khiển quạt tạo áp | Tách quạt tạo áp khỏi quạt cấp khí bù và quạt thông gió thông thường |
| I/O, nhãn CKB | Module điều khiển quạt cấp khí bù | Không tự dùng chung ID với FAF/EAF đang có trong HVAC |
| I/O, nhãn FIRE PUMP | Module giám sát bơm | Tên trong bảng ký hiệu là **giám sát bơm**; chưa đủ căn cứ đặt lệnh khởi động/dừng từ FCP |
| MM nối ký hiệu mực nước | Module giám sát mực nước bể | Không suy ra dung tích, mực tác động hoặc số phao |
| MM nối val | Module giám sát van báo cháy | Module điện và van cơ khí là hai đối tượng liên quan, không phải một hình khối |
| MM nối công tắc dòng chảy | Module giám sát công tắc dòng chảy | Theo tên bảng ký hiệu là **công tắc dòng chảy**; không đổi thành công tắc áp suất vì nét chữ scan nhỏ |

### Đọc đúng cặp S và S-TR

Các vị trí có ký hiệu S đặt cạnh S-TR thể hiện **hai đầu báo khác nhau**. Khi dựng 3D, một đầu báo phục vụ không gian bên dưới trần và một đầu báo ở phía trên trần giả; cần đối chiếu mặt bằng trần và cao độ lắp. Khoảng lệch ngang rất nhỏ giữa hai ký hiệu trên bản vẽ là cách thể hiện, chưa đủ căn cứ coi đó là khoảng cách thực giữa hai đầu báo.

Chỉ gán mã quản lý BIM nội bộ sau này; để trống trường địa chỉ loop, số loop và mã terminal đến khi có sơ đồ hoặc bảng địa chỉ được xác nhận.

## 4. Ghi nhận theo từng mặt bằng

### 026 — BC-01, tầng hầm

- Khu đỗ xe và vùng tiếp cận ramp dùng nhiều **đầu báo nhiệt thường H dạng tròn không khung vuông**. Các chuỗi kích thước lặp 4000 mm, một số đoạn 3000 mm là kích thước bố trí trên tờ này; không biến thành quy tắc khoảng cách chung cho mọi tầng.
- Có các ký hiệu **CZ** và thiết bị kiểm tra cuối nguồn của nhánh đầu báo thường. Nhìn thấy CZ ở khu tiếp cận cầu thang phía trái, gần lõi cầu thang 1 và phía đông lõi; cần sơ đồ nhánh để chốt quan hệ điện.
- Hai phòng kỹ thuật ở phía trên trục A, vùng 4–5, mỗi phòng thể hiện lưới 2 × 2 đầu báo nhiệt địa chỉ; tổng đọc được 8 H có khung vuông ở hai phòng này. Cụm giao diện ở phía phải có FIRE PUMP, giám sát mực nước, van báo cháy và công tắc dòng chảy.
- Phòng hút khói phía trái gần trục B có 1 S và module SEAF.
- Sảnh giữa các thang máy có 1 cặp S + S-TR. Kho không cháy có 2 S. Dải tiền sảnh/hành lang kỹ thuật phía nam lõi có 3 S.
- Phòng kỹ thuật điện và phòng máy tăng áp có H địa chỉ. Có các giao diện PAF, CKB và MFD quanh khu lõi; tên giao diện chưa chứng minh số lượng hay công suất quạt.
- Có cụm nút nhấn, còi đèn, loa tại khu tiếp cận lối ra/cầu thang phía trái và phía đông lõi.
- Kiểm đếm sơ bộ: S = 7, S-TR = 1, H địa chỉ = 10. **Chưa chốt tổng đầu báo nhiệt thường H trong khu đỗ xe**; không đưa ra tổng thiết bị toàn hầm khi số này chưa được kiểm đếm và đối chiếu bảng khối lượng.
- Hai mốc −3,340 và −3,300 tiếp tục cần đối chiếu kiến trúc/kết cấu, như ghi nhận phần 01.

### 027 — BC-02, tầng 1

- **FCP** đặt trong khu **phòng vận hành tòa nhà + trực điều khiển chống cháy**, phía gần trục 4-B. Đây là vị trí tủ trung tâm báo cháy cần đưa vào mô hình khi triển khai.
- Đại sảnh có 4 cặp S + S-TR, bố trí 2 × 2; kích thước lưới đọc được 8000 × 8000 mm. Sảnh lõi có 2 cặp, cách nhau 6000 mm theo phương dài.
- Phòng khánh tiết có 4 S, lưới đọc được 6000 × 6000 mm.
- Dải không gian phía trên phòng vận hành có 2 S; trong phòng vận hành có 1 S; đoạn tiếp cận phòng có 1 S; hành lang thoát hiểm có 1 S.
- Khu phòng máy/bồn dầu phía dưới bên phải có 2 S theo ký hiệu bản vẽ. Giữ loại S để đối chiếu, không tự đổi sang đầu báo nhiệt từ suy đoán công năng.
- Phòng van PCCC có 1 S. Ba vị trí phòng/hộp kỹ thuật lõi có H địa chỉ.
- Có module MSB tại khu điện; MFD và hai MM giám sát van/công tắc dòng chảy ở khu kỹ thuật nước. Bảng ký hiệu BC-02 lặp mô tả MSB ở hai dòng, **không dùng hai dòng chú giải để tính thành hai module thực lắp**.

### 028 — BC-03, tầng 2

- Phòng truyền thống 4 S; phòng đào tạo 4 S; phòng Đảng đoàn 2 S; y tế 1 S; máy chủ 1 S; đoạn lối đi cạnh y tế 1 S; kỹ thuật nước 1 S.
- Hành lang ngang có 3 cặp S + S-TR, sảnh lõi có 2 cặp; có 3 H địa chỉ ở các vị trí kỹ thuật lõi.
- MFD và cụm giám sát van/công tắc dòng chảy gần kỹ thuật nước; hai cụm nút nhấn/còi đèn/loa gần các lối tiếp cận lõi.

### 029 — BC-04, tầng 3

- Phòng thí nghiệm thiết bị điện 4 S, phòng dự phòng các dự án tương lai 4 S, thư viện 4 S, kỹ thuật nước 1 S.
- Hành lang và sảnh lõi có tổng 5 cặp S + S-TR; lõi có 3 H địa chỉ. Giữ các vị trí theo mặt bằng phòng, không thay bằng lưới thiết bị chung cho toàn tầng.

### 030 — BC-05, tầng 4

- Nhóm phòng nghỉ có tổng 6 S: hai phòng nhỏ phía trái mỗi phòng 1 S; phòng dài ở giữa 2 S; hai phòng phía phải mỗi phòng 1 S.
- Sinh hoạt chung 1 có 2 S, sinh hoạt chung 2 có 2 S, sinh hoạt chung 3 có 4 S. Kỹ thuật nước có 1 S.
- Hành lang/lõi có 5 cặp S + S-TR; lõi có 3 H địa chỉ.

### 031 — BC-06, tầng 5

- Cơ cấu đầu báo đọc được tương tự tầng 4: nhóm phòng nghỉ 6 S; sinh hoạt chung 1/2 lần lượt 2/2 S; sinh hoạt chung 3 có 4 S; kỹ thuật nước 1 S; 5 cặp tại hành lang/lõi; 3 H lõi.
- Mặt bằng cửa/vách không hoàn toàn giống tầng 4. Số lượng tương tự không đồng nghĩa được sao chép nguyên tuyến cáp hoặc tọa độ phòng.

### 032 — BC-07, tầng 6

- Khu ăn uống có 6 S theo lưới 3 × 2, khoảng cách ghi 7000 × 7000 mm.
- **Căn tin pha chế có 6 H địa chỉ**, bố trí 2 cột × 3 hàng, khoảng cách ghi 3000 × 3000 mm. Không nhầm với phòng nghỉ nhân viên cantin có 1 S.
- Khu thể thao có **4 cặp S + S-TR**, bố trí 2 × 2, khoảng cách ghi 7000 × 7000 mm. Đây là điểm khác đáng chú ý so với nhiều phòng làm việc dùng S đơn ở các tầng khác.
- Ngoài ra có 5 cặp ở hành lang/lõi, 1 S kỹ thuật nước và 3 H lõi.

### 033 — BC-08, tầng 7

- Trưởng phòng 1, bộ phận LĐTL và trưởng phòng 2: mỗi phòng 1 S. Phòng hành chính và lao động có 2 S; khu kế hoạch và vật tư có 3 S.
- Phòng họp 2 S; kỹ thuật nước 1 S.
- Hành lang ngang có 2 cặp, không gian giải lao có 1 cặp, sảnh lõi có 2 cặp S + S-TR.
- Phòng phục vụ có 1 H, cùng 3 H kỹ thuật lõi.

### 034 — BC-09, tầng 8

- PX sửa chữa 2 S, tổ trưởng điện 1 S, PX vận hành 1 S, máy chủ 1 S, trưởng phòng 1 S, kỹ thuật và an toàn 2 S.
- Phòng phía dưới bên phải có 2 S; kỹ thuật nước 1 S.
- Tổng 5 cặp S + S-TR ở hành lang, giải lao và sảnh lõi; H tại phục vụ và ba vị trí kỹ thuật lõi.

### 035 — BC-10, tầng 9

- Thủ quỹ 1 S, kế toán trưởng 1 S, tài chính kế toán 4 S, xây dựng và QLDA 4 S.
- Hai phòng ban kiểm soát phía dưới có tổng 2 S; kỹ thuật nước 1 S.
- 5 cặp S + S-TR ở hành lang/giải lao/lõi; 4 H gồm phục vụ và kỹ thuật lõi.

### 036 — BC-11, tầng 10

- Ba phòng nghỉ phía trên mỗi phòng 1 S; hai phòng Phó TGĐ mỗi phòng 1 S; phòng TGĐ 2 S.
- Phòng họp 2 S, kỹ thuật nước 1 S; 5 cặp S + S-TR ở hành lang/giải lao/lõi.
- 4 H gồm phòng phục vụ và ba vị trí kỹ thuật lõi.

### 037 — BC-12, tầng 11

- Bốn phòng lãnh đạo và bốn phòng nghỉ: mỗi phòng đọc được 1 S, tổng 8 S.
- Thư ký 1 S, phòng họp 1 S, kỹ thuật nước 1 S; không tự sao chép hai S của phòng họp tầng 10 sang tầng này.
- 5 cặp S + S-TR ở hành lang/giải lao/lõi; 4 H gồm phục vụ và kỹ thuật lõi.

### 038 — BC-13, tầng 12

- Phòng khách 2 S, hậu cần 1 S, phục vụ 1 H.
- Khu hội nghị, kể cả dải phía trên khu ghế/sân khấu, có 6 S: 2 cột × 3 hàng. Khoảng cách ngang ghi 6000 mm; các hàng theo phương dài có chuỗi 3800–8000–8000–3800 mm.
- Sảnh giải lao có **4 cặp S + S-TR**, kích thước giữa các vị trí 8000 × 6000 mm; sảnh lõi có 2 cặp.
- Kỹ thuật nước có 1 S, ba vị trí kỹ thuật lõi có H địa chỉ. Hai cụm nút nhấn/còi đèn/loa nhìn thấy gần trục B, tại lối cầu thang phía trái và cửa khu hội nghị phía phải.
- Có MFD và các MM giám sát van/công tắc dòng chảy tại khu kỹ thuật nước.

### 039 — BC-14, tầng tum

- Sảnh giữa thang máy có 2 cặp S + S-TR; phòng kỹ thuật phía trái có 1 cặp; phòng kỹ thuật nước có 1 S.
- Có 4 H địa chỉ ở các vị trí kỹ thuật: hộp kỹ thuật phía phải dưới thang máy, phòng kỹ thuật điện, vị trí phía dưới phòng kỹ thuật điện và hộp kỹ thuật điện phía trái sảnh.
- Có 2 MM cho van báo cháy/công tắc dòng chảy, cùng các I/O nhãn **CKB, PAF, SEAF**. Chưa có sơ đồ để định danh các quạt thực được ghép nối.
- Không thấy ký hiệu nút nhấn P, còi đèn hay loa bố trí trên mặt bằng BC-14; bảng ký hiệu tờ này cũng không liệt kê ba loại đó. Ghi nhận này chỉ phản ánh tờ bản vẽ, không kết luận có/không cần trang bị.
- Không thấy MFD như các tầng điển hình; không tự tạo thêm một MFD tại tum chỉ vì sao chép nhóm thiết bị tầng dưới.
- Phần sân mái rộng ngoài nhà tum không có bố trí đầu báo trong tờ này. Không lấp đầy đầu báo lên toàn mái bằng thuật toán tự sinh.

## 5. Bảng kiểm đếm đầu báo sơ bộ từ ký hiệu

**Phương pháp:** đếm ký hiệu trong mặt bằng, loại bảng chú giải; S đơn và S trong cặp S + S-TR đều tính vào cột S, còn đầu báo trên trần tính riêng vào cột S-TR. Đây là số đọc thủ công để kiểm soát mô hình ở bước tiếp theo. Chưa đối chiếu bảng thiết bị chính thức; không dùng làm khối lượng mua sắm.

| Tầng | Bản vẽ | S địa chỉ trong không gian phòng | S-TR phía trên trần giả | H địa chỉ | H thường |
|---|---|---:|---:|---:|---|
| Hầm | BC-01 | 7 | 1 | 10 | Có, chưa chốt số lượng |
| 1 | BC-02 | 18 | 6 | 3 | Không thấy ký hiệu loại này |
| 2 | BC-03 | 19 | 5 | 3 | Không thấy |
| 3 | BC-04 | 18 | 5 | 3 | Không thấy |
| 4 | BC-05 | 20 | 5 | 3 | Không thấy |
| 5 | BC-06 | 20 | 5 | 3 | Không thấy |
| 6 | BC-07 | 17 | 9 | 9 | Không thấy |
| 7 | BC-08 | 16 | 5 | 4 | Không thấy |
| 8 | BC-09 | 16 | 5 | 4 | Không thấy |
| 9 | BC-10 | 18 | 5 | 4 | Không thấy |
| 10 | BC-11 | 15 | 5 | 4 | Không thấy |
| 11 | BC-12 | 16 | 5 | 4 | Không thấy |
| 12 | BC-13 | 16 | 6 | 4 | Không thấy |
| Tum | BC-14 | 4 | 3 | 4 | Không thấy |
| **Cộng riêng tầng 1–12** | **BC-02–13** | **209** | **66** | **48** | Không cộng hầm/tum vào dòng này |

Không tính một tổng cuối cho toàn bộ hệ thống vì phần H thường tầng hầm còn mở, và số lượng module/còi đèn/nút nhấn/loa chưa đối chiếu danh mục thiết bị. Các cụm P/còi đèn/loa ở tầng 1–12 chủ yếu nhìn thấy tại hai vùng tiếp cận lõi; cần kiểm tra số lượng và phạm vi phát âm bằng bản vẽ/sơ đồ tương ứng trước khi chốt.

## 6. Giao diện báo cháy với các hệ khác

| Nhóm giao diện | Nguồn thể hiện | Dữ liệu đã có | Dữ liệu chưa có, không tự suy ra |
|---|---|---|---|
| FCP | BC-02, tầng 1 | Vị trí mặt bằng tủ | Hãng, model, số loop, dung lượng, nguồn/ắc quy, mạng liên tủ |
| Đầu báo thường qua CZ | BC-01, hầm | Loại H thường, CZ, ký hiệu cuối tuyến | Số nhánh/zone, giới hạn số đầu, điện trở cuối tuyến, topology và giám sát lỗi |
| MFD | Hầm và các mặt bằng tầng 1–12 | Vị trí module, tên chức năng giám sát van hút khói tầng | Van thực, trạng thái phản hồi, cơ cấu chấp hành, lệnh điều khiển, chế độ an toàn |
| MSB | BC-02 | Giao diện điều khiển tủ điện | Danh sách tải cắt/giữ, mạch cấp nguồn ưu tiên, thời điểm và điều kiện cắt |
| SEAF/PAF/CKB | BC-01, BC-14 | Giao diện quạt hút khói/tạo áp/cấp khí bù | Mã quạt, lưu lượng, áp suất, tủ, phản hồi, liên động và chế độ tay/tự động |
| FIRE PUMP | BC-01 | Giao diện giám sát bơm | Số bơm, bơm chính/dự phòng/bù, lưu lượng/cột áp, logic khởi động |
| Mực nước bể | BC-01 | Điểm giám sát mực nước | Bể nào, dung tích, mức thấp/cao, vị trí cảm biến, số tín hiệu |
| Van báo cháy/công tắc dòng chảy | BC-01–14 | Ký hiệu thiết bị và module giám sát | DN, cao độ, hệ nước phục vụ, vùng sprinkler, địa chỉ và kiểu tiếp điểm |
| Loa thoát nạn | BC-01–13 | Vị trí loa trên mặt bằng | Bộ điều khiển, tuyến loa, vùng phát, công suất, giám sát lỗi, thông điệp và logic |

Bồn inox sinh hoạt đang có trong mô hình và hệ cấp nước sinh hoạt không tự trở thành bể dự trữ chữa cháy. Chưa xác lập điểm nối giữa hai hệ chỉ vì cùng nằm trong phạm vi mái hoặc hầm.

## 7. Ghi chú kỹ thuật cần giữ nguyên khi phối hợp

### 7.1 Khoảng không phía trên trần giả

Các tờ tầng nổi ghi:

- Cáp điện luồn trong ống **SP** làm bằng vật liệu không cháy.
- Các đường ống kỹ thuật làm bằng vật liệu không cháy.
- **Đầu báo cháy lắp đặt cách miệng thổi điều hòa > 1 m**, bản vẽ viện dẫn **mục 6.10 TCVN 5738:2021**.
- Chỗ đường ống/cáp xuyên tường, sàn, vách phải chèn bịt hoặc xử lý thích hợp để không làm giảm các chỉ tiêu kỹ thuật về cháy theo yêu cầu của kết cấu.

Đây là ghi nhận nội dung hồ sơ thiết kế. Bản ghi này không xác nhận tình trạng hiệu lực của tiêu chuẩn hoặc mức đáp ứng của công trình. Giữ đúng dấu **>**, không tự đổi thành ≥. Chưa có đủ định nghĩa hình học chi tiết trong mặt bằng để tự quy định đo từ tâm đầu báo đến tâm miệng thổi; bước phối hợp cần xác định cách đo theo tài liệu áp dụng.

Chữ SP chưa kèm đường kính hoặc quy cách vật liệu cụ thể trong phần này; không tự gán một đường kính ống cho tất cả tuyến cáp. Chưa đọc được loại cáp, số lõi, tiết diện, khả năng chịu lửa, sơ đồ tuyến hoặc nguồn dự phòng.

### 7.2 Các việc cần kiểm tra trong mô hình sau khi đủ dữ liệu

1. Đặt đầu báo theo đúng mặt phẳng trần/phía trên trần giả và công năng phòng; tách S khỏi S-TR.
2. So vị trí đầu báo với miệng thổi HVAC để kiểm tra ghi chú > 1 m. Giữ kết quả là điểm cần đối chiếu nếu thiếu cao độ hoặc vị trí miệng thổi chính xác.
3. Đối chiếu đầu báo/loa/còi đèn với đèn, máng cáp, ống gió, ống nước, dầm và các vùng tiếp cận bảo trì. Không tạo dây/ống bay thẳng xuyên qua thiết bị khác.
4. Đi tuyến cáp tới đúng đầu nối/đế thiết bị theo topology được cung cấp; chưa có sơ đồ thì để trạng thái tuyến chưa xác định, không tự nối tất cả thiết bị thành một loop vòng duy nhất.
5. Theo dõi riêng các vị trí xuyên kết cấu/ngăn cháy và chi tiết chèn bịt; không chỉ hiển thị đường cáp xuyên qua sàn.
6. Đồng bộ module với thiết bị cơ khí/điện thực để tránh tạo hai bản sao của cùng quạt, van hoặc tủ. Module và thiết bị được giám sát vẫn là hai đối tượng riêng có liên kết.
7. Kiểm tra phạm vi quan sát/sử dụng nút nhấn, còi đèn, loa và khả năng tiếp cận FCP theo hồ sơ chi tiết; chưa tự gán cao độ hoặc vùng phủ âm thanh.

## 8. Các điểm mở mới, nối tiếp F-RFI-001–018

Các mã này là mã theo dõi nội bộ bản ghi, không phải mã trên bản vẽ thiết kế và không đồng nghĩa đã xác định lỗi thiết kế.

| Mã | Nội dung | Nguồn/vị trí | Cần bổ sung hoặc đối chiếu |
|---|---|---|---|
| F-RFI-019 | Chưa có địa chỉ, phân loop và topology các tuyến báo cháy/loa | BC-01–14 | Sơ đồ nguyên lý, bảng địa chỉ, danh mục thiết bị và bản vẽ tuyến |
| F-RFI-020 | Cặp S + S-TR có hai mặt phẳng lắp nhưng chưa chốt cao độ | Đại sảnh, hành lang, sảnh lõi, thể thao T6, kỹ thuật tum | Kiến trúc trần, mặt cắt, cao độ trần/kết cấu và chi tiết lắp |
| F-RFI-021 | Ghi chú đầu báo cách miệng thổi > 1 m chưa được kiểm chứng trong 3D | Ghi chú các tờ BC | Vị trí/biên dạng miệng thổi và đầu báo chính xác, cách đo áp dụng |
| F-RFI-022 | H thường, CZ và cuối tuyến ở hầm chưa chốt số lượng/nhánh | BC-01 | Kiểm đếm độc lập, bảng khối lượng, sơ đồ zone/nhánh và trị số cuối tuyến |
| F-RFI-023 | MFD mang ký hiệu I/O nhưng bảng chú giải gọi là giám sát | Hầm, tầng 1–12 | Sơ đồ I/O, mô tả van, tiếp điểm phản hồi và ma trận nguyên nhân–kết quả |
| F-RFI-024 | Chưa ghép chắc chắn SEAF/PAF/CKB với quạt, ống gió và tủ | BC-01, BC-14; đối chiếu HVAC/PCCC cơ khí | Mã quạt, vị trí, lưu lượng/áp, tủ, tín hiệu phản hồi, nguồn và logic |
| F-RFI-025 | FIRE PUMP và giám sát mức chưa đủ dữ liệu xác định hệ chữa cháy nước | BC-01 | Sơ đồ nước chữa cháy, bể, bơm, van, DN, cao độ, nguồn và tín hiệu |
| F-RFI-026 | MSB lặp trong bảng chú giải; chưa rõ tải nào điều khiển | BC-02 | Sơ đồ nguồn, tủ và danh sách tải; không nhân số lượng từ dòng chú giải |
| F-RFI-027 | Chưa chốt số lượng chính thức, quy cách và cao độ các thiết bị | BC-01–14 | Bảng thiết bị/khối lượng, model, chi tiết lắp; đối chiếu bảng đếm sơ bộ mục 5 |
| F-RFI-028 | Loa thoát nạn chưa có sơ đồ/vùng phát và quan hệ với FCP | BC-01–13 | Sơ đồ loa, tủ thông báo, vùng phát, nguồn và logic kích hoạt |
| F-RFI-029 | Chưa có quy cách cáp, ống SP, xuyên ngăn cháy và nguồn dự phòng | Ghi chú các tờ BC | Thuyết minh, chi tiết tuyến, chèn bịt, nguồn/ắc quy và thiết kế điện |

## 9. Kết nối với hai phần đã đọc

| Phần | Phạm vi đã tích lũy | Tệp ghi nhận |
|---|---|---|
| 01, trang 001–012 | Hồ sơ chung, tổng mặt bằng, tiếp cận chữa cháy, yêu cầu ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md` — `libfile_509ffe124d6081919236f95bef6338e5` |
| 02, trang 013–025 | Thoát nạn tầng 1–12; trang phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md` — `libfile_ec2743038d888191bc7c104d36772e8b` |
| 03, trang 026–039 | Mặt bằng báo cháy hầm, tầng 1–12, tum; đầu báo, thiết bị thông báo, FCP và module giao diện | Tệp hiện tại |

Phần 03 bổ sung vị trí thiết bị cho phạm vi còn thiếu trong hai phần trước. Các vấn đề về thoát nạn, cao độ mái/hầm, cửa và tiếp cận chữa cháy trong phần 01–02 vẫn giữ nguyên trạng thái chờ đối chiếu; mặt bằng báo cháy không tự giải quyết các điểm đó.

**Trạng thái sau phần 03:** đã có dữ liệu bố trí báo cháy theo 14 mặt bằng. Tiếp tục đọc các phần hồ sơ sau, ưu tiên sơ đồ nguyên lý và các hệ chữa cháy nước, hút khói/tạo áp cùng ma trận liên động khi được cung cấp. Chưa chuyển các giả định chưa xác minh thành hình học hay logic điều khiển trong mã nguồn.
