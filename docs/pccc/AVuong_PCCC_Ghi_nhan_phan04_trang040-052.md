# A VƯƠNG - Ghi nhận hồ sơ PCCC, phần 04: trang 040-052

Ngày ghi nhận: 26/11/2026. Mục đích: tích lũy kiến thức thiết kế phục vụ mô hình BIM và phối hợp các hệ của trụ sở A Vương. Chưa chỉnh sửa mã nguồn V16 trong lần đọc này.

## 1. Nguồn và phạm vi đã đọc

- Tệp nguồn: `8. QUYỂN 2.8 - PCCC_phan04_trang040-052.pdf`.
- Mã tệp: `libfile_f2932a10deb48191a97485ef676bb916`.
- 13 trang scan, không có lớp văn bản trích xuất; đã xem mặt bằng/sơ đồ, bảng ký hiệu, ghi chú và khung tên trên toàn bộ 13 trang.
- Kích thước tệp: 80.284.936 byte. SHA-256: `6922bdf26b7125d5917c85b47a9a0d263db7fe0de2b05acb6d84b22c83cd0fcc`.
- Các tờ kỹ thuật phát hành ngày **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**.
- Công trình: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Thông tin địa danh trong hồ sơ được giữ theo khung tên, không tự cập nhật.

Phần 04 bổ sung sơ đồ nguyên lý báo cháy, lắp đặt, loa thông báo, phòng trực chống cháy, rồi bắt đầu mặt bằng chữa cháy nước. Các thông số dưới đây là dữ liệu **đọc từ hồ sơ**, không phải kết quả kiểm định, tính toán thủy lực hoặc xác nhận hiện trạng đã lắp đặt. Các viện dẫn tiêu chuẩn được ghi theo bản vẽ; chưa thực hiện rà soát hiệu lực hay thẩm định áp dụng tiêu chuẩn trong bản ghi này.

## 2. Chỉ mục 13 trang

| Trang PDF | Trang tổng | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 040 | BC-15 | Sơ đồ nguyên lý hệ thống báo cháy; danh mục sản phẩm; thuyết minh |
| 2 | 041 | BC-16 | Chi tiết lắp đặt hệ thống báo cháy, tủ, chuông/nút ấn, giá treo máng cáp |
| 3 | 042 | BC-17 | Sơ đồ nguyên lý và chi tiết lắp hệ thống loa thông báo |
| 4 | 043 | BC-18 | Chi tiết phòng trực điều khiển chống cháy |
| 5 | 044 | Không có mã tờ kỹ thuật | Trang phân phần: HỆ THỐNG CHỮA CHÁY |
| 6 | 045 | CC-01 | Mặt bằng chữa cháy tầng hầm |
| 7 | 046 | CC-02 | Mặt bằng chữa cháy tầng 1 |
| 8 | 047 | CC-03 | Mặt bằng chữa cháy tầng 2 |
| 9 | 048 | CC-04 | Mặt bằng chữa cháy tầng 3 |
| 10 | 049 | CC-05 | Mặt bằng chữa cháy tầng 4 |
| 11 | 050 | CC-06 | Mặt bằng chữa cháy tầng 5 |
| 12 | 051 | CC-07 | Mặt bằng chữa cháy tầng 6 |
| 13 | 052 | CC-08 | Mặt bằng chữa cháy tầng 7 |

Các mặt bằng CC-01 đến CC-08 ghi tỷ lệ 1/100. Không dùng tỷ lệ này để quy đổi kích thước của sơ đồ nguyên lý BC-15 hoặc các biểu tượng thiết bị.

## 3. Trang 040, BC-15 - Cấu trúc hệ thống báo cháy

### 3.1 Tủ trung tâm, phần mềm và các giao diện

- Khối trung tâm trong sơ đồ ghi **hệ thống trung tâm báo cháy địa chỉ 4 loop, mỗi loop 250 địa chỉ**, màn hình LCD cảm ứng màu 7 inch, **IRIS sản xuất EU**, có ắc quy backup.
- Bảng sản phẩm ghi thêm khả năng kết nối **64 tủ**, cloud giám sát từ xa qua smartphone/máy tính. Đây là thông tin cấu hình/khả năng được chỉ định trong hồ sơ; không đồng nghĩa công trình có 64 tủ, đã kết nối cloud hoặc đã cung cấp tài khoản truy cập.
- Có máy tính, phần mềm đồ họa **OBSERVER**, kết nối **CAT5E** về trung tâm. Ghi chú mô tả phần mềm hiển thị vị trí cháy trên mặt bằng và có thể giám sát/điều khiển hệ báo cháy. Không tự thay bằng BMS hoặc giả định giao thức BMS chưa nêu.
- Có nguồn phụ **UPS IRIS PS72**, trên khối sơ đồ ghi **UPS PS72-24VDC**. Đây là nguồn phụ 24 VDC theo tờ thiết kế, không tự diễn giải thành UPS máy tính 220 VAC thông thường.
- Các mũi giao diện tại trung tâm gồm liên động thang máy, tín hiệu đến hệ âm thanh và nhãn **Cảnh sát PCCC**; chưa có đủ mô tả giao thức, thiết bị truyền tin hay thông điệp để triển khai kết nối thực.
- Sơ đồ thể hiện dây tiếp địa ký hiệu **Rđ**, chưa đọc thấy trị số yêu cầu điện trở tiếp địa trên tờ này.

### 3.2 Phân nhóm loop theo nhãn bản vẽ

| Nhóm nhãn | Phạm vi tầng trên sơ đồ |
|---|---|
| LOOP 1 | Hầm, tầng 1, 2, 3, 4 |
| LOOP 2 | Tầng 5, 6, 7, 8, 9 |
| LOOP 3 | Tầng 10, 11, 12, tum |
| LOOP 4 | Tủ được ghi là loại 4 loop, nhưng không thấy nhóm tầng/tuyến mang nhãn LOOP 4 trong sơ đồ này |

