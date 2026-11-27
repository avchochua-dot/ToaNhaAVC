# A VƯƠNG - Ghi nhận hồ sơ PCCC, phần 07: trang 092-115

Ngày ghi nhận: 26/11/2026. Mục đích: tiếp tục tích lũy dữ liệu thiết kế để dựng BIM và phối hợp các hệ trụ sở A Vương. Nối tiếp sáu phần trước; chưa chỉnh sửa mã nguồn V16 trong lần đọc này.

## 1. Nguồn và phạm vi đọc

- Tệp: `8. QUYỂN 2.8 - PCCC_phan07_trang092-115.pdf`.
- Mã nguồn: `libfile_df9761bccd3c8191befffc94222d5889`.
- Đủ **24 trang scan**, không có lớp văn bản trích xuất. Đã xem toàn bộ trang, phóng to mặt bằng, ký hiệu, sơ đồ nguyên lý, chi tiết lắp, thông số quạt và khung tên.
- Kích thước: **86.329.792 byte**. SHA-256: `cb85c640037ba54787c43c7791393b85201bebab95a1d5d7154a4c66ee1c6b1b`.
- Khung tên các tờ kỹ thuật ghi phát hành **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**.
- Công trình: Trụ sở điều hành sản xuất kinh doanh Công ty Cổ phần Thủy điện A Vương. Địa danh giữ theo hồ sơ gốc, không tự sửa khung tên.

Phần này hoàn thành chuỗi EXIT - sự cố EX-01 đến EX-16 khi ghép với phần 06; đồng thời bổ sung mặt bằng tạo áp, hút khói HK-01 đến HK-15 từ hầm đến mái. Đây là bản ghi dữ liệu thiết kế và các điểm cần đối chiếu, chưa phải kết quả đo hiện trạng, tính toán lại thông gió, kiểm định hay kết luận công trình đạt yêu cầu PCCC. Các quan hệ điều khiển được lưu để chuẩn bị mô hình, không phải hướng dẫn thao tác khẩn cấp hoặc thông số cài đặt tủ thực tế.

## 2. Chỉ mục đủ 24 trang

| Trang PDF | Trang tổng | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 092 | EX-09 | Mặt bằng EXIT - sự cố tầng 8 |
| 2 | 093 | EX-10 | Mặt bằng EXIT - sự cố tầng 9 |
| 3 | 094 | EX-11 | Mặt bằng EXIT - sự cố tầng 10 |
| 4 | 095 | EX-12 | Mặt bằng EXIT - sự cố tầng 11 |
| 5 | 096 | EX-13 | Mặt bằng EXIT - sự cố tầng 12 |
| 6 | 097 | EX-14 | Mặt bằng EXIT - sự cố tầng tum |
| 7 | 098 | EX-15 | Sơ đồ nguyên lý EXIT và chiếu sáng sự cố |
| 8 | 099 | EX-16 | Chi tiết lắp đặt đèn, biển và xuyên ngăn cháy |
| 9 | 100 | Không có mã tờ kỹ thuật | Trang phân phần: HỆ THỐNG TẠO ÁP, HÚT KHÓI |
| 10 | 101 | HK-01 | Mặt bằng tạo áp, hút khói tầng hầm |
| 11 | 102 | HK-02 | Mặt bằng tạo áp, hút khói tầng 1 |
| 12 | 103 | HK-03 | Mặt bằng tạo áp, hút khói tầng 2 |
| 13 | 104 | HK-04 | Mặt bằng tạo áp, hút khói tầng 3 |
| 14 | 105 | HK-05 | Mặt bằng tạo áp, hút khói tầng 4 |
| 15 | 106 | HK-06 | Mặt bằng tạo áp, hút khói tầng 5 |
| 16 | 107 | HK-07 | Mặt bằng tạo áp, hút khói tầng 6 |
| 17 | 108 | HK-08 | Mặt bằng tạo áp, hút khói tầng 7 |
| 18 | 109 | HK-09 | Mặt bằng tạo áp, hút khói tầng 8 |
| 19 | 110 | HK-10 | Mặt bằng tạo áp, hút khói tầng 9 |
| 20 | 111 | HK-11 | Mặt bằng tạo áp, hút khói tầng 10 |
| 21 | 112 | HK-12 | Mặt bằng tạo áp, hút khói tầng 11 |
| 22 | 113 | HK-13 | Mặt bằng tạo áp, hút khói tầng 12 |
| 23 | 114 | HK-14 | Mặt bằng tạo áp, hút khói tầng tum |
| 24 | 115 | HK-15 | Mặt bằng tạo áp, hút khói tầng mái |

Không dùng tỷ lệ mặt bằng để suy kích thước thiết bị từ biểu tượng hoặc đo sơ đồ nguyên lý. Các vị trí mô tả theo trục/phòng dưới đây là chỉ dẫn định vị; chưa thay thế tọa độ và kích thước shop drawing.

## 3. Hình học và các mốc cao độ

- Trục 1-5: **5700 + 2500 + 5200 + 10200 = 23600 mm**.
- Trục A-C: **11700 + 10600 = 22300 mm**.
- Hầm HK-01 còn phần mở rộng sang trái trục 1, nhịp ghi **23050 mm**, tổng chuỗi từ trục phụ đến trục 5 là **46650 mm**. Đây là chuỗi trục, không phải toàn bộ kích thước bao tường hầm.
- HK-01: bãi xe **-3,340 m**, sảnh lõi **-3,300 m**. Không gộp thành một cao độ sàn duy nhất.
- T1 **+1,500 m**; T2 **+5,700 m**; T3 **+9,000 m**; T4 **+12,300 m**; T5 **+15,600 m**; T6 **+18,900 m**; T7 **+22,500 m**; T8 **+25,800 m**; T9 **+29,100 m**; T10 **+32,400 m**; T11 **+35,700 m**; T12 **+39,000 m** theo các mặt bằng đọc được.
- HK-15 ghi rõ **+44,850 m** tại mái trên khối tum. Bổ sung mốc này vào F-RFI-003 để đối chiếu các giá trị mái 44,8/44,9 m từng gặp; không tự lấy trung bình hoặc sửa đồng loạt cao độ các bộ môn.
- Sân thượng quanh tum và mái trên tum là hai mặt bằng lắp thiết bị khác nhau. HK-14 và HK-15 không được dồn lên cùng một mặt phẳng để tiện vẽ.
- Nhãn `BOD+...` trên ống phải lưu nguyên văn. Không dùng trực tiếp làm cao độ tuyệt đối của toàn công trình. Ví dụ T2 đã ở +5,700 m nhưng nhánh ống vẫn ghi BOD+2520; điều này cho thấy cần đối chiếu quy ước mốc cục bộ theo tầng. Quan hệ với sàn/trần và mặt ngoài lớp bọc vẫn cần xác nhận trước khi quy đổi Z.

