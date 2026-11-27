# A VƯƠNG - Ghi nhận hồ sơ PCCC, phần 08: trang 116-135

Ngày ghi nhận: 26/11/2026. Mục đích: tiếp tục tích lũy dữ liệu thiết kế để dựng BIM và phối hợp các hệ trụ sở A Vương. Nối tiếp bảy phần trước; chưa chỉnh sửa mã nguồn V16 trong lần đọc này.

## 1. Nguồn và phạm vi đọc

- Tệp: `8. QUYỂN 2.8 - PCCC_phan08_trang116-135.pdf`.
- Mã nguồn: `libfile_f0637417e9f08191ad0da51539c6632c`.
- Đủ **20 trang scan**, không có lớp văn bản trích xuất; đã xem toàn bộ trang và phóng to các sơ đồ trục, ghi chú, chi tiết, mặt bằng chỉ dẫn, bảng khối lượng và khung tên.
- Kích thước: **81.090.957 byte**. SHA-256: `2f08b8e07879d1fb7b2df7fce87dd57256edef1ee8e4506746d08a82fee6c4fd`.
- Khung tên ghi phát hành **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**.
- Công trình: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Giữ địa danh theo hồ sơ gốc, không tự cập nhật khung tên.

Phần này bổ sung HK-16 đến HK-20, sơ đồ chỉ dẫn thoát nạn SĐTN-01 đến SĐTN-13 từ hầm đến tầng 12, và bảng thống kê thiết bị KL-01. Không có SĐTN tầng tum/mái trong tệp này. Các số liệu dưới đây là dữ liệu đọc từ thiết kế; chưa phải kết quả tính toán lại, đo hiện trạng, nghiệm thu hay kết luận công trình đạt yêu cầu PCCC. Ghi nhận logic để chuẩn bị mô hình, không dùng làm hướng dẫn thao tác khẩn cấp/cài đặt tủ thực tế.

## 2. Chỉ mục đủ 20 trang

| Trang PDF | Trang tổng | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 116 | HK-16 | Sơ đồ nguyên lý hút khói: hành lang, hội trường T12, hầm |
| 2 | 117 | HK-17 | Sơ đồ nguyên lý tạo áp giếng thang máy, buồng thang 1 và 2 |
| 3 | 118 | HK-18 | Sơ đồ nguyên lý tạo áp các buồng đệm |
| 4 | 119 | HK-19 | Sơ đồ nguyên lý cấp khí bù hành lang, hội trường, hầm |
| 5 | 120 | HK-20 | Chi tiết lắp quạt, van, ống, cửa gió và ghi chú tạo áp |
| 6 | 121 | Không có mã tờ kỹ thuật | Trang phân phần: SƠ ĐỒ THOÁT NẠN |
| 7 | 122 | SĐTN-01 | Sơ đồ chỉ dẫn thoát nạn tầng hầm |
| 8 | 123 | SĐTN-02 | Sơ đồ chỉ dẫn thoát nạn tầng 1 |
| 9 | 124 | SĐTN-03 | Sơ đồ chỉ dẫn thoát nạn tầng 2 |
| 10 | 125 | SĐTN-04 | Sơ đồ chỉ dẫn thoát nạn tầng 3 |
| 11 | 126 | SĐTN-05 | Sơ đồ chỉ dẫn thoát nạn tầng 4 |
| 12 | 127 | SĐTN-06 | Sơ đồ chỉ dẫn thoát nạn tầng 5 |
| 13 | 128 | SĐTN-07 | Sơ đồ chỉ dẫn thoát nạn tầng 6 |
| 14 | 129 | SĐTN-08 | Sơ đồ chỉ dẫn thoát nạn tầng 7 |
| 15 | 130 | SĐTN-09 | Sơ đồ chỉ dẫn thoát nạn tầng 8 |
| 16 | 131 | SĐTN-10 | Sơ đồ chỉ dẫn thoát nạn tầng 9 |
| 17 | 132 | SĐTN-11 | Sơ đồ chỉ dẫn thoát nạn tầng 10 |
| 18 | 133 | SĐTN-12 | Sơ đồ chỉ dẫn thoát nạn tầng 11 |
| 19 | 134 | SĐTN-13 | Sơ đồ chỉ dẫn thoát nạn tầng 12 |
| 20 | 135 | KL-01 | Bảng thống kê khối lượng thiết bị: nước, khí, báo cháy, EXIT/SC, tạo áp/hút khói |

## 3. HK-16, trang 116 - Nguyên lý hút khói

### 3.1 Ba mạng hút khói riêng

| Mạng | Quạt ghi trên sơ đồ | Q (m³/h) | Áp ghi trên sơ đồ | Tuyến/miệng |
|---|---|---:|---|---|
| Hành lang T1-T12 | TM/SEF01, ly tâm trên mái | 20.100 | H ≥ 975 Pa | Trục 1000×700 - EI60; nhánh tầng 1000×280 - EI60; MHK 300×300 |
| Hội trường T12 | TM/SEF02, ly tâm ở tầng kỹ thuật/sân thượng | 36.200 | H ≥ 460 Pa | Nhánh sơ đồ ghi 1000×280 - EI60, ba MHK 300×300 đại diện |
| Bãi xe hầm | H/SEF03, hướng trục | 75.800 | H ≥ 980 Pa | Đoạn 2000×550, 1500×500, **1000×500**; MHK 800×300 |

- Nhánh hành lang từng tầng có **MFD** tại chỗ nối trục đứng. Nguồn chú giải gọi MFD là **van chặn lửa, ngăn khói giới hạn chịu lửa EI60**.
- Trên nguyên lý, mỗi tầng hành lang vẽ ba miệng hút; trên mặt bằng HK-03 đến HK-12 phần 07 quan sát bốn miệng/tầng. Không giảm số mặt bằng theo biểu tượng rút gọn; cần đối chiếu với KL-01 ghi 50 SEL 300×300 cho toàn hệ.
- Hội trường nguyên lý vẽ gộp tiết diện 1000×280; mặt bằng HK-13 có thêm đoạn **500×200** và nhiều BOD. Giữ chi tiết mặt bằng, không thay toàn tuyến bằng một tiết diện chung.
- Trục hành lang **1000×700** là dữ liệu mới so với nhánh ngang **1000×280**; không kéo nhánh 280 mm cao lên suốt tòa nhà làm trục chính.
- Hầm có đoạn **1000×500** trên nguyên lý và bảng KL; mặt bằng đã đọc chủ yếu thể hiện 2000×550/1500×500. Phải đối chiếu vị trí chuyển đoạn, không thêm côn/ống tại một vị trí tự chọn.
- Cửa xả hầm gọi tên **louver 2000×550, kèm lưới chắn côn trùng**; dữ liệu này làm rõ hơn chức năng đầu xả đã nêu F-RFI-068. Vị trí ngoài nhà/cao độ và khoảng cách 26,35 m vẫn cần ghép tổng mặt bằng.

### 3.2 Cao độ cửa và khoảng cách

- Đầu xả phía mái có chú thích **cách mái 2 m**, cửa xả kèm lưới chắn côn trùng; chú thích gần đầu chụp yêu cầu cách cửa sổ/cửa đi gần nhất **lớn hơn 5 m**.
- Ghi chú chung cùng tờ lại dùng cách diễn đạt **miệng xả gió cách mặt đất 2 m** và cách miệng lấy gió tươi, cửa sổ, cửa đi **tối thiểu 5 m**. Lưu cả hai cách ghi; không gộp mốc mặt đất và mái thành một datum cho mọi đầu xả.
- Chi tiết cửa thu khói và miệng cấp khí bù thể hiện khoảng cách **theo phương đứng ≥1500 mm**. Không nhầm với khoảng cách ngang 5 m giữa đầu xả/lấy gió ngoài nhà.
- H ≥ 975/460/980 **Pa** trong nhãn quạt là cột áp quạt; không phải chiều cao lắp, mét cột nước hoặc chênh áp trong buồng thang.