Mỗi dòng tầng thể hiện đường đi và về mang cùng nhãn loop, có ký hiệu rút gọn nhiều thiết bị. Đây là sơ đồ nguyên lý theo nhóm, chưa đủ để xác định thứ tự địa chỉ, tuyến cáp vật lý nối giữa mọi tầng, phân đoạn cách ly hoặc đường đi chính xác trong máng. Không tự kết luận loop 4 đã lắp card, để dự phòng toàn bộ hay đáp ứng tỷ lệ dự trữ chỉ từ việc không có nhãn tuyến.

### 3.3 Nhánh đầu báo thường ở hầm

- Có **3 module CZ** nối với ba nhóm đầu báo nhiệt thường ghi **H x26**, **H x28**, **H x26**.
- Tổng nhãn số lượng của ba nhóm là **80 H thường**. Đây là tổng suy ra từ sơ đồ, chưa phải kết quả kiểm đếm độc lập toàn bộ ký hiệu H thường trên mặt bằng BC-01.
- Khối địa chỉ hầm còn ghi S x7, S-TR x2, H địa chỉ x2, nút nhấn x2, còi/đèn x2, cùng các MM/I/O liên quan. Cần giữ riêng thiết bị trên loop và nhánh thường qua CZ; 80 đầu báo thường không tự trở thành 80 địa chỉ độc lập.

### 3.4 Giao diện cơ điện thể hiện trên sơ đồ

| Nhãn | Chức năng ghi trong bảng sản phẩm BC-15 | Quy cách/model đọc được |
|---|---|---|
| val, MM | Giám sát van báo cháy | SENSOIRIS MINP M |
| FS, MM | Giám sát công tắc dòng chảy | SENSOIRIS MINP M |
| CZ | Giám sát đầu báo thường | SENSOIRIS MC-Z |
| SEAF | Điều khiển quạt hút khói | 2 IN/2 OUT, MIO22 |
| MSB | Điều khiển tủ điện | 2 IN/2 OUT, MIO22 |
| PAF | Điều khiển quạt tạo áp | 2 IN/2 OUT, MIO22 |
| CKB | Điều khiển quạt cấp khí bù | 2 IN/2 OUT, MIO22 |
| FIRE PUMP | Giám sát bơm | 4 INPUT, MIO40 |
| MFD | **Điều khiển** van hút khói tầng | MIO22 |
| Mực nước bể | Giám sát mực nước **bể PCCC** | MINP M |
| ELE | Điều khiển thang máy | 2 IN/2 OUT; dòng này chưa ghi model cụ thể |
| I/O, Báo cháy khí | Giám sát báo cháy khí | Chưa thấy quy cách model trong dòng danh mục |

Nhóm tum trên BC-15 có CKB, PAF, **ELE**, SEAF và I/O nhãn **Báo cháy khí**. Các tầng 1-12 có I/O Báo cháy khí trong sơ đồ rút gọn. Đây là những giao diện cần đối chiếu bổ sung với mặt bằng BC-01 đến BC-14; không tự đặt thiết bị trên mái hoặc trong phòng nếu chưa có vị trí lắp.

**Báo cháy khí** được giữ nguyên tên nguồn. Chưa xác định đó là giao diện với hệ chữa cháy khí, loại khí nào hoặc thiết bị phát hiện rò khí; không tự đổi thành cảm biến gas/CO. Tương tự, I/O ELE chưa cho biết tầng đưa thang về, chế độ ưu tiên hay trình tự điều khiển.

FIRE PUMP được chỉ định là module giám sát 4 đầu vào. Tờ BC-18 có tủ điều khiển đóng/ngắt máy bơm riêng. Hai thông tin này không đủ căn cứ cho phép nút lệnh khởi động/dừng bơm trực tiếp từ FCP trong mô phỏng hoặc vận hành.

### 3.5 Các đầu báo và thiết bị thông báo trong danh mục

| Thiết bị | Tên/quy cách trên BC-15 |
|---|---|
| Nút nhấn khẩn địa chỉ | Có cách ly; SENSOIRIS MCP 150 |
| Còi và đèn | 32 âm, **loại thường**, SF100RSST |
| Đầu báo khói địa chỉ S | 4 độ nhạy, SENSOIRIS S130 |
| Đầu báo khói địa chỉ S-TR | 4 độ nhạy, gắn trên trần giả, SENSOIRIS S130 |
| Đầu báo nhiệt địa chỉ H | SENSOIRIS T110 |
| Đầu báo nhiệt thường H | SENSOMAG F10 theo chữ của bảng sản phẩm |

Tên/model được chép theo scan, chưa kiểm chứng bằng catalogue hãng. Bảng mang tiêu đề **Bảng khối lượng**, nhưng phần nhìn thấy chỉ có cột ký hiệu và tên sản phẩm, **không có cột số lượng**. Không coi đó là bảng BOQ đã chốt.

### 3.6 Yêu cầu kỹ thuật trong thuyết minh BC-15

- Nguồn viện dẫn thiết kế báo cháy: **TCVN 5738:2021**.
- Phát hiện cháy nhanh, báo động rõ, báo sự cố nhanh, chống nhiễu; tránh bị hệ khác ảnh hưởng và tránh mất chức năng một phần/toàn bộ trước hoặc khi phát hiện cháy.
- Tổng điện trở đường dây tín hiệu trên mỗi kênh báo cháy **không lớn hơn 100 ohm** theo thuyết minh.
- Số kênh dự trữ tại trung tâm **ít nhất 10%**.
- Hai nguồn độc lập: **220 V từ nguồn ưu tiên** và **ắc quy dự phòng**.
- Dung lượng dự phòng đáp ứng ít nhất **24 giờ thường trực và 1 giờ khi có cháy**. Chưa có bảng tải/dòng tiêu thụ hoặc dung lượng Ah để tính ắc quy.
- Nhiệt độ/độ ẩm nơi đặt tủ theo tài liệu kỹ thuật và hướng dẫn nhà sản xuất.
- Dây tín hiệu báo cháy chống cháy **tối thiểu 30 phút** theo thuyết minh.