## 4. EX-09 đến EX-14, trang 092-097 - Mặt bằng EXIT và sự cố

### 4.1 Nhận dạng đúng các loại

| Loại đọc trên chú giải | Thông số nguồn | Quy tắc lưu dữ liệu |
|---|---|---|
| Đèn EXIT 1 mặt | Có bộ lưu điện 2 h | Một mặt nhìn theo hướng lắp thực |
| Đèn EXIT chỉ hướng | Có bộ lưu điện 2 h | Hướng theo tuyến thoát nạn; không xoay mũi tên theo camera |
| Đèn EXIT chỉ 2 hướng | Dòng chú giải không ghi thêm thời gian lưu điện | Hai hướng mũi tên không đồng nghĩa hai mặt của đèn |
| Đèn sự cố SC | 2×5 W, có bộ lưu điện 2 h | Một bộ hai đầu chiếu, không đếm thành hai bộ |
| Biển an toàn tầm thấp chỉ 2 hướng | Có trong chú giải T8-T11 | Tách khỏi đèn EXIT cao; chưa tự gán điện/pin |
| Biển an toàn tầm thấp - trái | Theo chú giải/mặt bằng | Giữ hướng chỉ dẫn thực |
| Biển an toàn tầm thấp lối ra | Theo chú giải/mặt bằng | Có thể nằm dưới đèn EXIT cùng một cửa |

T8-T11 có bảy dòng chú giải như trên. T12 có sáu dòng, không có dòng biển tầm thấp chỉ hai hướng trong chú giải. Tum chỉ có hai dòng: EXIT một mặt lưu điện 2 h và SC 2×5 W lưu điện 2 h. Không sao toàn bộ danh mục bảy loại lên mọi tầng.

### 4.2 Ghi nhận từng tầng

| Nguồn | Vùng thể hiện | Điểm cần bảo toàn khi dựng |
|---|---|---|
| EX-09, trang 092, T8 | Hành lang trục B, sảnh thang, thang 1, đệm N3/thang 2, phòng điện; tầng có phòng máy chủ và các phòng phân xưởng/KTAT | Giữ các cặp đèn EXIT/biển thấp tại cửa và biển chỉ hướng hai đầu hành lang; không tự phủ SC vào toàn bộ các phòng làm việc |
| EX-10, trang 093, T9 | Hành lang phục vụ tài chính, QLDA, ban kiểm soát; thiết bị tập trung tuyến thoát qua lõi | Lõi gần tương tự T8 nhưng mặt bằng phòng khác; giữ nguồn riêng theo tờ/tầng |
| EX-11, trang 094, T10 | Hành lang các phòng TGĐ/phó TGĐ, vùng sảnh đệm và hai thang, phòng điện | Không bỏ đèn/biển do khu phòng lãnh đạo có WC và phòng nghỉ riêng |
| EX-12, trang 095, T11 | Hành lang các phòng HĐQT, thư ký, phòng họp; các điểm lõi tương tự | Hướng biển phải gắn với cửa và tuyến thoát thực, không chỉ bố trí theo tâm hành lang |
| EX-13, trang 096, T12 | Sảnh giải lao, lõi thang, hội trường và sân khấu | Có thêm đèn/biển ở các cửa hội trường phía trái và SC trong vùng hội trường/sân khấu; không dùng nguyên mẫu T8-T11 |
| EX-14, trang 097, tum | Sảnh nối sân thượng, hai thang, phòng kỹ thuật/điện | Quan sát có ba EXIT một mặt tại các cửa và sáu bộ SC theo mặt bằng; không thấy bố trí biển thấp kiểu gạch chéo như tầng điển hình |

T8-T11 lặp cấu trúc hành lang và lõi: SC tại hành lang/sảnh, thang 1, các điểm thang 2/đệm N3 và phòng điện; EXIT cao, chỉ hướng và biển thấp nằm theo cửa/tuyến đi. Bản ghi này không công bố BOQ tổng đèn/biển: phải kiểm đếm riêng từng loại, hướng, mặt và cao độ trên toàn EX-01-14.

T12 cần giữ các điểm ở sân khấu, giữa hội trường gần trục B và phần phía dưới trục B. Không xóa các thiết bị bổ sung vì một tầng khác không có. Ở tum, số biểu tượng mặt bằng khác số biểu tượng rút gọn trên sơ đồ nguyên lý; sơ đồ không phải bảng thống kê số lượng.

### 4.3 Quan hệ với thoát nạn và kiến trúc

- Ghép EX với bộ TN và cửa kiến trúc tương ứng; đọc mặt nhìn và chiều mũi tên theo người thoát.
- Hai ký hiệu EXIT sát cùng một cửa có thể là **đèn cao và biển thấp**. Không coi là trùng tọa độ rồi xóa một cái.
- Đèn SC cần giữ vị trí thân, hai đầu chiếu và hướng chiếu. Không chỉ đặt một chấm sáng ở trần.
- Chưa có kết quả tính độ rọi, vùng phủ sáng, tầm nhìn, quang thông hoặc kiểm tra pin. Biểu tượng trên mặt bằng không chứng minh riêng các tiêu chí đó.

## 5. EX-15, trang 098 - Nguyên lý cấp điện EXIT và sự cố

### 5.1 Nhánh EXIT bên trái

- Sơ đồ có các tầng hầm, T1-T12 và tum; mỗi nhánh tầng xuất phát từ ký hiệu hộp **HKT**. Giữ ký hiệu gốc, chưa suy diễn tên tủ, dòng MCB hay mã circuit từ chữ HKT.
- Nhãn dây: **2×1,5 mm² luồn trong ống PVC**.
- Nguồn phía dưới ghi: **nguồn điện ưu tiên, nguồn điện lưới trước tủ điện tổng công trình**.
- Nhánh hầm có bảng `P.BƠM PCCC` và các ký hiệu EXIT; nhánh điển hình dùng một số biểu tượng đại diện đèn chỉ hướng/EXIT/hai hướng; nhánh tum vẽ rút gọn một EXIT.
- Không tự thêm thuộc tính chống cháy 30 phút cho nhánh EXIT chỉ vì nhánh SC bên cạnh có ghi. Phải giữ hai nhãn nguồn như hai căn cứ riêng.
- T6 có điểm nối/nhánh bên phải nhưng không thể hiện đầy đủ cùng biểu tượng cuối như một số tầng khác; không lấy chi tiết rút gọn này làm kết luận thiếu đèn trên mặt bằng.