### 3.3 Vật liệu, chịu nhiệt, nguồn và liên động đọc từ ghi chú

- Thiết kế viện dẫn **TCVN 5687:2024** về thông gió, điều hòa không khí. Đây là tiêu chuẩn được hồ sơ ghi, không phải kết quả rà soát hiệu lực hiện hành trong lần đọc này.
- Nguồn tủ điều khiển lấy từ **hai nguồn**: một nguồn ưu tiên ở đầu trước cầu dao tổng và nguồn máy phát công trình, qua **ATS**.
- Cáp cấp nguồn hệ thống có thời gian chịu lửa **30 phút**. Trên tuyến đứng cũng có nhãn cáp nguồn chống cháy tối thiểu 30 phút.
- Quạt hút khói được chỉ định làm việc **1 giờ ở 300°C**.
- Đường ống hút khói **EI60**; quạt hút khói có mô tả bọc bằng vách ngăn chống cháy loại 1 **EI60**. Không dùng EI60 của vỏ bọc thay cho yêu cầu 300°C/1 giờ của quạt, hoặc ngược lại.
- **Van ngăn khói thường đóng**, EI60. Khi có cháy, hệ thông gió/điều hòa chung tự tắt; các van ngăn cháy **thường mở** của hệ chung tự đóng. Đây là hai nhóm van có chức năng và trạng thái ban đầu khác nhau.
- Tủ điều khiển liên động trung tâm báo cháy; quạt hút khói được điều khiển tự động và có nút khẩn bằng tay tại phòng trực PCCC hoặc lối thoát nạn từng tầng khi phần điều khiển tự động có sự cố.
- Sơ đồ có tủ điều khiển, tín hiệu từ tủ báo cháy, nguồn ưu tiên/dự phòng, nút ON/OFF tại phòng trực và nút theo tầng; hội trường/hầm có nút riêng. Chưa có chân đấu, địa chỉ module, số mạch động lực hoặc ma trận mở đúng tầng.

## 4. HK-17, trang 117 - Tạo áp giếng thang và hai buồng thang

### 4.1 Giếng thang máy

- Quạt **TM/PAF06**, Q **19.000 m³/h**, P **650 Pa**.
- Sơ đồ vẽ **hai giếng thang máy**, nối ở phía trên tới quạt gần tầng kỹ thuật; cửa tạo áp **300×300 mm** đặt ở đoạn trên của các giếng.
- Không tự coi hai hình giếng đại diện đủ số cabin/giếng vật lý trên mặt bằng có bốn vị trí thang. Cần ghép mặt bằng tum, mặt cắt thang và phạm vi phục vụ trước khi nối thiết bị cụ thể.
- Giếng thang không phải buồng đệm thang máy. Không nối lại sang TM/PAF04 chỉ vì cùng tên thang máy.
- Dưới sơ đồ có nguồn máy phát, nguồn ưu tiên PCCC, aptomat ba pha, tủ điều khiển tại phòng trực và nút ON/OFF bằng tay. Chưa có dòng định mức aptomat, công suất động cơ hoặc kiểu chuyển nguồn chi tiết.

### 4.2 Buồng thang 1, vùng trục 1-2

- Mã quạt **TM/PAF03**, sơ đồ ghi **21.000 m³/h, 600 Pa**; quạt ly tâm trên mái.
- Trục tạo áp **900×600 mm**, cửa CTA **300×300 mm** và nút tay theo tầng từ hầm đến T12 trên sơ đồ.
- **Khác mặt bằng HK-15 phần 07 ghi 20.100 m³/h, 600 Pa**. KL-01 có dòng quạt tạo áp ly tâm 21.000/600 nhưng không ghi tag. Lưu cả hai Q, chưa thay mặt bằng bằng sơ đồ hoặc ngược lại.
- Sơ đồ vẽ phạm vi hầm-T12; việc tách vùng hầm/buồng đệm và vị trí cửa thực vẫn cần ghép HK-01, HK-18. Không dùng cùng một cửa để cấp cho cả thang và khoang đệm.

### 4.3 Buồng thang 2, vùng trục 3-4

- Quạt **TM/PAF02**, Q **21.000 m³/h**, P **600 Pa**, lấy gió qua **louver 700×600**, lưới chắn côn trùng tại vùng hầm.
- Trục đứng **700×700 mm**, có CTA **300×300 mm** và nút tay theo tầng hầm-T12 trên sơ đồ.
- Trục 700×700 không được nhập thành mọi đoạn SPAD/600×700 thể hiện trên mặt bằng hầm; có thể có đoạn chuyển, cần xác nhận kích thước trong/ngoài và đúng đoạn.
- Cáp nguồn chống cháy tối thiểu 30 phút; tủ/phòng trực, nguồn ưu tiên và máy phát thể hiện như nhóm thang 1.

## 5. HK-18, trang 118 - Tạo áp các buồng đệm

### 5.1 Ba nhánh và lỗi mã cần giữ nguyên để đối chiếu

| Nhánh trên sơ đồ | Mã/nhãn đọc nguyên văn | Q/P | Đối chiếu phần 07 |
|---|---|---|---|
| Khoang đệm thang 1 tầng hầm, hình bên trái | Nhãn quạt lại ghi tạo áp buồng đệm thang máy **TM/PAF04** | 12.000 m³/h, 600 Pa | HK-01 có **TM/PAF05** 12.000/600 gần vùng thang 1; chưa tự đổi mã nguồn |
| Buồng đệm hầm-T12, hình giữa | **TM/PAF01** | 21.000 m³/h, 600 Pa | Phù hợp Q/P mặt bằng; trục sơ đồ ghi **900×700** |
| Buồng đệm thang máy tầng hầm, hình phải | **TM/PAF04** | 16.500 m³/h, 600 Pa | Phù hợp nhãn TM/PAF04 trên HK-01 |

Hai hình trái/phải cùng dùng PAF04 nhưng khác Q và khoang phục vụ. Đối chiếu vị trí/Q cho thấy nhánh 12.000 có khả năng tương ứng PAF05 của mặt bằng; đây là **suy luận cần xác nhận**, không phải tag đã được hiệu chỉnh trong thiết kế.

- Nhánh giữa có một CTA **300×300** và nút tay trước cửa khoang đệm mỗi tầng; trục từ hầm lên T12 ghi **900×700 mm**.
- Các nhánh hầm lấy gió qua louver **700×600** kèm lưới chắn côn trùng.
- Hình trái vẽ CTA 300×300, trong khi HK-01 có cửa gần nhánh 12.000 ghi **700×400 + OBD**. Cần đối chiếu số cửa/đoạn tương ứng, không xóa kích thước 700×400 vì sơ đồ dùng hình đại diện.
- Nguồn điện ưu tiên và máy phát qua ATS; cáp nguồn chịu lửa 30 phút; điều khiển tự động và bằng tay tại phòng trực/lối thoát theo tầng.

### 5.2 Chênh áp là dữ liệu có hai cách ghi

- HK-18 nêu duy trì chênh áp **25-50 Pa** cho thang bộ và buồng đệm khi có cháy, thông qua cửa xả áp.
- HK-20 lại nêu áp suất dư **không nhỏ hơn 20 Pa, không lớn hơn 50 Pa**.
- Hai phạm vi này có cùng giới hạn trên nhưng khác giới hạn dưới. Không chọn 20 hoặc 25 Pa làm setpoint điều khiển/BMS mặc định; cần điều kiện tính cho từng không gian, trạng thái cửa và revision thống nhất.
- Chưa có ngưỡng van xả áp, dải cảm biến, thuật toán biến tần, lực mở cửa hoặc kết quả tính rò lọt. Q/Pa của quạt không thay thế các dữ liệu đó.

## 6. HK-19, trang 119 - Cấp khí bù

