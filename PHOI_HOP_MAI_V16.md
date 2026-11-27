# A Vương – Sửa phối hợp bồn nước và dàn nóng mái V16

Ngày 20/11/2026. Kế thừa toàn bộ bộ V15; sửa lỗi giao chồng thiết bị trên mái mà người dùng phát hiện trong các ảnh mô hình.

## Kết luận kiểm tra

Có lỗi định vị trong mô hình V15. Cụm **ODU-T5+6** đặt tại vùng bồn nước số 2. Bao kiểm tra của cụm **ODU-T1+2** cũng sát / giao mép bao bồn số 2. Mặt bằng cấp nước **W16 – P-1008** giữ bồn về phía bắc vùng mái tum, còn **H44 – H-1008B** đặt dãy dàn nóng về phía nam. V15 chưa phối hợp hai vùng này khi dựng HVAC.

Phép kiểm trước đó chủ yếu kiểm HVAC với kết cấu theo tầng. Các thân bồn và bơm mái là hình minh họa bị đặt `clashEligible=false`, nên chưa tham gia phép quét bao thiết bị thông thường. Việc kiểm một hệ riêng lẻ đã không bắt được lỗi người dùng chỉ ra.

## Đã sửa trong V16

- Giữ vị trí và hình inox sáng của hai bồn theo W16: tâm X/Z là **5,30/14,70 m** và **5,30/16,70 m**, mốc chân biểu diễn +44,90 m.
- Sửa vùng đặt các tổ hợp dàn nóng theo trục 1–4/B–C của H-1008B. Tâm ODU-T5+6 từ **X=4,80; Z=16,50 m** chuyển về **X=4,50; Z=18,40 m**. Đồng thời rà lại các tổ hợp còn lại và hình bao để tách vùng nước / vùng điều hòa.
- Các hình bao tổ hợp, cách chia mặt và số quạt vẫn là hình biểu diễn từ scan; không coi là kích thước hoặc số module hãng đã được chọn. Giữ nguyên 9 nhóm ODU và công suất lạnh của từng nhóm.
- Đi lại 14 tuyến gas trên mái về các trục của 7 nhóm VRF. Tuyến tránh hình thân bồn, bơm và dàn nóng trong không gian đã dựng; đầu nối và mạng phục vụ từng dàn lạnh vẫn liên tục. Hai hệ máy chủ độc lập T2 / T8 vẫn được giữ.
- Sửa **hai nhánh D50 W13-ROOF-CW-B-LOW / HIGH** vốn cắt ngang ODU-T1+2 và ODU-T3+4. Đoạn trung gian vòng qua các khoảng giữa cụm máy; **giữ nguyên điểm đầu, điểm cuối, đường kính và cao độ +45,110 m của đoạn ngang**. Hai nhánh là đoạn số hóa cần phối hợp, chưa phải shop drawing đã phê duyệt.
- Đưa bao thân hai bồn, hai bơm tăng áp và bình áp mái vào kiểm tra sơ bộ. Không còn bỏ qua các thân này chỉ vì là hình minh họa.
- Thêm nút **Mái · nước + điều hòa** trong các nhóm Phối hợp, Cấp thoát nước và Điều hòa. Các nút Bồn / thoát mái và Dàn nóng mái cũng mở góc xem phối hợp này.
- Thêm nút **Kiểm tra phối hợp mái**: kiểm đồng thời hai hệ, không phụ thuộc lớp đang ẩn. Khi xem mặt bằng / mặt đứng từ góc mái, tâm quan sát được giữ đúng vùng thiết bị.
- Giữ nút PNG trên thanh trên cùng, các thiết bị vệ sinh và nhánh cấp âm tường của V14/V15.

## Kết quả kiểm tra bản phát hành

| Phạm vi | Kết quả |
|---|---|
| Thân và bệ của 14 thiết bị / tổ hợp mái | Không thấy cặp bao hình chồng nhau sau sửa |
| Tuyến của hệ nước với thiết bị HVAC và ngược lại | Không thấy cặp giao bao trong các phần hình học được kiểm |
| Hai nhánh CW sửa tuyến | Bốn kiểm tra điểm đầu / cuối khớp tọa độ; giữ D ngoài và cao độ |
| Mạng gas 96 dàn lạnh | Mỗi dàn lạnh vẫn đến đúng một nhóm ODU, không nối chéo nhóm |
| 1.644 quan hệ đầu nối HVAC khai báo | Không thấy khe hở vượt 0,01 mm |
| 20 máy treo tường / 40 nhánh gas âm | Có tường đỡ và đoạn xuống nằm trong tường như V15 |
| Các lớp bị ẩn / chế độ tách tầng | Không làm mất hoặc tạo giả kết quả kiểm tra mái |
| Dữ liệu MEP cũ | 2.858 phần tử ngoài HVAC giữ nguyên sau chuẩn hóa, ngoài 5 cờ tham gia quét; 2 nhánh nước có sửa đường đi được kiểm riêng |
| Giao diện Chrome | Đã mở phối hợp mái, xem phối cảnh / mặt bằng và chạy bảng kiểm 14 thiết bị, 0 cặp bao thân chồng, 0 cặp tuyến–thiết bị |

Mã kiểm tra ở `tests/check-roof.cjs`, `tests/check-hvac.cjs`. Kết quả ở `checks/roof-v16.json`, `checks/roof-legacy-preserved.json` và `checks/check-result.json`. Kiểm tự động dùng Node/DOM và hình học của chính ứng dụng; kiểm trực quan bổ sung trên Chrome. Môi trường Chrome không tạo được WebGL context nên ứng dụng hiển thị qua bộ vẽ CPU dự phòng; chưa đánh giá hiệu năng GPU.

Phép kiểm là **bao AABB của thân / bệ và từng phần tuyến**. Không phải kiểm giao khối chính xác, không xác nhận khoảng hút / thải nóng, bảo trì, tải trọng bệ, lỗ xuyên hay cỡ module hãng. Khoảng hở bao đo được gần nhất giữa thiết bị nước và HVAC khoảng **0,208 m**; con số này chỉ mô tả mô hình, không phải khoảng bảo trì đạt yêu cầu. Những thông số đó cần chốt theo model thiết bị và bản vẽ phối hợp. Việc chưa định vị 35 quạt 550 m³/h và các khác biệt nguồn trong báo cáo V15 vẫn được giữ.

## Cách cập nhật

1. Nếu đang dùng V15: sao lưu thư mục V15, giải nén **Cap_nhat_V15_len_V16.zip** vào đúng thư mục cũ, ghi đè theo đường dẫn. Giữ nguyên các thư mục ảnh và tệp còn lại.
2. Hoặc giải nén **Tru_so_A_Vuong_3D_V16_GitHub.zip** để có bản đầy đủ, mở `index.html`.
3. Trên trang đang mở, bấm **Ctrl+F5** để hiện V16.
4. Mở **Phối hợp & lựa chọn xem → Mái · nước + điều hòa → Kiểm tra phối hợp mái**. Có thể chọn Mặt bằng để kiểm trực tiếp vùng bồn và các cụm máy.
5. Muốn lưu ảnh hiện tại, bấm **PNG** trên thanh trên cùng.

Gói vá chỉ dùng với thư mục V15 đầy đủ. Ứng dụng vẫn mở ngoại tuyến, không cần npm hoặc máy chủ. Mỗi tệp riêng lẻ nhỏ hơn 25 MiB; khi đưa GitHub hãy đưa nội dung đã giải nén lên đúng cấu trúc.