### 5.2 Nhánh chiếu sáng sự cố bên phải

- Cũng có HKT theo tầng, từ hầm đến tum.
- Nhãn dây ghi **2×1,5 mm² chống cháy 30 phút, luồn trong ống PVC**.
- Nguồn phía dưới ghi **kết nối vào tủ điện tổng**. Cách ghi khác nhánh EXIT; chưa đủ để tự kết luận chung một circuit, chung nhánh ưu tiên, ATS, UPS hoặc máy phát nào.
- Các bộ SC trên sơ đồ là biểu diễn nguyên lý rút gọn. Ví dụ tum trên sơ đồ có ba biểu tượng SC, trong khi mặt bằng EX-14 thể hiện sáu bộ; không giảm số bộ mặt bằng theo sơ đồ.
- **Lưu điện 2 h** của đèn và **chống cháy 30 phút** của dây là hai thông số khác nhau, không thay thế lẫn nhau.

### 5.3 Những dữ liệu điện vẫn chưa xác định

- Mã mạch, phân nhóm tải, MCB, tiết diện trục chính, phương thức bảo vệ, tủ cấp cuối, nguồn dự phòng và giao diện thử pin.
- Chế độ đèn thường sáng/không thường sáng, kiểu bộ nạp, dòng tải và thời gian chuyển nguồn thực tế.
- Pin/model đối với dòng EXIT hai hướng và các biển thấp chưa có thông số rõ trên chú giải.
- F-RFI-032 về mô tả ống SP không cháy so với PVC ở các tờ khác vẫn cần đối chiếu; EX-15/16 tiếp tục có nhãn PVC, chưa tự coi đã giải quyết mâu thuẫn vật liệu.

## 6. EX-16, trang 099 - Chi tiết lắp đặt

### 6.1 Đèn trên cửa và biển tầm thấp

- Chi tiết đặt EXIT phía trên cửa thoát nạn, dây từ hộp chia/ngã và tuyến ống đi tới đèn.
- Kích thước đứng ghi **2700 mm** từ sàn hoàn thiện đến vùng mép dưới đèn EXIT trong chi tiết. Khi dựng cần bám đúng đường dóng, chưa đổi thành cao độ tâm thân đèn hoặc mép trên.
- Biển an toàn tầm thấp ghi **H=200 mm**; chi tiết cửa thể hiện kích thước sàn đến mép dưới biển **200 mm**. Không đặt biển này ở cùng Z=2700 với đèn EXIT.
- Giữ kiểu lắp tường/trên cửa hay treo dưới trần theo vị trí thực và trần kiến trúc. Không gán mọi EXIT một kiểu treo bất kể tờ chi tiết.

### 6.2 Đèn EXIT treo dưới trần

Chi tiết có mặt trước và mặt cạnh, dây treo giữ đèn, hộp nối và dây cấp từ tuyến cố định. Chú thích đọc được:

| STT chi tiết | Bộ phận |
|---:|---|
| 1 | Đèn chỉ lối thoát nạn |
| 2 | Dây treo đèn |
| 3 | Vít nở loại mặt tròn |
| 4 | Ống ghen cứng PVC D20 |
| 5 | Hộp chia ngã đáy D85 |
| 6 | Dây cấp nguồn điện |
| 7 | Vít nở D4 |
| 8 | Đai kẹp giữ ống PVC D20 |

Tách dây treo chịu lực, dây điện và ống điện; không kéo ống cứng xuyên thẳng qua mặt đèn để thay cả cụm treo. Chưa có chiều dài treo/model cụ thể cho từng điểm.

### 6.3 Đèn SC gắn tường

- Thân bộ đèn và hai đầu chiếu; hộp nối, ống cấp, dây, vít nở và vị trí gắn tường thể hiện riêng.
- Kích thước **2700 mm** được dóng tới **đáy thân bộ đèn** trong hình gắn tường; không dùng làm cao độ tâm hai đầu chiếu.
- Không dùng nút/chi tiết cơ khí vẽ trên thân làm căn cứ tự thêm chế độ thao tác điều khiển vào ứng dụng.

### 6.4 Cụm thiết bị PCCC trên tường

Chi tiết lặp lại cụm đèn SC, chuông/đèn, nút nhấn và tủ họng để thể hiện tương quan lắp, không phải yêu cầu tạo thêm một cụm vật lý ngoài những mặt bằng đã có.

| Đối tượng | Kích thước đứng thể hiện | Đối chiếu |
|---|---:|---|
| Bộ đèn SC | 2700 mm | Cần giữ đường dóng/cấu tạo thân, không coi là tâm đầu chiếu |
| Chuông/đèn báo | 2500 mm | BC-16 có mô tả cách trần 300 mm; chỉ khớp khi trần thực tế tương ứng |
| Nút nhấn báo cháy | **1500 mm** | **Khác 1250 mm của BC-16 phần 04**; ghi F-RFI-061, chưa chọn một số thay toàn bộ |
| Tủ họng | Rộng 600, cao 1200 mm; các mốc lắp theo hình | Cùng đối tượng cần ghép với CC-16, không đếm lại vì xuất hiện ở EX |

Thông số chi tiết tủ họng/van/vòi vẫn giữ theo phần 05 và F-RFI-046 khi có khác biệt DN; không dùng hình minh họa EX để âm thầm thay đổi cấu hình hệ nước.

### 6.5 Xuyên ngăn cháy

- Có chi tiết đường ống/đường cáp xuyên tường, sàn/vách và **hợp chất chống cháy** chèn tại vị trí tiếp giáp.
- Ghi chú yêu cầu xử lý chèn bịt để không làm giảm các chỉ tiêu kỹ thuật về cháy của kết cấu.
- Chưa có đầy đủ hệ sản phẩm, chiều dày, cấu hình lỗ mở, khoảng cách mép, chứng nhận cấu tạo hoặc giới hạn riêng cho từng kiểu xuyên. Lưu đối tượng xuyên và yêu cầu firestop để ghép với kết cấu/ngăn cháy, chưa gán một vật liệu chung cho mọi lỗ.

## 7. HK-01, trang 101 - Tạo áp, hút khói tầng hầm

### 7.1 Hút khói bãi xe