- **Hành lang T1-T12**: quạt trên mái ghi **TM/CBK03**, Q **17.100 m³/h**, H **≥975 Pa**; mặt bằng HK-15 gọi **TM/CKB03**. Lưu CBK/CKB như hai cách ghi cần thống nhất cho cùng nhánh dự kiến, không sinh thêm một quạt mới.
- Trục hành lang **1000×700 - EI60**, mỗi tầng có **CKB 300×300** và MFD; khác mạng tạo áp thang, không nhập chung dù cùng lấy gió ngoài.
- **Hội trường T12**: sơ đồ ghi **TM/CBK02**, Q **30.750 m³/h**, H **≥460 Pa**; mặt bằng HK-14 ghi **TM/CKB02**. Cửa cấp bù trên sơ đồ **300×300**.
- **Hầm**: **TM/CKB01**, Q **64.400 m³/h**, H **≥980 Pa**, MFD-EI60; trên sơ đồ ghi cửa/louver **2000×550**, trong khi mặt bằng HK-01 có nhánh/miệng **600×700**. Vẫn cần phân phối Q, số nhánh và tiết diện thực; không tự resize theo một tờ.
- Chi tiết nhắc lại khoảng cách đứng giữa cửa thu khói và cấp bù **≥1500 mm**.
- Ghi chú: cấp bù kích hoạt tự động khi hệ hút khói hoạt động; nguồn ưu tiên và máy phát qua ATS; cáp nguồn chịu lửa 30 phút. Đây là quan hệ kích hoạt được mô tả, chưa phải chuỗi xác nhận chạy quạt/mở van hoặc thứ tự chi tiết.
- Tủ điều khiển có tín hiệu từ báo cháy, ON/OFF ở phòng trực, hai nguồn cấp. Chưa có mức ưu tiên điều khiển, phản hồi chạy/lỗi, trạng thái van và điều kiện theo từng tầng cháy.

## 7. HK-20, trang 120 - Cấu tạo và lắp đặt

### 7.1 Quạt hướng trục có bọc chống cháy

- Quạt nằm trong lớp **thạch cao chống cháy GHCL EI60**, treo từ kết cấu phía trên.
- Có thanh treo, phần tử chống rung và **nối mềm** ở đầu nối với ống/côn chuyển.
- Vỏ bọc EI60, khoảng thao tác/tháo động cơ và phần bao quạt cần giữ khi kiểm tra va chạm. Không lấy kích thước thân quạt trần làm toàn bộ vùng bao thiết bị đã bọc.

### 7.2 Quạt hướng trục không bọc trong hình chi tiết

- Có treo và chống rung, hai đầu nối mềm/côn chuyển như hình.
- Hình không bọc là một kiểu lắp trong tờ chi tiết, không phải căn cứ bỏ bọc cho tất cả quạt đang có nhãn EI60 ở tờ khác. Phải gắn kiểu lắp với tag cụ thể.

### 7.3 Quạt ly tâm

- Hình có động cơ, truyền đai/puli, khung bệ, bu lông neo và lò xo chống rung.
- Nối mềm ở đầu ống ghi chiều dài **200-300 mm**.
- Đây là chi tiết nguyên lý lắp, chưa đủ để gán truyền động đai hoặc kích thước bệ giống nhau cho mọi model quạt ly tâm.

### 7.4 Van, ống xuyên tường và giá treo

- MFD gắn trong tường có thân/cánh van, cơ cấu truyền động và vị trí bộ chấp hành; nhãn chi tiết “thanh chì” được giữ theo nguồn. Chưa có model, nhiệt độ tác động hoặc sơ đồ điện của bộ chấp hành.
- Ống gió xuyên tường có **hợp chất chống cháy**; hình khác ghi trát vữa kín quanh phần xuyên.
- Ghi chú yêu cầu xử lý đường ống/cáp xuyên tường, sàn, vách để không giảm các chỉ tiêu về cháy của cấu kiện. Không dùng một lớp trát tượng trưng để tự tuyên bố đạt giới hạn cấu kiện ở mọi trường hợp.
- Giá treo: kẹp xà gồ/điểm neo, ty treo, thanh đỡ, đai ốc-long đen và lớp thạch cao chống cháy EI60 quanh ống. Chưa có bước treo, tải trọng hoặc kích thước ty cho từng ống trong chi tiết HK này.

### 7.5 Cửa gió ngoài

- Louver lấy gió tươi/thải gió có chớp chống hắt, lưới chắn côn trùng, trám kín silicon và ống dốc ra ngoài.
- Hình có ghi **lọc G3 (nếu có)**. Không tự gán bộ lọc G3 bắt buộc cho mọi cửa xả khói hay mọi cửa lấy gió.
- Không nối cứng xuyên thân chớp; phải giữ cửa mở ngoài, ống, mặt bích và khoảng bọc/thấm theo cấu tạo tương ứng.

### 7.6 Nội dung điều khiển được bổ sung

- Khi báo cháy, đầu khói/nhiệt chuyển tín hiệu về trung tâm, trung tâm phát lệnh quạt tạo áp để tạo áp dương buồng thang thoát nạn.
- Có nguồn ưu tiên trước cầu dao tổng và máy phát qua ATS; có điều khiển tay bằng nút cơ tại tủ/phòng trực khi tự động trục trặc.
- Chênh áp ghi 20-50 Pa như mục 5.2; chưa quy định cụ thể trình tự kiểm tra cửa, feedback van/quạt hay ưu tiên reset.

## 8. SĐTN-01 đến SĐTN-13, trang 122-134 - Chỉ dẫn thoát nạn

### 8.1 Chức năng bản vẽ và cách dùng trong BIM

- Đây là **sơ đồ chỉ dẫn cho người sử dụng**, có vị trí **“Bạn đang ở đây”**, tuyến/mũi tên thoát và ký hiệu thiết bị an toàn. Khác bộ TN tính/kiểm tra thoát nạn và khác bộ EX thiết kế đèn.
- T1-T12 có khung sơ đồ ghi **rộng 400 mm, cao 600 mm**. Đây là kích thước bảng chỉ dẫn, không phải bề rộng lối đi, kích thước cửa hoặc nhịp công trình. Tờ hầm là bố cục ngang, không tự gán 400×600 khi không có cùng kích thước ghi rõ.
- Trên một tờ có thể có nhiều vị trí SĐTN và nhiều “Bạn đang ở đây”. Khi làm từng bảng tại hiện trường/3D cần gắn **đúng vị trí lắp, một điểm đứng tương ứng và hướng nhìn của bảng**; không sao toàn bộ các điểm đứng lên mọi bảng như một vị trí người xem duy nhất.
- Ký hiệu đèn, chuông, nút nhấn, loa, bình… trên SĐTN dùng để chỉ dẫn. Chúng tham chiếu các thiết bị đã có ở BC/EX/CC; không tạo thêm thiết bị vì xuất hiện lặp ở bộ này.
- Mũi tên to trên ram hầm mô tả chiều xe của nền kiến trúc; tuyến thoát người vẽ bằng đường/mũi tên theo sơ đồ. Không dùng mũi tên giao thông xe làm tuyến thoát người.

### 8.2 Chú giải và ghi chú chung

Các nhóm ký hiệu: Bạn đang ở đây; hướng thoát hiểm; cầu thang bộ; sơ đồ chỉ dẫn SĐTN; chuông/đèn báo cháy; nút nhấn khẩn địa chỉ; loa thông báo; đèn chiếu sáng sự cố; biển EXIT; đèn chỉ dẫn có hướng; biển an toàn tầm thấp; bình chữa cháy xách tay.

Ghi chú nổi bật: **“Không sử dụng thang máy khi có cháy”**. Đây là chỉ dẫn cho người thoát nạn; không dùng để xóa thang chữa cháy hoặc phủ nhận chế độ vận hành dành cho lực lượng chữa cháy đã ghi ở phần 05.

### 8.3 Đối chiếu từng tờ