### 3.7 Quy cách cáp và ống: ghi cả các khác biệt

| Vị trí ghi | Nội dung đọc được | Cách lưu để đối chiếu |
|---|---|---|
| Bảng sản phẩm BC-15 | Cáp chống cháy, chống nhiễu **2 x 1,5 mm** theo cách ghi trên bảng | Chưa tự coi là quy cách duy nhất cho mọi tuyến |
| Chú dẫn cạnh trung tâm/đường tín hiệu | Cáp chống cháy, chống nhiễu **2 x 1,0 mm²** | Khác con số 1,5 ở bảng sản phẩm |
| Liên động thang máy, âm thanh | Cáp **1 x 2C x 1,0 mm² Cu/PVC/PVC-FR** | Giữ đúng chức năng mỗi tuyến |
| Nguồn cấp trung tâm | **220 VAC, 50 Hz**, cáp **1 x 3C x 1,5 mm² Cu/PVC/PVC-FR** | Cần phối hợp nguồn ưu tiên theo bản vẽ điện |
| Bảng sản phẩm, nguồn 24 VDC | Cáp chống cháy chịu **950 độ/3 giờ**, mã đọc **ITAL082(Y)** | Giữ như chỉ định nguồn; chờ xác nhận mã/quy cách bằng catalogue |
| Đường nguồn phụ trên sơ đồ | Cáp chống cháy **2 x 1,0 mm²** | Chưa có tính sụt áp hoặc tổng tải |
| Bảng sản phẩm/chi tiết lắp | **Ống PVC D20** | Chưa thống nhất với ghi chú ống SP không cháy trên mặt bằng |
| Kết nối máy tính | **CAT5E** | Tách khỏi loop đầu báo và nguồn 24 V |

Không suy ra yêu cầu tối thiểu 30 phút của toàn hệ đồng nghĩa mọi tuyến có cùng chỉ định 950 độ/3 giờ; cũng không tự bỏ yêu cầu cao hơn ở tuyến được ghi riêng.

## 4. Đối chiếu BC-15 với mặt bằng báo cháy đã đọc ở phần 03

Bảng sau giữ **hai tập số liệu riêng**: số kiểm đếm ký hiệu sơ bộ ở phần 03 và nhãn xN trong sơ đồ BC-15. Không tự chọn tập nào làm BOQ chính thức. Dấu `-` nghĩa là sơ đồ không thể hiện nhãn nhóm H địa chỉ trong dòng tầng đó, không có nghĩa đã xác nhận số thiết bị bằng 0.

| Tầng | Mặt bằng phần 03: S / S-TR / H địa chỉ | BC-15: nhãn S / S-TR / H địa chỉ |
|---|---|---|
| Hầm | 7 / 1 / 10 | 7 / 2 / 2; thêm H thường 26 + 28 + 26 |
| 1 | 18 / 6 / 3 | 9 / 3 / - |
| 2 | 19 / 5 / 3 | 18 / 6 / - |
| 3 | 18 / 5 / 3 | 19 / 6 / - |
| 4 | 20 / 5 / 3 | 19 / 6 / - |
| 5 | 20 / 5 / 3 | 20 / 6 / - |
| 6 | 17 / 9 / 9 | 19 / 6 / - |
| 7 | 16 / 5 / 4 | 19 / 6 / - |
| 8 | 16 / 5 / 4 | 18 / 6 / - |
| 9 | 18 / 5 / 4 | 20 / 6 / - |
| 10 | 15 / 5 / 4 | 11 / 6 / 11 |
| 11 | 16 / 5 / 4 | 15 / 6 / 7 |
| 12 | 16 / 6 / 4 | 15 / 6 / 7 |
| Tum | 4 / 3 / 4 | S thể hiện rút gọn, chưa có nhãn xN để chốt tổng từ dòng này |

Các khác biệt khác:

- **MFD:** mặt bằng phần 03 gọi module **giám sát** van hút khói tầng; BC-15 gọi **điều khiển**, model MIO22. Cần bảng I/O và ma trận nguyên nhân-kết quả để xác định cả lệnh và phản hồi.
- **Còi đèn:** mặt bằng gọi **địa chỉ**; danh mục BC-15 gọi **loại thường**. Sơ đồ rút gọn dùng cùng hình ký hiệu trên dòng loop chưa đủ để giải quyết cách cấp nguồn/điều khiển thực.
- **Tầng 1:** mặt bằng có MFD, còn BC-15 thể hiện MSB trong dòng tầng 1. Không tự thay MFD bằng MSB hoặc thêm/bỏ một module khi chưa rõ thiết kế.
- **Tum:** BC-15 có ELE và Báo cháy khí ngoài CKB/PAF/SEAF; BC-14 chưa cho vị trí đầy đủ các giao diện mới này.
- **Hầm:** đã có số nhóm H thường trong sơ đồ, nhưng cần đối chiếu lại nhánh CZ và các H địa chỉ, không dùng 80 để đóng toàn bộ vấn đề khối lượng.

## 5. Trang 041, BC-16 - Chi tiết lắp đặt

### 5.1 Đầu báo và tuyến ống tới thiết bị

Ba kiểu thể hiện:

1. Đầu báo lắp nổi dưới trần bê tông, có hộp đấu dây, ống điện PVC và bộ kẹp ống. Kích thước lặp giữa các bộ kẹp là **1200 mm** trên chi tiết.
2. Đầu báo tại mặt dưới sàn bê tông, ống điện PVC **âm sàn**, dẫn tới hộp/đế đầu báo. Chi tiết này không phải cho phép tự đục/cắt dầm hoặc thay đổi kết cấu.
3. Đầu báo lắp **dưới trần giả**, từ tuyến ống/hộp trên trần bê tông đi xuống bằng **ống điện mềm**. Cần mô hình riêng hộp, đoạn mềm và đế; không kéo một dây thẳng xuyên trần rồi kết thúc lơ lửng.

Chi tiết có thể dùng để phân biệt mặt phẳng lắp khi đối chiếu cặp S/S-TR, nhưng chưa cung cấp cao độ trần của từng phòng. Không áp một khoảng cách trần bê tông-trần giả duy nhất cho toàn nhà.

### 5.2 Tủ trung tâm và module

- Chi tiết khối tủ ghi kích thước **rộng 430 x cao 660 x sâu 117 mm**; cần đối chiếu cấu hình tủ/bộ nguồn thực tế trước khi dùng làm kích thước chế tạo.
- Có đường kích thước **1500 mm** từ sàn bê tông tới vị trí tham chiếu trên hình tủ. Không tự đổi thành cao độ đáy của cả cụm tủ khi chưa xác định đúng đường chuẩn.
- Module giám sát/điều khiển trong chi tiết đặt khoảng **300 mm dưới trần giả**, nối bằng **ống PVC âm tường** tới tủ/hộp nối.
- Bộ nguồn dự phòng thể hiện dưới khối trung tâm; không gộp nguồn này với bộ lưu điện đèn sự cố 2 giờ trong phòng trực.

### 5.3 Chuông và nút ấn

- Nút ấn báo động: đường tâm/vị trí tham chiếu ghi **1250 mm** trên sàn trong chi tiết.
- Có kích thước ngang **300 mm** từ trục nút ấn tới mép cửa trên hình minh họa.
- Chuông báo động: vị trí tham chiếu **300 mm dưới trần**.
- Ống luồn dây **PVC D20**, có hộp đấu dây tại thiết bị. Cần đối chiếu loại còi đèn thực do BC-15 và mặt bằng đang khác cách mô tả.

### 5.4 Giá treo máng cáp

Chi tiết thể hiện giá treo, ty ren mạ kẽm **M8/M10**, tắc kê đạn, bu lông/êcu/long đen, nắp máng, co/tê và vị trí nối máng. Có thép góc **V30 x 30 x 3 mm** trong kiểu giá đỡ máng rộng hơn. Chưa có đủ dữ liệu tải trọng, khoảng cách giá đỡ toàn tuyến và cao độ tuyến thực để tự sinh một hệ treo đồng nhất cho mọi tầng.

## 6. Trang 042, BC-17 - Loa thông báo và hướng dẫn thoát nạn

### 6.1 Sơ đồ

- Tủ điều khiển loa đặt tại **phòng trực chống cháy**; có liên động về trung tâm báo cháy.
- Nguồn thể hiện gồm **nguồn ưu tiên** và **nguồn máy phát điện**. Không tự coi hai nguồn này là cùng bộ ắc quy của FCP.
- Trục sơ đồ có các nhánh tầng **hầm, tầng 1 đến tầng 12**; không có dòng tum trên tờ này.
- Dây tín hiệu chống cháy **2 x 1,0** được ghi trên các nhánh; chi tiết ghi dây nguồn **2 x 1,0 mm/PVC D20** theo cách viết của bản vẽ.
- Các dòng hầm và tầng 2-12 vẽ hai biểu tượng loa, riêng tầng 1 vẽ một. Mặt bằng BC-02 trước đó đọc thấy hai vị trí loa tầng 1. Chưa coi số biểu tượng sơ đồ rút gọn là số lượng chốt; cần đối chiếu danh mục/vùng phát.

### 6.2 Chi tiết lắp và ghi chú âm thanh

- Loa gắn tường có hộp đấu nối; vị trí tham chiếu trong chi tiết cách trần giả **300 mm**.
- Ghi chú yêu cầu phần trên loa gắn tường cách sàn **ít nhất 2,3 m**, cách trần **tối thiểu 0,15 m**. Đây là các mốc khác nhau; không thay mốc trên loa bằng tâm loa.
- Mức âm tổng thể theo ghi chú: **không thấp hơn 75 dBA tại khoảng cách 3 m** từ tín hiệu cảnh báo, **không quá 120 dBA** tại bất kỳ vị trí nào.
- Mức cảnh báo cao hơn tiếng ồn thường xuyên **ít nhất 15 dBA**; đo ở cao độ **1,5 m** trên sàn.
- Phòng ngủ: cao hơn tiếng ồn thường xuyên ít nhất **15 dBA**, tổng thể **không nhỏ hơn 70 dBA và không quá 120 dBA**; đo ngang đầu người đang ngủ.
- Nơi dùng thiết bị chống ồn hoặc mức ồn trên **95 dBA** phải kết hợp cảnh báo ánh sáng theo ghi chú; cho phép thiết bị ánh sáng nhấp nháy.
- Thiết bị cảnh báo/chỉ dẫn bằng giọng nói phải phát âm thanh trong dải **200-5000 Hz** theo hồ sơ.

Chưa có model/công suất loa, sơ đồ ampli, trở kháng/điện áp đường loa, vùng phát, mức suy hao hoặc đo kiểm âm học. Không suy ra vùng phủ đạt yêu cầu từ việc thấy hai biểu tượng loa trên một tầng.

## 7. Trang 043, BC-18 - Phòng trực điều khiển chống cháy

Phòng có tên **P. vận hành tòa nhà + trực điều khiển chống cháy**, tương ứng khu FCP tầng 1 đã đọc ở BC-02. Tờ chi tiết bổ sung:

- **Trung tâm báo cháy địa chỉ 4 loop**.
- **Tủ điều khiển đóng ngắt máy bơm chữa cháy**.
- **Tủ điều khiển đóng ngắt quạt tạo áp, hút khói, cấp khí bù bằng tay**.
- Điện thoại liên lạc hai chiều; chú dẫn liệt kê phòng trực/phòng bơm, thang máy chữa cháy, phòng máy phát điện, phòng máy tạo áp và phòng máy thang máy. Chưa có sơ đồ tuyến/đầu cuối để chốt số máy hoặc giao thức.
- **Tủ dụng cụ phá dỡ thô sơ**, ký hiệu **CNCH**.
- Đèn chiếu sáng sự cố có bộ lưu điện **2 giờ**, thể hiện gần các cửa.
- Hai cửa ký hiệu **DC1**; vẫn cần đối chiếu bảng cửa và tính năng ngăn cháy từ phần kiến trúc/PCCC trước, không tự đổi mã thành cửa có một cấp EI giả định.

Tủ loa được BC-17 chỉ định đặt ở phòng trực nhưng BC-18 chưa định vị riêng bằng nhãn rõ. Máy tính đồ họa từ BC-15 cũng cần bổ sung vị trí/lối bảo trì bằng bản bố trí thiết bị. Không đặt tùy ý vào khoảng trống giữa phòng.

## 8. Trang 044 - Chuyển sang hệ thống chữa cháy

Trang này là trang phân phần **HỆ THỐNG CHỮA CHÁY**, không phải sơ đồ nguyên lý hệ nước. Không gán một mã CC hoặc tính như mặt bằng thiết bị.

## 9. Bộ CC-01 đến CC-08 - Thiết bị và tuyến nước chữa cháy

### 9.1 Từ điển ký hiệu cần tách khỏi hệ cấp thoát nước sinh hoạt

| Nhóm | Tên đọc trong bảng ký hiệu | Lưu ý dựng mô hình |
|---|---|---|
| CH1 | Tủ chữa cháy vách tường trọn bộ, cuộn vòi dài **20 m** | Riêng CC-01 ghi **2 họng**; các tờ tầng 1-7 không ghi thêm cụm 2 họng trong dòng chú giải |
| HK | **Họng khô** | Tách khỏi CH1 và sprinkler; không đổi tên thành họng nước sinh hoạt |
| SPR1, SPR2, SPR3, SPR4 | Nhãn tuyến đứng tại lõi | Các nhãn đọc được ghi **DN100**; CC-08 chỉ chú dẫn SPR1 và SPR3, cần đối chiếu sơ đồ đứng |
| HR | Nhãn tuyến đứng **HR-DN32** | Giữ nguyên nhãn, cần sơ đồ để xác nhận đầy đủ chức năng/quan hệ với HK |
| Sprinkler hướng lên | Loại **68 độ C** | Khác hình học/hướng làm việc với đầu hướng xuống |
| Sprinkler hướng xuống | Loại **68 độ C** | Không gộp hai ký hiệu cạnh nhau thành một đầu phun |
| Sprinkler trong khung nét đứt ở hầm | Chú giải ghi **hướng lên, lắp dưới ống gió** | Giữ nguyên chỉ định đặc thù để đối chiếu chi tiết; không tự đổi sang hướng xuống |
| Quả cầu | **Quả cầu chữa cháy tự động** | Khác bình xách tay và sprinkler; chưa có khối lượng/chất chữa cháy/nhiệt độ kích hoạt |
| Tam giác | **Bình chữa cháy xách tay** | Chưa đủ dữ liệu chọn loại bột/CO2, dung tích hay khối lượng chỉ từ ký hiệu |
| Van bi | Van bi | Không gộp với van bướm giám sát |
| Van bướm có công tắc | Van bướm kèm công tắc giám sát | Liên hệ với module MM bằng dữ liệu kết nối; không biến thành một đối tượng duy nhất |
| FL | Công tắc dòng chảy | Cần đối chiếu với nhãn FS phía báo cháy trước khi ghép ID |
| Van giảm áp | Van giảm áp | Có trong chú giải hầm/tầng 1; chưa có áp đặt và phạm vi phân vùng áp |
| GV, van một chiều | Van cổng, van một chiều | Có trong chú giải tầng 1; xác định từng vị trí theo tuyến thực |
| Trụ ngoài nhà | Trụ chữa cháy ngoài nhà **3 cửa** | Khác họng tiếp nước từ xe chữa cháy |
| Họng tiếp nước | Họng tiếp nước chữa cháy **2 cửa** | Giữ riêng điểm tiếp vào hệ chữa cháy và tiếp vào họng khô |
| Tủ ngoài nhà | Tủ đựng phương tiện chữa cháy ngoài nhà | Có ký hiệu trong cụm thiết bị ngoài nhà ở CC-02 |

Không lấy DN làm đường kính ngoài chế tạo ống. Chưa có chỉ định đủ về vật liệu, tiêu chuẩn ống, chiều dày, kiểu nối và lớp sơn trong các tờ này. Không nối các tuyến SPR/HR vào nước sinh hoạt vì trùng vùng lõi kỹ thuật.

### 9.2 Đăng ký tọa độ và cao độ

- Trục tầng nổi tiếp tục **1-5: 5700 + 2500 + 5200 + 10200 = 23600 mm**; **A-C: 11700 + 10600 = 22300 mm**.
- Hầm có chuỗi trục kéo về phía trái **23050 + 5700 + 2500 + 5200 + 10200 = 46650 mm**. Đây là kích thước chuỗi trục, không thay kích thước bao ngoài kiến trúc.
- Các mốc đọc ở vùng chính: hầm đỗ xe **-3,340 m**, sảnh lõi **-3,300 m**; tầng 1 **+1,500 m**; tầng 2 **+5,700 m**; tầng 3 **+9,000 m**; tầng 4 **+12,300 m**; tầng 5 **+15,600 m**; tầng 6 **+18,900 m**; tầng 7 **+22,500 m**.
- Nhiều chữ cao độ tại sảnh bị chồng tuyến ống/nét chú dẫn; dùng mốc rõ và đối chiếu kiến trúc trước khi gán Z. Những mốc mặt bằng này không phải cao độ tim ống, đầu phun hoặc miệng họng.