- Quạt bên trái vùng mở rộng, gần trục B, ghi nguyên mã **H/SEF03**, lưu lượng **75.800 m³/h**, cột áp **980 Pa**, công suất điện **45 kW**; nhãn chức năng là quạt hút khói tầng hầm.
- Tuyến lớn đi từ vùng đỗ xe bên phải, chạy dọc phía trên trục B sang đầu quạt bên trái, có co, côn chuyển và các điểm hút hai bên.
- Đếm quan sát trên tuyến có **12 miệng hút 800×300 mm + OBD**: mười điểm phân bố hai phía đoạn ngang và hai điểm tại nhánh phía phải dưới trục B. Đây là kiểm đếm biểu tượng để đối chiếu, chưa phải BOQ nghiệm thu.
- Nhãn tuyến đoạn lớn: **SED/2000×550/BOD+2300 - EI60**.
- Nhánh ngang/đứng bên phải: **SED/1500×500/BOD+2860 - EI60**. Giá trị **2860** đã đọc lại bằng vùng phóng to, không ghi nhầm thành 2360.
- Đoạn gần dưới quạt có nhãn **SED/2000×550/BOD+1945 - EI60**; giữ thay đổi cao độ theo đoạn, không làm phẳng cả tuyến.
- Vùng cửa bên trái có nhãn **2000×550 mm, kèm lưới chắn côn trùng**; chữ nhãn dùng “miệng hút khói”, nhưng mũi tên và ghi chú gần đó nói **miệng xả khói lên mặt đất, khoảng cách đến tường nhà 26,35 m**. Cần xác nhận tên miệng/chiều dòng và vị trí xả ngoài nhà; không biến chữ “hút” thành một cửa lấy gió cấp.
- Khoảng cách **26,35 m** là ghi chú bố trí miệng xả hầm so với tường nhà; không thay bằng khoảng cách 5 m của xả hành lang/lấy gió tăng áp trên mái.

### 7.2 Các nhánh tạo áp và cấp khí bù hầm

- Bốn quạt có nhãn tại hầm: **TM/PAF01, TM/PAF02, TM/PAF04, TM/PAF05**. Giữ nguyên tiền tố TM dù thiết bị được thể hiện trên HK-01; không tự đổi mã thành H/PAF.
- **TM/PAF01**: 21.000 m³/h, 600 Pa, ghi bọc thạch cao chống cháy EI60; nhãn chức năng quạt tạo áp buồng đệm. Nằm ngoài khu lõi về bên phải gần trục 4/C.
- **TM/PAF02**: 21.000 m³/h, 600 Pa; trong khu phòng máy tạo áp gần lõi phải, nhãn quạt tạo áp buồng thang 2.
- **TM/PAF04**: 16.500 m³/h, 600 Pa; cùng khu phòng máy tạo áp, nhãn quạt tạo áp buồng đệm thang máy.
- **TM/PAF05**: 12.000 m³/h, 600 Pa, ghi bọc thạch cao chống cháy EI60; đặt gần cửa thang 1 phía trên trục B. Tuyến tại vùng này có **cửa tạo áp 700×400 mm + OBD**; phạm vi cấp cho thang 1/hầm cần ghép sơ đồ hệ thống, không nhập chung với TM/PAF03 trên mái chỉ vì cùng vùng thang.
- Nhiều tuyến có nhãn **SPAD/600×700 - EI60**, các cửa/louver **SPAL 700×600 mm, kèm lưới chắn côn trùng**. Lưu kích thước theo đúng nhãn từng đối tượng, không tráo kích thước cửa và ống.
- Có các **cửa tạo áp 300×300 mm** ở lõi, sảnh/đệm, vùng thang; **van xả áp 300×300 mm** ở các vị trí được gọi tên.
- **TM/CKB01**: quạt cấp khí bù tầng hầm, **64.400 m³/h**, **980 Pa**, ghi bọc thạch cao chống cháy **EI60**, đặt sát biên dưới vùng trục 3-4/C.
- Miệng cấp khí bù gần TM/CKB01 ghi **600×700 mm, cách mặt đất 200 mm**; có **MFD-EI60** trên tuyến. Mốc này thuộc miệng cấp bù hầm, không áp cho mọi cửa gió tầng khác.
- Các nút nhấn tạo áp hoặc tạo áp/hút khói bằng tay thể hiện tại vị trí cửa/lối vào khu thang. Chưa có địa chỉ, sơ đồ đấu hoặc cao độ riêng trên mặt bằng HK-01.

### 7.3 Điểm cần kiểm tra về phân phối lưu lượng

HK-01 cho Q quạt và các tiết diện nhánh, chưa có bảng phân phối Q từng cửa. Ví dụ nếu giả định toàn bộ **64.400 m³/h** của TM/CKB01 đi qua duy nhất một tiết diện **600×700 mm**, vận tốc hình học là khoảng **42,6 m/s**. Đây chỉ là phép kiểm tra theo giả định một nhánh, chưa phải vận tốc thiết kế được xác nhận hoặc kết luận sai: phải làm rõ có các nhánh song song, tiết diện thực, chiều dòng, vùng bọc và bảng tính tổn thất trước khi sửa kích thước/Q trong mô hình.

## 8. HK-02 đến HK-12, trang 102-112 - Tầng 1 đến 11

### 8.1 Tầng 1 là tuyến riêng

- HK-02 có tuyến hút khói đi **dọc đại sảnh** từ vùng gần trục A xuống sảnh thang, sau đó bẻ về trục/hộp kỹ thuật phía sau lõi. Không sao tuyến ngang hành lang T2 xuống T1.
- Ba miệng hút quan sát **300×300 mm**: hai trong đại sảnh và một ở sảnh thang.
- Đoạn đại sảnh ghi **SED/1000×280/BOD+3420 - EI60**. Các đoạn/hộp nối phía dưới có nhãn SED/1000×280 - EI60, không tự gán tất cả cùng cao độ nếu nhãn chưa ghi.
- Tuyến cấp bù phía trái có **SPAL 700×600**, lưới chắn côn trùng, **SPAD/600×700 - EI60**, co vào lõi và **MFD-EI60**; cửa cấp bù gọi tên **300×300 mm**.
- Cửa tạo áp **300×300 mm** ở thang 1, đệm N3 và thang 2; van xả áp **300×300 mm**, nút điều khiển tay ở vùng trước cửa lõi phải.
- Không coi phòng trực điều khiển chống cháy, bồn dầu và phòng máy phát là cùng vùng hút khói đại sảnh chỉ vì nằm trên cùng mặt bằng. Ghép yêu cầu đóng/ngắt thông gió của hệ CO₂ theo phòng riêng.

### 8.2 Mẫu hành lang T2-T11