| Tờ/trang | Nội dung quan sát | Điểm phải giữ |
|---|---|---|
| SĐTN-01 / 122, hầm | Ba vùng SĐTN/điểm đứng quan sát: bãi xe phía trái, lối phía phải và vùng kỹ thuật dưới lõi; các tuyến đưa về vùng cửa/thang/lối thoát | Hầm mở rộng trái, có đường dốc và vỉa hè/lối thoát; giữ sàn bãi xe -3,340 và lõi -3,300 |
| SĐTN-02 / 123, T1 | Điểm đứng SĐTN tại đại sảnh gần trục 1-2/B; nhánh về cửa lớn bên trái và cửa lõi phải | T1 thoát ra ngoài ở cao độ +1,500; không dùng nguyên tuyến tầng trên |
| SĐTN-03 / 124, T2 | Ba vị trí SĐTN/điểm đứng: hai trên hành lang ngang và một sảnh thang; tuyến tới thang 1 hoặc qua đệm N3 tới thang 2 | Nền truyền thống/đào tạo/y tế/Đảng đoàn/máy chủ; không hướng người vào thang máy |
| SĐTN-04 / 125, T3 | Ba vị trí tương tự; tuyến phục vụ thí nghiệm điện, dự phòng và thư viện | Giữ cửa thực và hướng đi trong hành lang |
| SĐTN-05 / 126, T4 | Ba vị trí; nền phòng nghỉ/sinh hoạt chung | Không đi xuyên phòng khác để rút ngắn tuyến |
| SĐTN-06 / 127, T5 | Ba vị trí, hai tuyến thang của tầng phòng nghỉ/sinh hoạt | Không lấy ảnh T4 dùng thay T5 dù bố trí gần giống |
| SĐTN-07 / 128, T6 | Ba vị trí, phục vụ cantin và thể thao | Phân biệt tuyến hành lang với khoảng giữa bàn/bếp và thiết bị thể thao |
| SĐTN-08 / 129, T7 | Ba vị trí; hành chính/lao động, kế hoạch vật tư, phòng họp | Hướng rẽ tới cửa thang và đệm phải phù hợp biển EX |
| SĐTN-09 / 130, T8 | Ba vị trí; phân xưởng, KTAT, máy chủ | Không dẫn tuyến qua phòng xả khí/máy chủ chỉ vì gần hơn trên mặt bằng |
| SĐTN-10 / 131, T9 | Ba vị trí; tài chính, QLDA, kiểm soát | Giữ vị trí bảng theo vách/cửa của tầng này |
| SĐTN-11 / 132, T10 | Ba vị trí; các phòng TGĐ/phó TGĐ, phòng họp | Giữ cửa phòng và hai lối tiếp cận thang |
| SĐTN-12 / 133, T11 | Ba vị trí; HĐQT, thư ký, họp | Không chuyển vị trí bảng theo mô hình nội thất khác revision |
| SĐTN-13 / 134, T12 | Hai vị trí quan sát: trong hội trường phía phải gần B và tại sảnh thang; tuyến hội trường qua các cửa trái ra sảnh/thang | Không sao ba điểm hành lang điển hình lên hội trường; giữ nhiều cửa thoát và các nhánh từ dãy ghế |

Số điểm trong bảng là **kiểm đếm ký hiệu/điểm đứng trên hình để đối chiếu**, chưa thay thế BOQ số bảng lắp. Chưa có tờ SĐTN tum/mái, vật liệu bảng, chiều cao lắp, kiểu treo, hướng mặt cho từng bản in hoặc danh mục mã bảng riêng.

## 9. KL-01, trang 135 - Cách đọc bảng thống kê

- Có năm nhóm: **2.8.1 nước; 2.8.2 khí; 2.8.3 báo cháy; 2.8.4 EXIT/sự cố; 2.8.5 tạo áp/hút khói**.
- Các bảng dưới chép thông số/số lượng theo KL-01, không phải khối lượng do mô hình tính lại. Giữ khác biệt với mặt bằng/chi tiết để đối chiếu; chưa coi KL-01 tự động thay thế tất cả tờ khác.
- Dấu phẩy là dấu thập phân của nguồn. **Đơn vị `100m`** phải giữ và quy đổi riêng; không đọc 14,350 đơn vị 100m thành 14,35 m hoặc 14.350 m.
- Đầu báo thường của hệ khí và đầu báo địa chỉ của báo cháy là các nhóm riêng. Bình CO₂ 45 kg/68 L khác bình xách tay ABC và quả cầu chữa cháy tự động 6 kg.

### 9.1 Phần 2.8.1 - Nước chữa cháy, bình và phụ kiện

| Thiết bị/vật tư theo KL-01 | Đơn vị nguồn | Khối lượng nguồn |
|---|---|---:|
| Bơm điện tuabin trục đứng Q=198 m³/h, H=75 m | Cái | 1 |
| Bơm diesel tuabin trục đứng Q=198 m³/h, H=75 m | Cái | 1 |
| Bơm bù áp Q=5 m³/h, **H=85 m** | Cái | 1 |
| Bình tích áp 500 L | Cái | 1 |
| Quạt thông gió phòng bơm | Cái | 1 |
| Tủ vách tường **600×1200×200**; hai vòi d50 dài 20 m, 16 bar; hai van góc DN50; hai lăng D50×13 | Tủ | 14 |
| Sprinkler hướng lên, 68°C | Cái | 346 |
| Sprinkler hướng lên, 68°C, **dưới ống gió** | Cái | 24 |
| Sprinkler hướng xuống, 68°C | Cái | 854 |
| Bình chữa cháy xách tay **ABC 6 kg** | Bình | 71 |
| Van bi DN25 | Cái | 14 |
| Van bướm kèm công tắc giám sát DN100 | Cái | 33 |
| Công tắc dòng chảy DN100 | Cái | 28 |
| Van cổng DN100 | Cái | 4 |
| Van giảm áp DN100 | Cái | 4 |
| Van một chiều DN100 | Cái | 3 |
| Tủ phương tiện chữa cháy ngoài nhà **800×1000×400** | Tủ | 2 |
| Trụ chữa cháy ngoài nhà ba cửa DN100 | Trụ | 2 |
| Họng tiếp nước hai cửa DN65 | Trụ | 3 |
| Quả cầu chữa cháy tự động 6 kg | Quả | 32 |
| Họng khô DN65 | Cái | 13 |
| Trục đứng họng khô DN100 | 100m | 0,450 |
| Ống thép tráng kẽm DN100, dày 4,0 mm | 100m | 14,350 |
| Ống thép tráng kẽm DN50, dày 3,6 mm | 100m | 3,0 |
| Ống thép tráng kẽm DN40, dày 3,6 mm | 100m | 4,15 |
| Ống thép tráng kẽm DN32, dày 3,2 mm | 100m | 3,795 |
| Ống thép tráng kẽm DN25, dày 3,2 mm | 100m | 12,12 |
| Đồng hồ áp | Cái | 7 |
| Van xả khí | Cái | 3 |
| Van báo động | Cái | 4 |
| Rọ hút DN150 | Cái | 2 |
| Rọ hút DN50 | Cái | 1 |
| Khớp nối mềm DN50 bơm bù áp | Cái | 2 |
| Khớp nối mềm DN150 bơm tuabin | Cái | 2 |
| Van một chiều DN50 bơm bù áp | Cái | 1 |
| Van một chiều DN150 bơm tuabin | Cái | 2 |
| Van cổng DN150 bơm tuabin | Cái | 2 |
| Van cổng DN50 bơm bù áp | Cái | 2 |
| Y lọc D50 bơm bù áp | Cái | 1 |
| Tủ điều khiển bơm chữa cháy 500×700×200 | Tủ | 2 |
| Tủ điều khiển bơm bù 500×700×200 | Tủ | 1 |
| Van góc D65 Tomoken hoặc tương đương, theo cách ghi nguồn | Cái | 8 |
| Nội quy + tiêu lệnh PCCC | Bộ | 29 |
| Bích thép JIS 10K 100-100 | Cái | 96 |
| Côn thu nối ren 25-15 | Cái | 386 |
| Côn thu nối ren 32-25 | Cái | 185 |
| Côn thu nối ren 40-25 | Cái | 12 |
| Côn thu nối ren 40-32 | Cái | 110 |
| Cút thép nối hàn 100-100 | Cái | 311 |
| Cút thép nối ren 25-25 | Cái | 605 |
| Cút thép nối ren 32-32 | Cái | 128 |
| Cút thép nối ren **42-42**, giữ nguyên nguồn | Cái | 12 |
| Tê nối ren/tê thu 25-25-25 | Cái | 383 |
| Tê nối ren/tê thu 32-32-25 | Cái | 125 |
| Tê nối ren/tê thu 32-32-32 | Cái | 12 |
| Tê nối ren/tê thu 40-40-25 | Cái | 11 |
| Tê nối ren/tê thu 40-40-32 | Cái | 22 |
| Tê nối ren/tê thu 40-40-40 | Cái | 5 |
| Tê nối hàn/tê thu 100-100-25 | Cái | 238 |
| Tê nối hàn/tê thu 100-100-32 | Cái | 107 |
| Tê nối hàn/tê thu 100-100-40 | Cái | 86 |
| Tê nối hàn/tê thu 100-100-100 | Cái | 64 |
| Cùm ống ngang DN25 | Cái | 455 |
| Cùm ống ngang DN32 | Cái | 325 |
| Cùm đỡ ống ngang DN40 | Cái | 100 |
| Cùm đỡ ống ngang DN100 | Cái | 388 |
| Cùm đỡ ống đứng DN100 | Cái | 125 |
| Cùm đỡ ống đứng DN32 | Cái | 32 |
| Thép U100×100×5, giữ nguyên cách ghi tiết diện nguồn | m | 74 |
| Ty treo M10 | m | 916 |
| Ty treo M12 | m | 20 |
| Ty treo M16 | m | 535 |
| Ty treo M22 | m | 3 |