### 9.3 Ghi nhận từng mặt bằng

| Trang / tờ | Bố trí và điểm cần giữ |
|---|---|
| **045 / CC-01, hầm** | Mạng sprinkler phủ vùng đỗ xe lớn, phần cánh phải và các không gian kỹ thuật thể hiện. Có nhánh đọc DN25, DN32, DN40, DN50 và các tuyến/riser DN100. Lưới kích thước vùng đỗ xe thường 3500 mm, một số đoạn 3000/4000 mm, thay đổi tại mép/vách. Dọc tuyến ống gió hút khói có nhiều đầu phun riêng trong khung nét đứt. Cụm đường ống/quạt/thiết bị phía phải và các đường về lõi cần sơ đồ nước để xác lập kết nối. Hai quả cầu tự động nhìn thấy trong phòng phía trên A, vùng gần 4-5. Có CH1 và HK; giữ phân biệt với tam giác bình xách tay. |
| **046 / CC-02, tầng 1** | Đại sảnh có nhiều vị trí cặp đầu hướng lên/hướng xuống; khánh tiết và phòng vận hành có các đầu theo lưới phòng. Có sprinkler ở hành lang thoát hiểm và vùng sảnh lõi. Lõi chú dẫn SPR1/2/3/4-DN100, HR-DN32. Tại ngoài nhà phía 1-A có các điểm tiếp nước, trụ chữa cháy/tủ phương tiện; có chú dẫn riêng **trụ tiếp nước vào họng khô**. Gần 5-C có cụm trụ chữa cháy ngoài nhà và tiếp nước vào hệ chữa cháy. Không gộp các điểm tiếp nước thành một đầu nối. |
| **047 / CC-03, tầng 2** | Bố trí theo phòng truyền thống, đào tạo, Đảng đoàn, y tế, hành lang và lõi. Phòng máy chủ phía dưới bên phải không thấy lưới đầu phun như phòng Đảng đoàn trên tờ này; giữ đúng phạm vi đọc, chờ hồ sơ hệ chữa cháy liên quan, không tự bổ sung sprinkler bằng lưới tự sinh. SPR1-4-DN100 và HR-DN32 tiếp tục được chú dẫn. |
| **048 / CC-04, tầng 3** | Tuyến nhánh phân theo thí nghiệm thiết bị điện, dự phòng dự án và thư viện. Thư viện có nhiều hàng đầu phun theo lưới phòng; không thay bằng sơ đồ phòng họp tầng khác. Hành lang/lõi có cặp ký hiệu; các cỡ nhánh thay đổi theo đoạn. |
| **049 / CC-05, tầng 4** | Đầu phun phân theo các phòng nghỉ và sinh hoạt chung 1/2/3. Tuyến nhánh đi qua vị trí vách/cửa thể hiện; cần cao độ thực và chi tiết xuyên vách khi dựng. Không coi mọi phòng ngủ là một phòng lớn mở thông. |
| **050 / CC-06, tầng 5** | Cùng nhóm công năng nghỉ/sinh hoạt nhưng cửa và ranh phòng khác tầng 4. Giữ tọa độ/nhánh riêng theo tờ này, không sao chép nguyên hình học vì số phòng tương tự. |
| **051 / CC-07, tầng 6** | Khu ăn uống, căn tin pha chế, nghỉ nhân viên và thể thao có bố trí riêng. **Phòng thể thao có nhiều cặp đầu hướng lên/hướng xuống** trong khi các vùng ăn uống/pha chế chủ yếu dùng ký hiệu hướng xuống theo từng vị trí. Đây là vị trí phải phối hợp trần, đèn và HVAC; không đặt các đầu của cặp trùng cao độ. |
| **052 / CC-08, tầng 7** | Mạng theo trưởng phòng, LĐTL, hành chính-lao động, kế hoạch-vật tư, giải lao, phục vụ và phòng họp. Phòng họp có lưới riêng. Chú dẫn tại lõi chỉ thấy **SPR1-DN100, HR-DN32, SPR3-DN100**, khác các tờ tầng dưới có bốn SPR; cần sơ đồ đứng để biết tuyến kết thúc, chuyển tiếp hay thiếu chú dẫn. |

Không chốt tổng chiều dài ống hoặc tổng sprinkler theo các bản scan này. Chưa có cao độ tuyến/chi tiết nhánh đứng, fittings và sơ đồ đứng để lập khối lượng 3D đầy đủ.

### 9.4 Bình chữa cháy xách tay theo các bảng tính trên tờ CC

Các bảng dùng loại nguy hiểm cháy **trung bình**, công suất bình nhỏ nhất **3-A***, khoảng cách di chuyển lớn nhất **20 m**, diện tích bảo vệ tối đa **150 m²/bình**. Dấu sao giữ theo nguồn, chưa đọc thấy giải thích trong phần này. Không đổi ký hiệu 3-A* thành tên một loại bình hoặc khối lượng kg.

| Tầng | Tờ | Diện tích bảng tính, m² | Số bình tính toán ghi trên bảng | Dự phòng ghi 10% | Tổng cần trang bị |
|---|---|---:|---:|---:|---:|
| Hầm | CC-01 | 1.179 | 8,0 | 1 | 9 |
| 1 | CC-02 | 525 | 4,0 | 1 | 5 |
| 2 | CC-03 | 566 | 4,0 | 1 | 5 |
| 3 | CC-04 | 566 | 4,0 | 1 | 5 |
| 4 | CC-05 | 566 | 4,0 | 1 | 5 |
| 5 | CC-06 | 566 | 4,0 | 1 | 5 |
| 6 | CC-07 | 566 | 4,0 | 1 | 5 |
| 7 | CC-08 | 566 | 4,0 | 1 | 5 |
| **Cộng riêng 8 bảng trên** | | | | | **44** |