- Hệ hút khói có hình **chữ T theo mặt bằng**: hai nhánh trái/phải trên hành lang phía trên trục B, một nhánh dọc xuống sảnh thang giữa lõi và về hộp kỹ thuật phía dưới.
- Nhãn lặp ở các đoạn: **SED/1000×280/BOD+2520 - EI60**. Tiết diện cao **280 mm**, không phải 2800 mm; phải tránh đọc nối phần `/BOD` thành một chữ số cuối.
- Mỗi mặt bằng T2-T11 quan sát **bốn miệng hút khói 300×300 mm**: trái, giữa, phải hành lang ngang và một ở sảnh thang phía dưới.
- Một cửa cấp khí bù **300×300 mm** từ vùng hộp **CKB** gần đầu thang 1 phía trục B, có nhãn **MFD-EI60**.
- Các hộp **TA** ở lõi thang và đệm; ba vị trí gọi tên cửa tạo áp **300×300 mm** cho thang 1, đệm N3, thang 2. Đây là các điểm cấp khác nhau, không phải ba nhãn cho một miệng.
- Có van xả áp **300×300 mm** và nhãn MFD-EI60 gần vùng đệm N3. Cần phân biệt cửa tạo áp, van xả áp, van chặn lửa có động cơ và miệng hút khói; dù cùng kích thước không được dùng chung một loại thiết bị.
- Một nút tay có nhãn điều khiển quạt **tăng áp - hút khói** tại vùng trước cửa lõi phải. Cần giữ vị trí tương quan với cửa; chưa suy nó là nút báo cháy MCP hoặc nút xả CO₂.
- Các nhãn kiến trúc CTM-E30, DC1/DC3… là cửa/đối tượng nền, không phải tag quạt hay van. Không tạo thêm thiết bị HVAC từ những nhãn này.

### 8.3 Đối chiếu lần lượt các tầng

| Trang/tờ | Tầng và nền kiến trúc đọc được | Ghi nhận hệ HK |
|---|---|---|
| 103 / HK-03 | T2: truyền thống, đào tạo, y tế, Đảng đoàn, máy chủ | Bốn hút 300×300, tuyến chữ T 1000×280/BOD+2520/EI60 và các cửa tạo áp/cấp bù ở lõi |
| 104 / HK-04 | T3: thí nghiệm điện, dự phòng dự án, thư viện | Cùng cấu trúc tuyến lõi/hành lang; không phát sinh hút khói phân tán toàn phòng từ bản vẽ này |
| 105 / HK-05 | T4: phòng nghỉ và sinh hoạt chung | Cùng cấu trúc; ghép đúng cửa phòng ra sảnh và ranh giới bảo vệ |
| 106 / HK-06 | T5: phòng nghỉ và sinh hoạt chung | Nhãn BOD+2520 lặp; giữ dữ liệu nguồn T5 riêng |
| 107 / HK-07 | T6: cantin, pha chế, thể thao | Hút khói hành lang; không nhầm với hút bếp/thoát mùi WC của điều hòa thông gió tiện nghi |
| 108 / HK-08 | T7: hành chính/lao động, kế hoạch vật tư, họp | Bốn hút trên tuyến chữ T; nút tay tại lõi phải |
| 109 / HK-09 | T8: PX sửa chữa, vận hành, KTAT và máy chủ | Hút hành lang không đồng nghĩa tự mở thông gió vào vùng xả CO₂ máy chủ |
| 110 / HK-10 | T9: tài chính, QLDA, kiểm soát | Cùng tuyến hành lang/lõi, giữ cửa tạo áp và xả áp riêng |
| 111 / HK-11 | T10: TGĐ/phó TGĐ, họp | Nhãn tuyến 1000×280/BOD+2520/EI60 tiếp tục lặp |
| 112 / HK-12 | T11: HĐQT, thư ký, họp | Cùng cấu trúc tuyến; cần phối hợp trần/máng điện và ống nước theo cao độ riêng |

Mẫu lặp giúp tổ chức dữ liệu, không có nghĩa có thể bỏ qua bố trí kiến trúc từng tầng hoặc tự nối toàn bộ các nhánh xuyên tầng mà không có trục hệ thống.

## 9. HK-13, trang 113 - Tầng 12

- Phải tách **hút khói sảnh giải lao/lõi** và **hút khói hội trường/sân khấu** thành các mạng phục vụ khác nhau.
- Mạng sảnh có hai miệng **300×300 mm** trên nhánh ngang trong sảnh giải lao và một miệng cùng cỡ ở sảnh thang: quan sát **ba** miệng.
- Nhãn tuyến sảnh: **SED/1000×280/BOD+3280 - EI60**, khác BOD+2520 ở T2-T11.
- Có cửa cấp bù **300×300 mm** gần thang 1, các cửa tạo áp/van xả áp **300×300 mm**, MFD-EI60 và nút tay tăng áp/hút khói vùng lõi.
- Hội trường bên phải có **ba miệng hút 300×300 mm** quan sát theo dọc tuyến từ sân khấu xuống phần dưới hội trường.
- Tuyến sân khấu ghi **SED/500×200/BOD+3630 - EI60**.
- Đoạn phía trên khu ghế ghi **SED/500×200/BOD+3430 - EI60**.
- Đoạn dưới hội trường và đoạn bẻ về trục đứng gần trục 4/C ghi **SED/1000×280/BOD+3390 - EI60**.
- Như vậy tuyến hội trường có thay đổi tiết diện/cao độ và co chuyển, không dựng một đường ống thẳng đồng tiết diện từ đầu đến cuối.
- Cửa cấp khí bù hội trường **300×300 mm** ở phía trên gần sân khấu/hậu cần, có MFD-EI60.
- Có **nút tay hút khói riêng** tại cửa bên trái hội trường gần trục B, bên cạnh nhưng khác nút tăng áp/hút khói của lõi. Không gộp hai nút thành một chỉ vì cùng gần cửa.
- Kết nối dự kiến với quạt hội trường TM/SEF02 và TM/CKB02 trên HK-14 phải giữ theo hai tuyến hút/cấp; đoạn đứng, kích thước hộp và Z xuyên mái cần tờ nguyên lý/chi tiết để chốt.

## 10. HK-14, trang 114 - Tum và sân thượng quanh tum