Quy đổi các dòng đơn vị 100m: trục họng khô **45 m**; ống DN100 **1435 m**, DN50 **300 m**, DN40 **415 m**, DN32 **379,5 m**, DN25 **1212 m**. Đây là phép đổi đơn vị bảng, không phải chiều dài đã đo trong BIM.

Các điểm chưa thống nhất với phần trước: bơm bù H=85 m so với H=80 m; sâu tủ họng 200 so với chi tiết 180 mm; bình ABC 6 kg/71 bình so với danh mục trước có ABC 8 kg/CO₂ 5 kg và tổng 69 theo bảng phạm vi khác; tủ ngoài nhà 400 mm sâu khác cấu tạo tủ CNCH 200 mm sâu đã gặp. Cần xác định có cùng loại/phạm vi hay không trước khi thay thông số. “42-42”, hình thức JIS/ren/hàn và U100×100×5 được lưu nguyên nhãn, chưa chuẩn hóa thành kích thước khác.

Tổng ba dòng sprinkler là **1224 đầu** theo phép cộng 346+24+854; trong đó 24 đầu dưới ống gió vẫn được nguồn gọi **hướng lên**. Không tự đổi thành hướng xuống. Tổng không phân bổ được từng tầng chỉ bằng bảng này.

### 9.2 Phần 2.8.2 - Chữa cháy khí

| Thiết bị/vật tư | Đơn vị | Khối lượng |
|---|---|---:|
| Tủ điều khiển xả khí | Tủ | 19 |
| Ắc quy dự phòng 12 VDC, 2,2 Ah | Cái | 38 |
| Đầu báo khói thường kèm đế | Cái | 19 |
| Đầu báo nhiệt thường kèm đế | Cái | 25 |
| Chuông báo cháy thường 6 inch | Cái | 19 |
| Còi kết hợp đèn báo cháy thường | Cái | 19 |
| Nút ấn xả khí | Cái | 19 |
| Nút ấn **hủy xả khí**, theo tên dòng nguồn | Cái | 19 |
| Module giám sát áp lực bình khí | Cái | 19 |
| Đèn cảnh báo xả khí, CẤM VÀO | Cái | 19 |
| Đèn cảnh báo xả khí, DI TẢN KHẨN CẤP | Cái | 19 |
| Bình CO₂ 68 L - 45 kg kèm van đầu bình | Bình | 58 |
| Van kích hoạt bằng khí/bằng tay | Cái | 58 |
| Ống mềm xả khí DN40 kèm van một chiều | Cái | 58 |
| “Tủ kích hoạt 1L”, gồm bình kích hoạt, van điện từ, công tắc áp lực khí xả, theo tên nguồn | Bộ | 19 |
| Công tắc chuyển chính/dự phòng và bảo trì | Cái | 19 |
| Van xả khí an toàn | Cái | 38 |
| Đồng hồ áp lực 42 bar/50 bar, kèm tiếp điểm giám sát | Cái | 58 |
| Ống đồng nối công tắc áp lực/van chọn vùng/bình khí, dài 3000 mm | Cái | 38 |
| Ống đồng nối giữa các bình 68 L | Cái | 19 |
| Tê kết nối ống đồng | Cái | 76 |
| Đai giữ bình 68 L, hai bộ cho mỗi bình | Bộ | 116 |
| Đầu phun 360°, kèm miệng khoan giảm áp, DN15 | Cái | 14 |
| Đầu phun 360°, kèm miệng khoan giảm áp, DN20 | Cái | 5 |
| Đầu phun 360°, kèm miệng khoan giảm áp, DN25 | Cái | 1 |

- **19 tủ và 58 bình** khớp tổng 19 vùng, 29 bình chính + 29 dự phòng đã tổng hợp phần 06. Đây là kiểm tra tổng; chưa chứng minh mọi phân bổ bình/đầu phun theo phòng đã khớp.
- 116 bộ đai = 2×58 phù hợp mô tả; 38 ắc quy tương ứng số học hai chiếc/tủ nhưng chưa đủ sơ đồ để kết luận cách mắc, nguồn cấp hoặc thời gian dự phòng thực tế.
- Ba dòng đầu phun cộng **20 cái**; cần đối chiếu các phòng có nhiều đầu và phân loại DN. Không chia đều thành một đầu/vùng hoặc dùng tổng này để tự sửa các khác biệt DN của CCK.
- “Hủy xả” là **tên BOQ**, không giải quyết việc tạm dừng/abort, trễ sau nhả hoặc ưu tiên xả tay đã nêu F-RFI-056. Không biến tên dòng thành nút hủy tuyệt đối ở mọi trạng thái.
- DN40 của ống mềm bình là bộ phận khác ống phân phối/đầu phun. Không đổi toàn mạng CO₂ thành DN40 từ dòng này.
- Đồng hồ 42/50 bar là thông số được ghi, chưa phải setpoint xả hoặc điều kiện cho người tái nhập phòng.

### 9.3 Phần 2.8.3 - Báo cháy

| Thiết bị/vật tư | Đơn vị | Khối lượng |
|---|---|---:|
| Đầu báo cháy khói địa chỉ | Cái | 220 |
| Đầu báo khói địa chỉ **trên trần**, giữ cách gọi nguồn | Cái | 70 |
| Đầu báo nhiệt địa chỉ | Cái | 62 |
| Đầu báo nhiệt thường | Cái | 71 |
| Thiết bị kiểm tra cuối nguồn | Cái | 3 |
| Nút nhấn địa chỉ | Cái | 26 |
| Module giám sát van hút khói tầng | Cái | 13 |
| Còi đèn báo cháy **địa chỉ** | Cái | 26 |
| Loa thông báo | Cái | 26 |
| Module giám sát đầu báo thường | Cái | 3 |
| Module điều khiển quạt hút khói | Cái | 2 |
| Module điều khiển quạt tạo áp | Cái | 5 |
| Module điều khiển quạt cấp khí bù | Cái | 2 |
| Module giám sát bơm | Cái | 1 |
| Module giám sát mực nước bể | Cái | 1 |
| Module giám sát “van báo cháy”, theo tên nguồn | Cái | 14 |
| Module giám sát công tắc dòng chảy | Cái | 14 |
| Module điều khiển tủ điện | Cái | 1 |
| Tủ trung tâm báo cháy | Cái | 1 |
| Dây tín hiệu chống cháy 30 phút, 2×1,0 mm² | m | 2655 |
| Ống luồn dây D20 | m | 2389,50 |
| Ống luồn dây mềm D20 | m | 394 |
| Hộp chia ngã các loại + nắp | Cái | 394 |
| Hộp nối dây các loại | Cái | 14 |
| Kẹp đỡ ống D20 | Cái | 1450 |