Đây là tổng **cần trang bị theo bảng của tám tầng đã có trong phần 04**, không phải tổng bình cho toàn công trình và chưa phải kết quả đối chiếu đủ từng tam giác bố trí. Diện tích bảng tính không tự thay diện tích sàn kiến trúc hoặc diện tích tính thủy lực sprinkler.

Chiều dài vòi **20 m**, khoảng cách đi đến bình **20 m** và các vòng cung phạm vi trên mặt bằng là ba thông tin khác nhau; không coi đường tròn vẽ trên mặt bằng là bằng chứng toàn bộ hành lang đạt khoảng cách đi thực.

### 9.5 Dự phòng sprinkler và nhóm nguy cơ theo thuyết minh trên mặt bằng

- CC-01, hầm: thuyết minh ghi **nhóm 2**.
- CC-02 đến CC-08, tầng 1-7: thuyết minh ghi **nhóm 1**.
- Các hộp thuyết minh cùng nêu mỗi tầng bố trí **<100 đầu sprinkler**, viện dẫn **bảng 1 và mục 5.1.12 TCVN 7336:2021**, chọn dự phòng **3 đầu sprinkler cho mỗi tầng**.
- Đây là nội dung lựa chọn trong bản vẽ. Chưa kiểm đếm độc lập đủ mọi đầu hướng lên/hướng xuống/đầu dưới ống gió để xác nhận điều kiện <100, đặc biệt tại hầm. Không coi 3 đầu dự phòng là 3% và không dùng cùng một SKU cho mọi loại đầu khi chưa xác định model.
- Các tờ tầng nổi lặp ghi chú: cáp trong ống **SP bằng vật liệu không cháy** phía trên trần giả; ống kỹ thuật không cháy; xuyên tường/sàn/vách phải chèn bịt hoặc xử lý để không giảm chỉ tiêu kỹ thuật về cháy của kết cấu. Điểm này cần đối chiếu với ống PVC D20 trong BC-15/16/17.

## 10. Thông tin đã bổ sung và phần còn mở so với bản ghi phần 03

| Điểm theo dõi cũ | Cập nhật từ phần 04 | Trạng thái sau đọc |
|---|---|---|
| F-RFI-019: loop, topology, địa chỉ | Đã có nhóm LOOP 1-3, tủ 4 loop, 250 địa chỉ/loop | Có sơ đồ nhóm; chưa có bảng địa chỉ/tuyến cáp và phân đoạn cụ thể |
| F-RFI-020: vị trí S/S-TR | BC-16 có ba kiểu lắp và đoạn ống mềm xuống trần giả | Chưa có đủ Z theo từng phòng |
| F-RFI-022: H thường/CZ hầm | BC-15 ghi 3 nhóm 26/28/26, tổng 80 | Còn đối chiếu mặt bằng, nhánh và thiết bị cuối nguồn |
| F-RFI-023: MFD giám sát/điều khiển | BC-15 gọi điều khiển, MIO22 | Đã phát hiện khác cách gọi giữa các tờ, chưa đóng vấn đề |
| F-RFI-024: SEAF/PAF/CKB | Có model 2IN/2OUT và tủ điều khiển tay phòng trực | Chưa ghép chắc với từng quạt/tủ và logic liên động |
| F-RFI-025: bơm/bể PCCC | MIO40 4INPUT, MM mức bể PCCC; bắt đầu có mặt bằng nước | Chưa có thông số thiết kế bơm/bể và sơ đồ nước đầy đủ |
| F-RFI-026: MSB | MIO22 và một khối MSB trên dòng tầng 1 BC-15 | Chưa có danh sách tải cắt/giữ hoặc nguyên nhân-kết quả |
| F-RFI-027: số lượng/model/cao độ | Có model danh mục và chi tiết lắp; phát hiện số xN khác mặt bằng | Cần đối chiếu chính thức trước khi lập BOQ |
| F-RFI-028: loa | Có trục hầm-T12, tủ loa, nguồn, yêu cầu âm thanh | Chưa có ampli, model/công suất, phân vùng và xác nhận số lượng T1 |
| F-RFI-029: cáp/ống/nguồn | Có các quy cách và thời gian nguồn dự phòng | Có khác biệt 1,0/1,5 và SP/PVC; chưa có bảng tải/ắc quy |

Không sửa ngược nội dung đã ghi theo các mặt bằng ở phần 03 để che mất khác biệt. Khi triển khai mô hình, lưu nguồn theo tờ và giữ trạng thái chưa xác nhận đối với dữ liệu đang không thống nhất.

## 11. Các điểm mở mới, nối tiếp F-RFI-001 đến F-RFI-029

Mã F-RFI là mã theo dõi của bản ghi, không phải mã thiết kế hoặc kết luận lỗi.