- **TM/CKB02**, quạt cấp khí bù hội trường T12: **30.750 m³/h**, **460 Pa**. Vẽ gần vùng trục 3-4/A; có đầu hút ngoài và nhánh nối xuống hội trường.
- **TM/SEF02**, quạt hút khói phòng hội trường T12: **36.200 m³/h**, **460 Pa**, công suất điện **15 kW**. Vẽ phía ngoài khối tum, gần trục 4/C.
- **TM/PAF06**, quạt tạo áp giếng thang máy: **19.000 m³/h**, **650 Pa**. Vẽ gần trục 1-2, phía trên B; tuyến xuống vùng các giếng thang máy, có các cửa tạo áp **300×300 mm** gọi tên trên vùng vách giếng.
- Tạo áp **giếng thang máy** của TM/PAF06 khác tạo áp **buồng đệm thang máy** của TM/PAF04 tại hầm. Không nhập cùng một mạng chỉ vì cùng có chữ thang máy.
- Có van xả áp **buồng thang 1** và **buồng thang 2**, đều **300×300 mm**, ở hai biên khối thang theo mặt bằng.
- Vị trí thiết bị đặt ngoài khối tum thuộc sân thượng xung quanh; không kéo tất cả lên mái +44,850 m.
- Trên tờ này chưa có kích thước tổng thể hãng, bệ/chống rung, đường bảo trì, nhiệt độ làm việc quạt hút khói hay cao độ từng đầu nối.

## 11. HK-15, trang 115 - Mái trên tum

- Mốc mặt mái đọc được: **+44,850 m**.
- **TM/PAF03**, quạt tạo áp buồng thang 1: **20.100 m³/h**, **600 Pa**, phía trên gần trục 1-2/B.
- **TM/CKB03**, quạt cấp khí bù hành lang: **17.100 m³/h**, **975 Pa**, phía trái mái tum gần trục 1-2, dưới B.
- **TM/SEF01**, quạt hút khói phòng hành lang theo nhãn: **20.100 m³/h**, **975 Pa**, phía phải mái tum gần trục 3-4.
- Nét kích thước xiên thể hiện **9140 mm** giữa các vùng đầu lấy gió/xả gần hai phía. Giữ số này như kích thước chiếu bằng trên bản vẽ; không coi là chiều dài tuyến ống, khoảng cách bảo trì hay khoảng cách 3D đã được đo tại mô hình.
- Ghi chú chung yêu cầu cách **5 m** giữa ống xả khói hành lang và cửa hút gió tăng áp; con số 9140 là bố trí cụ thể trên mặt bằng, không thay thế việc kiểm tra các cặp miệng thực, mặt mở và cao độ.
- Ghi chú miệng xả khói cách mặt mái **2 m** phải được giữ thành ràng buộc cao độ đầu xả. Chưa tự quy đổi thành tâm hay mép miệng khi chưa rõ đường dóng/cấu tạo đầu chụp.
- Không xác nhận hết xung đột mái chỉ từ tờ HK: phải ghép thêm bồn inox, dàn nóng VRF, cụm bơm/nước, lối lên mái, cửa thang và dốc thoát nước.

## 12. Danh mục quạt đọc từ mặt bằng HK-01/14/15

Mã giữ nguyên theo nhãn nguồn. Bảng là danh mục **12 nhãn thiết bị** đọc trên các mặt bằng, chưa thay thế bảng thiết bị của đơn vị thiết kế hoặc xác nhận thiết bị đã mua/lắp.

| Mã nguồn | Vị trí trên tờ | Chức năng theo nhãn/tuyến | Q (m³/h) | Cột áp (Pa) | Công suất điện ghi trên mặt bằng | Ghi chú |
|---|---|---|---:|---:|---|---|
| H/SEF03 | HK-01, hầm | Hút khói tầng hầm | 75.800 | 980 | 45 kW | Tuyến SED EI60, xả lên mặt đất bên trái |
| TM/CKB01 | HK-01, hầm | Cấp khí bù tầng hầm | 64.400 | 980 | Chưa ghi | Bọc thạch cao chống cháy EI60 |
| TM/PAF01 | HK-01, hầm | Tạo áp buồng đệm | 21.000 | 600 | Chưa ghi | Bọc thạch cao chống cháy EI60 |
| TM/PAF02 | HK-01, hầm | Tạo áp buồng thang 2 | 21.000 | 600 | Chưa ghi | Phòng máy tạo áp; cần sơ đồ phân vùng |
| TM/PAF04 | HK-01, hầm | Tạo áp buồng đệm thang máy | 16.500 | 600 | Chưa ghi | Khác quạt tạo áp giếng thang |
| TM/PAF05 | HK-01, hầm | Tạo áp, tuyến gần thang 1 hầm | 12.000 | 600 | Chưa ghi | Bọc thạch cao chống cháy EI60; xác nhận phạm vi phục vụ |
| TM/CKB02 | HK-14, tum/sân thượng | Cấp bù hội trường T12 | 30.750 | 460 | Chưa ghi | Không phải cấp bù hành lang |
| TM/SEF02 | HK-14, tum/sân thượng | Hút khói hội trường T12 | 36.200 | 460 | 15 kW | Vị trí gần trục 4/C |
| TM/PAF06 | HK-14, tum/sân thượng | Tạo áp giếng thang máy | 19.000 | 650 | Chưa ghi | Cửa tạo áp các giếng cần ghép đúng |
| TM/PAF03 | HK-15, mái tum | Tạo áp buồng thang 1 | 20.100 | 600 | Chưa ghi | Phân biệt với PAF05 tại hầm |
| TM/CKB03 | HK-15, mái tum | Cấp bù hành lang | 17.100 | 975 | Chưa ghi | Giữ lấy gió ngoài riêng |
| TM/SEF01 | HK-15, mái tum | Hút khói hành lang | 20.100 | 975 | Chưa ghi | Không dùng chung quạt SEF02 hội trường |

“Cột áp” được nguồn ghi bằng **Pa**, không đổi thành mét cột nước hoặc lấy làm chênh áp duy trì trong buồng thang. Công suất các quạt không ghi trên mặt bằng để trống, không nội suy từ Q và Pa.

Phép đối chiếu số học giữa ba cặp cấp bù/hút: 64.400/75.800 ≈ 0,850; 30.750/36.200 ≈ 0,849; 17.100/20.100 ≈ 0,851. Đây chỉ là tỷ lệ từ các nhãn Q của hồ sơ, không phải quy định áp dụng chung hay xác nhận cân bằng lưu lượng tại mỗi cửa/tầng.

## 13. Ghi chú chung HK và ranh giới điều khiển

Các tờ HK-02 đến HK-15 lặp nội dung sau, đã đối chiếu từng nhóm trang:

1. Điều khiển quạt tăng áp buồng thang, quạt thông gió hút khói được kết nối với trung tâm báo cháy.
2. Lắp nút ấn điều khiển tại vị trí trước cầu thang bộ.
3. Khoảng cách từ ống xả khói hành lang và cửa hút gió tăng áp phải cách nhau **5 m**.
4. Hộp đứng hút khói và tăng áp được xây bằng **gạch đặc**.
5. Hộp ngang bằng **tôn có giới hạn chịu lửa phù hợp** với tiêu chuẩn liên quan trong hồ sơ; nhiều tuyến cụ thể có nhãn **EI60**.
6. Miệng xả khói cách mặt mái **2 m**.