- Không tự gộp dòng 70 đầu “trên trần” vào 220 đầu còn lại hoặc tự suy “trên trần” là gắn dưới mặt trần. Ghép ký hiệu S/S-TR và cao độ theo BC.
- Dòng nhiệt thường 71 của nhóm báo cháy phải phân loại cùng bản vẽ báo cháy; không xóa vì nhóm CO₂ đã có 25 nhiệt thường, cũng không mặc định cộng hai dòng vào cùng loop.
- BOQ gọi còi đèn **địa chỉ**, trong khi bộ ký hiệu/model ở BC có căn cứ loại thường của SENSOMAG F10/SF100RSST. Tiếp tục F-RFI-031; chưa tự thay model hay kiểu đấu.
- **2/5/2 module quạt** khác số **3 hút khói/6 tạo áp/3 cấp bù** đọc từ các mạng HK. Không suy có thể ghép tùy ý nhiều quạt vào một module; cần số ngõ vào/ra, cách nhóm tải và phản hồi để giải quyết.
- 28 công tắc dòng chảy và 33 van bướm ở nhóm nước không thể tự ghép một-một vào 14 module cho từng nhóm. Cần xem một module có mấy đầu vào và sơ đồ phạm vi thực.
- Tiết diện báo cháy **2×1,0 mm²** trong KL tiếp tục cần đối chiếu các nhãn **2×1,5 mm²** ở tờ khác, không áp tiết diện EXIT hoặc nguồn quạt cho dây loop.

### 9.4 Phần 2.8.4 - EXIT và chiếu sáng sự cố

| Thiết bị/vật tư | Đơn vị | Khối lượng |
|---|---|---:|
| EXIT một mặt, lưu điện 2 h | Cái | 55 |
| EXIT chỉ hướng, lưu điện 2 h | Cái | 29 |
| SC 2×5 W, lưu điện 2 h | Cái | 113 |
| Biển an toàn tầm thấp lối ra | Cái | 52 |
| Biển an toàn tầm thấp - phải | Cái | 2 |
| Bảng đèn phòng bơm PCCC | Cái | 1 |
| Biển an toàn tầm thấp chỉ hai hướng | Cái | 10 |
| Biển an toàn tầm thấp - trái | Cái | 11 |
| Dây cấp nguồn EXIT/sự cố chống cháy 30 phút, 2×1,5 mm² | m | 1452 |
| Ổ cắm đơn ba chấu, 16 A/250 V, âm tường | Cái | 273 |
| Hộp đế ổ cắm | Hộp | 273 |

- Ba dòng đèn đầu cộng **197 bộ**. Bốn dòng biển thấp cộng **75 cái**; thêm bảng đèn phòng bơm thành tổng số học **273**, trùng số ổ cắm/hộp đế. Trùng tổng không chứng minh mọi biển thấp đều có điện hoặc pin 2 h; cần model và sơ đồ cấp cụ thể.
- Không có dòng riêng cho EXIT cao **chỉ hai hướng** như chú giải EX. Có thể nằm trong 29 chỉ hướng nhưng chưa được bảng phân loại xác nhận; giữ mục chờ đối chiếu, không cộng thêm một số lượng tự suy.
- KL-01 ghi chung dây EXIT/SC chống cháy 30 phút; EX-15 nhánh EXIT chỉ ghi PVC/2×1,5 còn nhánh SC ghi chống cháy 30 phút. KL bổ sung căn cứ chỉ định, nhưng vẫn cần bảng circuit/vật liệu thống nhất thay vì tự áp một nhãn từ tờ này lên tất cả nguồn khác.
- Chưa có dòng bảng SĐTN riêng trong nhóm này; 75 biển tầm thấp không phải 75 bảng sơ đồ chỉ dẫn 400×600.

### 9.5 Phần 2.8.5 - Tạo áp, hút khói

| Miệng/van theo KL-01 | Đơn vị | Khối lượng |
|---|---|---:|
| SEL 800×300 | Cái | 12 |
| SEL 300×300 | Cái | 50 |
| SEL 2000×550, kèm lưới chắn côn trùng | Cái | 1 |
| SPAL 300×300 | Cái | 56 |
| SPAL 700×400 | Cái | 1 |
| SPAL 700×600, kèm lưới chắn côn trùng | Cái | 6 |
| OBD 300×300-300×300 | Cái | 56 |
| OBD 700×400-700×400 | Cái | 1 |
| OBD 800×300-800×300 | Cái | 12 |
| Van xả áp 300×300-300×300 | Cái | 16 |
| MFD 1000×280-1000×280 | Cái | 12 |
| MFD 300×300-300×300 | Cái | 27 |
| MFD 600×700-600×700 | Cái | 1 |

Không ghép các dòng SPAL/SEL/OBD/MFD cùng kích thước thành cùng một thiết bị. SEL 800×300 số 12 phù hợp kiểm đếm miệng hút hầm HK-01; còn các dòng khác phải phân bổ lại theo từng mạng/vùng.

| Ống gió theo nhãn KL-01 | Đơn vị | Khối lượng |
|---|---|---:|
| SED/2000×550 - EI60 | m | 28 |
| SED/1500×500 - EI60 | m | 21 |
| SED/1000×500 - EI60 | m | 15 |
| SPAD/700×400 | m | 12,60 |
| SPAD/600×700 | m | 25 |
| SED/1000×280 - EI60 | m | 265 |
| SED/500×200 - EI60 | m | 7,50 |

Bảng chưa có dòng trục 1000×700 của hút khói/cấp bù, 900×600 của thang 1, 700×700 thang 2, 900×700 buồng đệm như các nguyên lý vừa đọc. Cần xác định đó là hộp xây gạch thuộc phần xây dựng hay một phần ống chưa thống kê; không xóa các trục khỏi mô hình để khớp bảy dòng ống KL.

| Quạt theo mô tả KL-01, chưa có tag | Q (m³/h) | Pa | Số cái |
|---|---:|---:|---:|
| Hút khói hướng trục | 75.800 | 980 | 1 |
| Hút khói ly tâm | 20.100 | 975 | 1 |
| Hút khói ly tâm | 36.200 | 460 | 1 |
| Cấp khí bù hướng trục | 64.400 | 980 | 1 |
| Cấp khí bù ly tâm | 17.100 | 975 | 1 |
| Cấp khí bù ly tâm | 30.750 | 460 | 1 |
| **Tạo áp ly tâm** | **17.100** | **975** | **1** |
| Tạo áp ly tâm | 21.000 | 600 | 1 |
| Tạo áp hướng trục | 21.000 | 600 | 2 |
| Tạo áp hướng trục | 12.000 | 600 | 1 |
| Tạo áp hướng trục | 16.500 | 600 | 1 |

Tổng số học **12 quạt** bằng tổng 12 tag mặt bằng. Tuy nhiên, dòng **tạo áp ly tâm 17.100/975** không khớp thông số tạo áp giếng thang **PAF06 =19.000/650** trên HK-14/17; cặp 17.100/975 lại giống quạt **cấp bù** CKB03. Chưa đủ căn cứ kết luận dòng nào bị chép nhầm; giữ một dòng KL chưa ánh xạ tag thay vì gán cứng cho PAF06 hoặc tạo quạt thứ 13.

## 10. Những đối chiếu quan trọng trước khi dùng cho code