| Mã | Nội dung cần đối chiếu | Nguồn | Dữ liệu để giải quyết |
|---|---|---|---|
| F-RFI-030 | Số đầu báo S/S-TR/H trên BC-15 khác kiểm đếm sơ bộ mặt bằng | BC-01-15, bảng mục 4 | Bảng khối lượng, bảng địa chỉ, revision có hiệu lực và kiểm đếm độc lập |
| F-RFI-031 | Còi đèn địa chỉ ở mặt bằng nhưng loại thường trong danh mục | BC-01-15 | Model thực, sơ đồ module/nguồn, dây điều khiển và cách giám sát |
| F-RFI-032 | Ống SP không cháy và PVC D20 được chỉ định ở các tờ khác nhau | Ghi chú mặt bằng; BC-15-17 | Quy cách vật liệu, khu vực áp dụng và bản hiệu chỉnh/giải thích thiết kế |
| F-RFI-033 | Cáp 2x1,5 trong danh mục và 2x1,0 trên sơ đồ | BC-15 | Bảng cáp, tải, chiều dài, sụt áp và yêu cầu chịu lửa theo tuyến |
| F-RFI-034 | Tủ 4 loop nhưng mới thấy nhóm LOOP 1-3 | BC-15 | Cấu hình card, dự trữ địa chỉ/tải và sơ đồ loop 4 nếu có |
| F-RFI-035 | Vị trí/chức năng ELE và Báo cháy khí chưa rõ; MFD tầng 1 chưa đồng bộ | BC-15 so với BC-02/14 | Mặt bằng giao diện, hệ chữa cháy khí nếu có, I/O và ma trận liên động |
| F-RFI-036 | Chưa định vị riêng tủ loa, máy tính; chưa đủ nội dung tủ điều khiển tay | BC-15/17/18 | Bố trí phòng trực, kích thước/bảo trì, sơ đồ tủ và điều khiển |
| F-RFI-037 | Tầng 7 chỉ chú dẫn SPR1/SPR3, tầng dưới có SPR1-4 | CC-01-08 | Sơ đồ đứng và mặt cắt chuyển tuyến; không tự cắt/nhân riser |
| F-RFI-038 | Đầu sprinkler dưới ống gió có chỉ định riêng; cặp hướng lên/hướng xuống cần tách | CC-01, CC-02-08 | Chi tiết đầu phun/ống gió/trần, hướng lắp, Z và phạm vi bảo vệ |
| F-RFI-039 | Chưa có thủy lực, phân vùng áp, nguồn/bơm/bể và nguyên lý hệ nước đầy đủ | CC-01-08 | Các phần hồ sơ tiếp theo, thông số van/bơm/bể, tuyến kết nối và cao độ |
| F-RFI-040 | Số bình theo bảng cần đối chiếu vị trí; khu máy chủ T2 chưa xác định hệ bảo vệ từ phần này | CC-02-08 | Danh mục bình/chất chữa cháy, đếm ký hiệu, hồ sơ chữa cháy khí/phạm vi bảo vệ |
| F-RFI-041 | Cao độ tuyến ống, đầu phun, trần và thiết bị chưa chốt | BC-16/17, CC-01-08 | Mặt bằng trần, mặt cắt/chi tiết lắp, kiến trúc và phối hợp HVAC |
| F-RFI-042 | Điều kiện <100 đầu/tầng trong thuyết minh dự phòng chưa kiểm đếm đủ | CC-01-08 | Kiểm đếm theo loại đầu, danh mục dự phòng và bảng thiết bị |

## 12. Quy tắc dữ liệu để triển khai BIM sau khi đủ hồ sơ

- Phân hệ riêng: báo cháy địa chỉ, nhánh đầu báo thường, còi/đèn, loa, điện thoại chữa cháy, điều khiển tay, sprinkler, CH1, họng khô, trụ ngoài nhà và điểm tiếp nước.
- Giữ quan hệ module-thiết bị thực bằng ID liên kết; không sinh bản sao quạt, van, tủ hoặc bơm chỉ vì cùng xuất hiện trong bản vẽ báo cháy và bản vẽ cơ khí.
- Gắn nguồn `tờ/trang`, loại ký hiệu, model đọc được, tọa độ có căn cứ và trạng thái xác nhận. Địa chỉ loop/terminal, Z chưa có, lưu lượng/áp, K-factor/RTI và vật liệu ống chưa biết để trống, không lấp bằng mặc định rồi hiển thị như dữ liệu thiết kế.
- Tuyến ống khi dựng phải có nhánh, co/tê, chuyển cỡ và đầu nối tới đầu phun/họng/van; không nối hai đường chỉ bằng giao cắt trong ảnh. Kích thước 2D không đủ để kết luận hai ống khác hệ thực sự giao nhau ở cùng cao độ.
- Hai đầu của một cặp S/S-TR hoặc sprinkler hướng lên/hướng xuống là hai thiết bị cần mặt phẳng lắp thích hợp. Không dùng độ lệch ngang ký hiệu để mặc định vị trí thực.
- Bồn inox cấp nước sinh hoạt hiện có trong mô hình không tự được tính là bể nước PCCC; chờ dung tích và kết nối bể PCCC từ hồ sơ.
- Chỉ mô phỏng phản ứng bơm/quạt/thang máy/cắt điện theo ma trận liên động được cung cấp. Các tên giao diện trên BC-15 không tự xác định trình tự, thời gian trễ, điều kiện reset hoặc quyền dừng thiết bị.

## 13. Trạng thái hồ sơ tích lũy

| Phần đã đọc | Nội dung chính | Bản ghi liên quan |
|---|---|---|
| 01, trang 001-012 | Chung, tổng mặt bằng, tiếp cận chữa cháy, ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md`, `libfile_509ffe124d6081919236f95bef6338e5` |
| 02, trang 013-025 | Thoát nạn tầng 1-12; trang phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md`, `libfile_ec2743038d888191bc7c104d36772e8b` |
| 03, trang 026-039 | Mặt bằng báo cháy hầm-tum, BC-01-14 | `AVuong_PCCC_Ghi_nhan_phan03_trang026-039.md`, `libfile_d04baef234088191947477e7df9cfaaa` |
| 04, trang 040-052 | BC-15-18, phân phần chữa cháy và CC-01-08 | Tệp hiện tại |

Đã đọc đến **trang tổng 052**. Đã có nguyên lý nhóm báo cháy và bố trí chữa cháy nước **hầm đến tầng 7** trong phần này. Chưa có mặt bằng chữa cháy tầng 8 trở lên hoặc nguyên lý thủy lực đầy đủ trong phần 04; tiếp tục đọc tài liệu sau trước khi triển khai full code PCCC.