Giữ các nội dung này như yêu cầu đọc từ thiết kế năm 2025; chưa diễn giải thành kết luận về phiên bản quy chuẩn hiện hành.

### 13.1 Những quan hệ đã có căn cứ

- Báo cháy tòa nhà có giao diện tới quạt tăng áp/hút khói; bộ BC trước có module cho SEAF/PAF/CKB/MFD, phần HK bổ sung tên tải và vị trí.
- Có điều khiển tay tại cửa thang; hội trường T12 có nút hút khói riêng.
- MFD-EI60 được thể hiện ở nhiều cửa/nhánh; có van xả áp riêng để nhận dạng và phối hợp.
- Cấp bù, tăng áp và hút khói có mạng/chức năng khác nhau. Giữ đường từ cửa lấy gió tới quạt/ống/miệng cấp, và đường từ miệng hút tới quạt/đầu xả riêng.

### 13.2 Những điều chưa được chốt bằng mặt bằng

- Chưa có trong phần 07 sơ đồ trục toàn hệ, bảng phân vùng tầng, bảng trạng thái MFD và ma trận nguyên nhân-kết quả đầy đủ.
- Chưa xác định báo cháy tầng nào chạy quạt nào, mở/đóng cửa nào, có chạy một hay nhiều tầng, thứ tự lệnh và xác nhận trước khi chạy.
- Chưa rõ chọn Auto/Manual/Local/Remote, mức ưu tiên nút tay/FACP/tủ quạt, reset, mất nguồn, báo lỗi và thử nghiệm.
- Chưa có địa chỉ module/loop hoặc chân I/O cho từng nhãn quạt, tín hiệu chạy/lỗi, tín hiệu mở/đóng van.
- Chưa có chênh áp mục tiêu, ngưỡng mở van xả áp, cảm biến chênh áp, biến tần/tốc độ, lực mở cửa hoặc kiểm tra khi cửa mở/đóng.
- Chưa có phân loại chịu nhiệt và thời gian chạy của từng quạt hút khói, model/cấu tạo bọc, bản vẽ giá treo và nối mềm. Không tự gán một cấp chịu nhiệt từ hình dạng quạt hay từ nhãn EI60 của ống.
- Chưa đủ liên động CO₂ với HVAC phòng điện, máy chủ, bơm, dầu/máy phát. Không dùng quy tắc “báo cháy thì bật mọi quạt” hoặc “báo khí thì tắt mọi quạt” cho cả công trình.

## 14. Nối với các điểm mở phần trước

| Mã đang theo dõi | Dữ liệu mới | Trạng thái sau phần 07 |
|---|---|---|
| F-RFI-003 | HK-15 ghi mái +44,850 m | Có mốc mới rõ; cần thống nhất với kiến trúc/kết cấu và các mốc 44,8/44,9 đã gặp |
| F-RFI-026 | HK cho 12 nhãn quạt, Q/Pa và vị trí | Rõ tải hơn; còn sơ đồ trục, phạm vi phục vụ, địa chỉ module và bảng liên động |
| F-RFI-032 | EX-15/16 ghi ống PVC, chi tiết PVC D20 | Mô tả SP/PVC giữa các tờ chưa được thay thế hoặc xác nhận thống nhất |
| F-RFI-036 | Có nút tay quạt tại cửa thang và nguồn đèn | Chưa thay thế bố trí phòng trực/tủ điện và bàn điều khiển |
| F-RFI-041 | Có H=2700 của SC/EXIT, H=200 biển thấp, các BOD ống HK | Bổ sung căn cứ Z; cần quy đổi theo datum sàn/trần, thân thiết bị và lớp bọc |
| F-RFI-049/057 | HK bổ sung quạt/MFD và vùng phòng/hành lang | Chưa xác định quạt/cửa cụ thể phải dừng/đóng và feedback trước xả CO₂ |
| F-RFI-058 | EX-09-14 hoàn thành mặt bằng; EX-16 có chi tiết cửa, treo và cao độ | Giải quyết một phần chiều cao/kiểu lắp; còn hướng mặt nhìn, model, trần và kiểm tra tầm nhìn |
| F-RFI-059 | EX-15 có nguồn, dây 2×1,5 và chống cháy 30 phút riêng nhánh SC | Giải quyết một phần nguồn/dây; còn circuit, thiết bị bảo vệ, pin/chế độ của các loại chưa ghi và khác cách ghi nguồn EXIT/SC |

Các F-RFI về CO₂, thủy lực nước, DN, tủ họng, thang chữa cháy và địa chỉ báo cháy không có dữ liệu mới để giải quyết vẫn giữ trạng thái phần 01-06. Không đóng một RFI chỉ vì đã đọc đến cuối một nhóm mặt bằng.

## 15. Các điểm đối chiếu mới, nối tiếp F-RFI-060

Mã F-RFI là mã theo dõi của bản ghi, không phải mã đơn vị thiết kế hoặc kết luận hồ sơ sai.