| Hạng mục | Nguồn A | Nguồn B mới | Cách giữ dữ liệu |
|---|---|---|---|
| PAF03 tạo áp thang 1 | HK-15: 20.100 m³/h, 600 Pa | HK-17: 21.000/600; KL có quạt ly tâm 21.000/600 không tag | Hai giá trị Q theo nguồn; chưa chốt ghi đè |
| PAF06 giếng thang | HK-14/17: 19.000/650 | KL có một dòng tạo áp ly tâm 17.100/975 chưa khớp tag | Giữ dòng chưa ánh xạ, không sinh thêm thiết bị |
| Tạo áp khoang đệm thang 1 hầm | HK-01: PAF05, 12.000/600 | Hình trái HK-18: PAF04, 12.000/600, trong hình ghi khoang đệm thang 1 | Giữ lỗi mã/nhãn để xác nhận; khả năng tương ứng theo Q/vị trí là suy luận |
| Tạo áp buồng đệm thang máy hầm | HK-01: PAF04, 16.500/600 | Hình phải HK-18: PAF04, 16.500/600 | Quan hệ này có hai nguồn phù hợp |
| Cấp bù hành lang/hội trường | HK-14/15: CKB02/03 | HK-19: CBK02/03 | Lưu alias theo nguồn; không tính thành bốn quạt |
| Áp suất dư | HK-18: 25-50 Pa | HK-20: 20-50 Pa | Cần điều kiện tính và revision; chưa sinh setpoint |
| Cửa cấp bù/tiết diện hầm | HK-01: 600×700 tại nhánh/miệng | HK-19: louver 2000×550; Q 64.400 | Chưa đủ số nhánh và tiết diện để đóng F-RFI-067 |
| MHK tầng điển hình | HK-03-12: quan sát bốn/tầng | HK-16: ba/tầng đại diện; KL tổng SEL 300×300=50 | Kiểm đếm/đối chiếu ba nguồn, không dùng sơ đồ làm BOQ |
| Bơm bù | CC-15 phần 05: Q5/H80 | KL-01: Q5/H85 | Giữ thông số theo nguồn; không đổi thành ngưỡng khởi động |
| Tủ họng | Chi tiết CC-16: 600×1200×180 | KL: 600×1200×200, 14 tủ | Cần xác nhận kích thước và cấu hình được chọn |
| Bình xách tay | Danh mục trước có ABC 8 kg/CO₂ 5 kg, tổng 69 theo bảng phạm vi trước | KL: ABC 6 kg, 71 bình; quả cầu 6 kg=32 riêng | Kiểm tra phạm vi, chủng loại và revision; không gộp ba loại |
| Khí CO₂ | Tổng hợp mặt bằng/tính khí: 19 vùng, 29+29 bình | KL: 19 tủ, 58 bình | Tổng phù hợp, nhưng DN/đầu phun/phân bổ vẫn phải đối chiếu |
| Module quạt | HK: 3 SEF, 6 PAF, 3 CKB | KL: 2, 5, 2 module tương ứng | Cần sơ đồ nhóm I/O; không suy một module/một quạt hoặc nhóm tùy ý |
| Còi đèn báo cháy | Ký hiệu/model BC có loại thường | KL gọi địa chỉ, 26 cái | Tiếp tục xác nhận loại/đấu nối, không tự thay family |
| Dây EXIT/SC | EX-15 chỉ nhánh SC ghi chống cháy 30 phút rõ | KL ghi chung EXIT/SC chống cháy 30 phút | Bổ sung căn cứ; circuit và quy cách vật tư vẫn cần thống nhất |
| Bảng sơ đồ và biển thấp | SĐTN có sơ đồ 400×600 và điểm đứng | KL có 75 biển thấp, không dòng SĐTN rõ | Không dùng số biển thấp để tạo số bảng sơ đồ |

## 11. Cập nhật các điểm mở phần trước

| Mã theo dõi | Dữ liệu mới của phần 08 | Trạng thái |
|---|---|---|
| F-RFI-026/063 | Có HK-17/18, rõ hơn giếng thang, hai buồng thang, buồng đệm | Phân vùng đã rõ hơn; còn lỗi PAF04/05, Q PAF03, phân bổ giếng và trục thực |
| F-RFI-030/031 | KL có số lượng báo cháy và gọi còi đèn địa chỉ | Có thêm căn cứ so sánh; chưa giải quyết khác model/ký hiệu và số lượng trên BC |
| F-RFI-032/033 | KL báo cháy có ống D20, dây 2×1,0; HK có cáp chịu lửa 30 phút | Còn vật liệu SP/PVC và các loại tiết diện theo mạch, không gộp mọi dây cùng chuẩn |
| F-RFI-038/042 | KL có 24 sprinkler dưới ống gió và tổng 1224 đầu | Có tổng tham chiếu; vẫn cần vị trí, hướng và kiểm đếm từng tầng, không kết luận <100 đầu/tầng từ tổng |
| F-RFI-039 | KL xác nhận cặp bơm chính Q198/H75, bơm bù lại ghi H85 | Chưa chốt bơm bù/thủy lực, nguồn nước và setpoint |
| F-RFI-040/046 | KL có ABC6/71, tủ họng DN50/sâu200; bảng trước có phạm vi/loại khác | Tiếp tục xác nhận vật tư và số lượng; không đổi toàn bộ theo một bảng |
| F-RFI-043/045 | KL tách trục họng khô DN100/100m, có phụ kiện DN150 và đường ống nhóm DN100 trở xuống | Giữ phân biệt họng khô với HR xả; đối chiếu các tuyến chính DN150/200 chưa có dòng chiều dài rõ trong bảng này |
| F-RFI-048 | SĐTN nhắc không dùng thang máy khi cháy | Chỉ dẫn người sử dụng, không thay thế chế độ thang chữa cháy/recall/điều khiển lực lượng chữa cháy |
| F-RFI-050/054/060 | KL khớp tổng 19 tủ/58 bình | Chưa giải quyết diễn giải nhóm 2+2, thể tích/diện tích phòng, thủy lực và đầu phun theo vùng |
| F-RFI-053/056 | KL có đầu phun DN15/20/25, ống mềm DN40 và tên “hủy xả” | Không giải quyết khác DN mặt bằng/bảng tính hoặc ưu tiên abort/xả tay; cần tờ điều khiển/hãng |
| F-RFI-057/065 | HK-16/19 mô tả tắt HVAC chung, van thường mở đóng, cấp bù chạy theo hút khói | Rõ nguyên tắc hơn; còn danh sách tải/van, nhóm tầng, feedback, ưu tiên và liên động giữ khí CO₂ |
| F-RFI-058/059/069 | KL có số đèn/biển, dây và ổ cắm; SĐTN thêm điểm chỉ dẫn | Có số tham chiếu; chưa đủ circuit, model biển thấp, phân loại đèn hai hướng và hướng từng bảng |
| F-RFI-062/064 | Có 1,5 m theo phương đứng và chi tiết đầu xả | Bổ sung ràng buộc; còn BOD, cao độ 2 m theo mái/đất, lớp bọc và phối hợp bồn/dàn nóng trên hai mức mái |
| F-RFI-066 | Có 300°C/1 giờ cho hút khói, EI60, chi tiết bọc/treo/xuyên và nối mềm | Bổ sung nhiều thông số; còn model, chiều dày, cấu tạo được chỉ định và bảng vật tư/giá đỡ |
| F-RFI-067/068 | Có louver xả hầm và nguyên lý cấp bù | Đầu xả rõ chức năng hơn; chưa chốt Q từng nhánh, tiết diện cấp bù và vị trí xả ngoài nhà |

Các vấn đề khác không có dữ liệu mới vẫn giữ trạng thái phần 01-07, gồm mốc cao độ mái khác nhau, chiều cao nút báo cháy 1250/1500 mm, cửa/chiều dài hành trình thang, bể theo giai đoạn và chi tiết vùng xả khí. Không coi các RFI đã đóng chỉ vì có bảng tổng khối lượng.

## 12. Điểm đối chiếu mới, nối tiếp F-RFI-069

Mã F-RFI là mã theo dõi bản ghi, không phải mã của đơn vị thiết kế hoặc kết luận tự động rằng hồ sơ sai.