| Mã | Nội dung cần đối chiếu | Nguồn | Dữ liệu cần bổ sung |
|---|---|---|---|
| F-RFI-061 | Nút nhấn báo cháy 1500 mm trên EX-16 khác 1250 mm trên BC-16; chuông 2500 và cách trần 300 cần ghép thực tế | EX-16, BC-16 | Chi tiết/revision lắp thống nhất, đường dóng và trần hoàn thiện |
| F-RFI-062 | Datum BOD theo tầng, mặt đo trước/sau bọc; nhiều cao độ tại T1/T12/hầm | HK-01-15, kiến trúc/trần | Quy ước cao độ, mặt cắt dầm/trần, chiều dày bọc và bảng tuyến 3D |
| F-RFI-063 | Phân vùng của PAF01/02/03/04/05/06; tách giếng, buồng đệm, hai thang và hầm | HK-01/14/15, BC | Sơ đồ trục, bảng thiết bị/phạm vi phục vụ và số cửa từng mạng |
| F-RFI-064 | Phối hợp mái/sân thượng: quạt, đầu xả, lấy gió, bồn nước inox, dàn nóng VRF; các mốc 5 m, 9140 mm và 2 m | HK-14/15, cấp nước, điều hòa, kiến trúc | Mặt bằng phối hợp cùng tọa độ/Z, kích thước hãng, bệ và vùng bảo trì/luồng gió |
| F-RFI-065 | Điều khiển theo tầng, thứ tự quạt/MFD, nút tay, feedback, nguồn và ưu tiên; giao diện CO₂ | HK, BC-15, CCK-15-17 | Ma trận nguyên nhân-kết quả, danh sách I/O/module/terminal, sơ đồ tủ và phân vùng khói |
| F-RFI-066 | Cấu tạo chịu lửa ống/hộp, loại quạt chịu nhiệt, lớp bọc EI60 và chi tiết xuyên/giá đỡ | HK-01-15, EX-16 | Bảng thông số/model, chi tiết cấu tạo, kích thước ngoài bọc và chứng cứ hệ được chỉ định |
| F-RFI-067 | Phân phối Q cấp bù và tiết diện thực, nhất là 64.400 m³/h và nhánh/cửa 600×700 ở hầm | HK-01/13/14/15 | Bảng Q từng nhánh/cửa, tính tổn thất, số tuyến song song và bảng thiết bị |
| F-RFI-068 | Nhãn “miệng hút khói” 2000×550 tại phía xả hầm và ghi chú xả lên đất cách tường 26,35 m | HK-01, tổng mặt bằng | Chiều dòng, mặt cắt đầu xả, vị trí tọa độ ngoài nhà và tên miệng thống nhất |
| F-RFI-069 | Số biểu tượng rút gọn EX-15 khác mặt bằng; thông số biển thấp/EXIT hai hướng chưa đầy đủ | EX-01-16 | BOQ đèn/biển theo loại-tầng-mặt-hướng, bảng model/circuit và chế độ điện |

## 16. Dữ liệu cần giữ cho lần triển khai BIM tiếp theo

- Mỗi đối tượng lưu `tờ/trang/tầng/phòng/vùng`, tag gốc, hệ chức năng, thông số nguồn và mức xác nhận. Thiết bị xuất hiện ở BC, CCK, EX, HK có thể là cùng một đối tượng vật lý; liên kết nhiều nguồn, không tạo bản sao.
- Lớp EXIT tách đèn lối ra, chỉ hướng, hai hướng, SC và biển thấp. Giữ mặt nhìn và chữ/mũi tên theo tuyến thoát; H lấy đúng điểm dóng.
- Lớp HK tách hút khói hầm, hút khói hành lang, hút khói hội trường, cấp bù tương ứng, tăng áp thang 1/thang 2, buồng đệm và giếng thang máy. Chưa đủ căn cứ phân nhánh thì để quan hệ chờ xác nhận, không tự nối để mô hình có vẻ kín.
- Dựng quạt với cửa hút/xả và đầu nối; co, côn, tê, van, louver phải có quan hệ nối thực. Các mesh giao nhau hoặc nằm sát nhau không mặc nhiên là một mạng đã nối.
- Duct có tiết diện chữ nhật theo từng đoạn, BOD nguyên văn, mốc quy đổi, EI và chiều dày bọc riêng. Hộp đứng xây gạch là cấu kiện khác ống tôn nằm bên trong/tiếp nối; không hiển thị tất cả bằng một ống tôn xuyên sàn không vách.
- T12 có tuyến hội trường đổi 500×200 sang 1000×280 và đổi BOD; T1 có tuyến đại sảnh; hầm có tuyến lớn và quạt ngoài lõi. Các đoạn này không dùng cùng hình học tầng điển hình.
- MFD, van xả áp, OBD, cửa tạo áp, cửa cấp bù và miệng hút khói có loại/thuộc tính khác nhau. Không đặt một biểu tượng cửa gió 300×300 dùng chung cho tất cả.
- Kiểm tra giao nhau với dầm, sàn, trần, máng điện, ống nước; giữ lớp bọc và cửa thăm trong vùng bao thực. Nét cắt nhau trên 2D chưa chứng minh va chạm; ngược lại hai tim không chạm nhau vẫn có thể xung đột lớp bọc.
- Phối hợp mái theo cả hai cao độ sân thượng/mái tum; giữ kích thước quạt, bệ, đầu chụp, cửa thang, bồn inox và dàn nóng, vùng lấy/xả gió và lối tiếp cận. Không tự dịch thiết bị chỉ để hết giao mesh mà làm sai tuyến hoặc che luồng gió.
- Các chế độ báo cháy, khói, khí và điều hòa tiện nghi cần ma trận chung đã chốt trước khi làm mô phỏng liên động. Không dùng việc bật/tắt lớp 3D làm trạng thái thực của thiết bị.
- Nút chụp PNG và các chỉnh sửa mô hình đã yêu cầu trước vẫn thuộc phạm vi mã nguồn; lần nhận tài liệu này chỉ ghi nhận hồ sơ, chưa phát hành một bản code mới.

## 17. Trạng thái hồ sơ tích lũy sau phần 07

| Phần | Trang tổng | Nội dung đã đọc | Bản ghi |
|---|---|---|---|
| 01 | 001-012 | Chung, tiếp cận chữa cháy, ngăn cháy và thoát nạn hầm | `AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md` |
| 02 | 013-025 | Thoát nạn tầng 1-12; phân phần báo cháy | `AVuong_PCCC_Ghi_nhan_phan02_trang013-025.md` |
| 03 | 026-039 | BC-01-14, mặt bằng báo cháy hầm-tum | `AVuong_PCCC_Ghi_nhan_phan03_trang026-039.md` |
| 04 | 040-052 | BC-15-18; nguyên lý/lắp báo cháy, loa, phòng trực; CC-01-08 nước hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan04_trang040-052.md` |
| 05 | 053-068 | CC-09-20, nước T8-tum/nguyên lý/chi tiết, thang chữa cháy; CCK-01-03 | `AVuong_PCCC_Ghi_nhan_phan05_trang053-068.md` |
| 06 | 069-091 | CCK-04-17, khí T3-tum/bảng tính/nguyên lý/thuyết minh; EX-01-08 hầm-T7 | `AVuong_PCCC_Ghi_nhan_phan06_trang069-091.md` |
| 07 | 092-115 | EX-09-16, EXIT T8-tum/nguyên lý/lắp; HK-01-15 tạo áp-hút khói hầm-mái | Tệp hiện tại |

Đã đọc liên tục đến **trang tổng 115**. Chuỗi EXIT đã có **EX-01-16**; chuỗi mặt bằng tạo áp, hút khói đã có **HK-01-15**. Phần 07 chưa có tờ nguyên lý trục/điều khiển/chi tiết HK sau HK-15, nên chưa kết luận đã đủ toàn bộ hồ sơ PCCC hoặc tự suy nội dung chưa được cung cấp. Mô hình V16 chưa thay đổi trong lần ghi nhận này.