| Mã | Nội dung cần đối chiếu | Nguồn | Căn cứ cần bổ sung |
|---|---|---|---|
| F-RFI-070 | Q PAF03 20.100/21.000; dòng tạo áp 17.100/975 chưa khớp PAF06 19.000/650; hai PAF04 trong HK-18; alias CBK/CKB | HK-01/14-19, KL-01 | Bảng tag quạt thống nhất, Q/Pa/model, phạm vi phục vụ và revision |
| F-RFI-071 | Trục 1000×700/900×600/700×700/900×700, nhánh mặt bằng, đoạn hầm 1000×500 và số miệng đại diện khác thực | HK-01-19, KL-01 | Sơ đồ trục/chi tiết chuyển, kích thước thông thủy/ngoài bọc, kiểm đếm từng tầng |
| F-RFI-072 | Chênh áp 25-50 so với 20-50 Pa; mốc đầu xả 2 m theo mái/mặt đất, >5 m hoặc tối thiểu 5 m và cửa thu/cấp bù đứng ≥1,5 m | HK-16/18/19/20 | Điều kiện tính, datum đầu miệng, cấu tạo và yêu cầu thống nhất theo vùng |
| F-RFI-073 | BOQ nước khác H bơm bù, sâu tủ, bình xách tay và các dòng vật tư/phạm vi chưa khớp | CC, danh mục phần trước, KL-01 | Bảng thiết bị được chọn, phạm vi từng loại và bảng khối lượng/revision xác nhận |
| F-RFI-074 | 2/5/2 module quạt, 13 module van hút khói, 14 module dòng chảy/van, loại còi đèn và phân nhóm đầu báo thường | BC, HK, KL-01 | Bảng I/O/địa chỉ, số kênh module, sơ đồ nhóm tải và BOQ theo tầng |
| F-RFI-075 | 29 EXIT chỉ hướng có gồm loại cao hai hướng không; 273 ổ cắm bằng tổng cả biển thấp nhưng chưa rõ cấp điện | EX, KL-01 | BOQ phân loại, model nguồn/pin/biển, circuit và sơ đồ lắp điện |
| F-RFI-076 | Kích thước/vật liệu/hướng lắp SĐTN; nhiều điểm “Bạn đang ở đây”; bảng hầm ngang và thiếu SĐTN tum/mái trong tệp | SĐTN-01-13, TN, EX | Danh sách vị trí/mã bảng, artwork theo hướng nhìn, kích thước bảng hầm, Z và phạm vi bảng tum/mái nếu có |
| F-RFI-077 | Phạm vi khối lượng KL: đơn vị 100m, trục hộp xây gạch/ống tôn, tuyến nước DN150/200 và ống phân phối CO₂ chưa có dòng chiều dài rõ | KL-01, CC/CCK/HK, kiến trúc | Quy tắc đo bóc, bảng phạm vi các bộ môn và BOQ có đơn vị/nhóm đối tượng đầy đủ |

## 13. Dữ liệu triển khai BIM sau khi chốt hồ sơ

- Mỗi thiết bị có định danh nội bộ và `tag nguồn`, nguồn tờ/trang, tầng, vùng phục vụ, Q/Pa/DN/kích thước và trạng thái xác nhận. Alias CBK/CKB không tạo thiết bị mới. Dòng KL chưa khớp tag giữ ở danh sách chờ ghép.
- Tách ba loại dữ liệu: **thông số thiết kế theo nguồn**, **khối lượng bảng KL** và **khối lượng đo từ mô hình**. Có chênh lệch phải chỉ ra, không sửa mô hình hoặc sửa số bảng âm thầm để bằng nhau.
- Dùng sơ đồ HK để xác định topology trục và mặt bằng để định vị/đi tuyến chi tiết. Một nhánh có thể đổi tiết diện/BOD; không nối sai vào mạng khác chỉ để các mesh chạm nhau.
- Khối hộp xây gạch, ống tôn, lớp bọc EI60, thân quạt và bệ/chống rung là những vùng bao khác nhau. Kiểm tra cả vùng ngoài bọc, cửa thăm, đường tháo và tiếp cận van/quạt.
- Phân loại van theo **hệ, chức năng và trạng thái thường**: van hút khói thường đóng, van ngăn cháy hệ tiện nghi thường mở, OBD, van xả áp. Không đặt chung logic đóng tất cả MFD khi báo cháy.
- Giữ yêu cầu quạt hút khói 300°C/1 giờ, ống/vỏ bọc EI60 và cáp 30 phút thành các thuộc tính riêng. Không thay một cấp bằng cấp còn lại.
- Lớp điều khiển giữ mạng hành lang/hội trường/hầm riêng, quạt tạo áp theo vùng, cấp bù gắn với hút khói tương ứng. Chỉ mô phỏng quan hệ có nguồn; chưa sinh thứ tự tác động/feedback/setpoint còn chờ xác nhận.
- Cáp nguồn ưu tiên và máy phát qua ATS cần ghép hồ sơ điện; không tự tạo một ATS cho từng biểu tượng trên sơ đồ nếu thiết kế dùng một ATS chung. Tủ vẽ ở sơ đồ chưa đủ kích thước/số lượng tủ vật lý để dựng theo số biểu tượng.
- Bình xách tay, quả cầu 6 kg, CO₂ 68 L/45 kg và bình kích 1 L là các loại riêng. Giữ chính/dự phòng theo vùng và hệ khí khác báo cháy chung.
- Bảng SĐTN là đối tượng riêng, có mã vị trí, mặt nhìn, một điểm đứng tương ứng, hướng bản đồ và tuyến ra thang. Đèn/loa/bình minh họa trên bảng phải tham chiếu thiết bị hiện có.
- Khi tính khối lượng, ống đơn vị 100m phải đổi đúng về mét trước khi so. Giá treo có dòng đơn vị mét và dòng cái; không cộng chiều dài ty với số cùm thành một tổng vật tư.
- Kiểm tra lại sân thượng/mái tum với bồn inox và dàn nóng: vị trí quạt/mở lấy gió, đầu xả 2 m, khoảng cách cửa/miệng, kích thước bọc và đường bảo trì. Chưa có mô hình phối hợp mới trong lần đọc tài liệu này.

## 14. Trạng thái hồ sơ tích lũy sau phần 08

| Phần | Trang tổng | Nội dung đã đọc | Bản ghi |
|---|---|---|---|
| 01 | 001-012 | Chung, tiếp cận, ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md` |
| 02 | 013-025 | Thoát nạn T1-T12, phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md` |
| 03 | 026-039 | BC-01-14 báo cháy hầm-tum | `AVuong_PCCC_Ghi_nhan_phan03_trang026-039.md` |
| 04 | 040-052 | BC-15-18; nước CC-01-08 hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan04_trang040-052.md` |
| 05 | 053-068 | CC-09-20 nước/nguyên lý/chi tiết/thang chữa cháy; CCK-01-03 | `AVuong_PCCC_Ghi_nhan_phan05_trang053-068.md` |
| 06 | 069-091 | CCK-04-17 khí/nguyên lý/tính; EX-01-08 hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan06_trang069-091.md` |
| 07 | 092-115 | EX-09-16; HK-01-15 tạo áp/hút khói hầm-mái | `AVuong_PCCC_Ghi_nhan_phan07_trang092-115.md` |
| 08 | 116-135 | HK-16-20; SĐTN-01-13 hầm-T12; KL-01 năm nhóm thiết bị | Tệp hiện tại |

Đã đọc liên tục **trang tổng 001-135** của tám tệp được cung cấp. Chuỗi HK đã có **HK-01-20**; SĐTN hiện có **SĐTN-01-13**; bảng khối lượng **KL-01** đã ghi nhận. Việc đã đọc đến bảng tổng không tự chứng minh toàn bộ bộ hồ sơ đã đủ hoặc các thông số đã thống nhất. Giữ các điểm mở để đối chiếu khi triển khai; mã nguồn/mô hình V16 chưa thay đổi trong lần ghi nhận phần 08.


