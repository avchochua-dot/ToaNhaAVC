# Cập nhật đèn trần và máng điện nhẹ hành lang R — V10

Ngày cập nhật: 18/11/2026. Kế thừa gói V09, đối chiếu 20 ảnh kiến trúc bổ sung, các ảnh kết cấu đã có trong gói, mặt bằng điện E52–E59 và điện nhẹ L8–L13. Đây là cập nhật mô hình phục vụ rà soát; không phải kết luận phê duyệt thiết kế hoặc bản vẽ thi công.

## Những phần đã sửa trong code

- Thay nhóm 18 đèn vuông lặp ở mỗi tầng 1–4 bằng các ký hiệu đèn nhìn rõ trên KT1041–1042: panel 600 × 600, tuýp 1.200 mm, downlight. Giữ tọa độ pixel đã chọn cùng hệ trục hiệu chuẩn trong `js/ceiling-data.js` để đối chiếu lại với ảnh. Tâm đèn vẫn là tọa độ số hóa từ raster, không phải tọa độ CAD chính xác.
- Cốt đèn theo vùng trần: phòng chính tầng 2–4 là 2,700 m; hành lang / sảnh thang 2,500 m; WC 2,400 m. Tầng 1 có các vùng 3,000 m, WC 2,400 m và vùng chiếu nghỉ riêng. Trần hầm bổ sung hai vùng đọc rõ 2,550 / 3,000 m theo KT1040. Không gán trần giả cho toàn bộ bãi xe hoặc phòng kỹ thuật để trống trên bản vẽ trần.
- Đèn âm trần có mặt phát sáng ở mặt trần, thân ở phía trên. Tuýp gắn nổi nằm phía dưới mặt lắp. Đường kính downlight hiện dùng hình bao 114 mm; chưa gán chính xác từng đường kính D114/D138/D180/D220 cho từng mạch. Chiều sâu các bộ đèn là quy ước chờ mã sản phẩm. Không dùng số phần tử đèn làm khối lượng.
- Cốt trần được quy về FFL trong bản dựng này. Nhãn C1/C2/C4 và trị số được đọc từ ảnh; cần xác nhận ghi chú datum cốt trần trước khi chốt cao độ tuyệt đối. Không nhầm chú thích chiều cao lỗ mở so với sàn thô trên KT1033 thành quy định datum cho mọi cốt trần.
- Sửa trục C từ Z = 20,700 thành 22,300 m theo A–B = 11,700 và B–C = 10,600 m. Sửa dầm trục C và mép sàn sơ bộ tương ứng; không kéo giãn đồng loạt toàn bộ vách lõi / thang / lỗ mở.
- Sửa cách tính cốt dầm chính: khung cũ vừa hạ đỉnh dầm xuống dưới FFL 200 mm, vừa dùng chiều cao 450 mm. Khung V10 dùng bao dầm chính cao 400 mm theo các nhãn X3 và dầm chính đọc trên KC028–033, đỉnh tại SSL của sàn phía trên, thấp hơn FFL 50 mm tại các vùng đã đối chiếu. Do vậy đáy bao dầm chính tăng 200 mm so với V09. Mặt bằng và bề rộng khung dầm tổng thể còn khái quát; chưa số hóa riêng mọi mã dầm, dầm chìm, đầu cột hoặc vùng mái dốc. Không đồng nhất toàn bộ cấu kiện thực tế thành tiết diện này.
- Chỉnh vị trí một số phòng / vách phía đông đang sai rõ so với các mặt bằng bổ sung: phòng khánh tiết tầng 1, vùng vận hành / hành lang thoát hiểm / máy phát; vùng phòng phía đông tầng 2–6. Bỏ khối máy phát minh họa kiến trúc bị lặp với thiết bị MEP. Cập nhật tên hội nghị tầng 12 theo 168 người trên KT1016; chưa làm lại đầy đủ số ghế nội thất.
- Giữ nguyên BOT nguồn của các đoạn máng R tầng 1–11. L/C/R là cách code chia đoạn, không phải mã tuyến ghi trên thiết kế. Không tự hạ máng để tạo hình ảnh hết giao nhau.
- Tách nhánh hội nghị tầng 12 theo L13: tuyến sảnh BOT +3,450 m; nhánh hội nghị BOT +3,680 m, cao máng 100 mm nên đỉnh +3,780 m. Không áp BOT +3,450 cho cả đoạn. Co chuyển 230 mm chưa đủ chi tiết được giữ thành một ký hiệu chờ, không dựng nối chéo hoặc tự khoét vách.
- Thêm phân loại “Chạm mặt · chưa có khe hở” cho tiếp xúc mặt giữa MEP và kết cấu. Tùy chọn bật sẵn; không bị bỏ qua bởi dung sai chồng lấn 5 mm. Tiếp xúc cạnh / điểm và đầu nối cùng hệ không được coi thành tiếp xúc mặt loại này. Ngưỡng số học tiếp xúc là 0,01 mm, không phải khoảng hở cho thi công.
- Bổ sung nhóm “V10 · Đèn trần & máng hành lang R”: xem đèn tầng 3, nguồn trần, bảng cốt vùng, bảng BOT–đỉnh máng–đáy dầm và quét nhanh theo tầng / lớp đang chọn. Giữ nút bật / tắt đèn theo tầng hoặc toàn nhà, trong nhà hoặc mặt đứng.
- Giữ riêng ảnh / CSS / JS; bổ sung đủ 20 ảnh mới trong thư mục `images/bo-sung`. Sửa tên một số mục kết cấu trong thư viện đang ghi sai tầng: KC028 thực tế T2–3, KC029 T4–5, KC030 T6–7, KC031 T8–9, KC032 T10–11, KC033 T12–tum.

## Độ hở đứng danh nghĩa của đoạn máng R chính

Đơn vị m so với FFL của tầng đang xem. Các trị số chỉ so phương đứng với bao dầm chính H400 đã cập nhật; không bao gồm toàn bộ hình học thực tế, đầu nối, giá đỡ, dung sai thi công, bảo trì hoặc hệ khác.

| Tầng | BOT R chính | Đỉnh máng | Đáy bao dầm chính | Hở đứng danh nghĩa |
|---|---:|---:|---:|---:|
| 1 | 3,590 | 3,690 | 3,750 | 60 mm |
| 2–5 | 2,550 | 2,650 | 2,850 | 200 mm |
| 6 | 2,850 | 2,950 | 3,150 | 200 mm |
| 7–11 | 2,550 | 2,650 | 2,850 | 200 mm |
| 12, đoạn sảnh | 3,450 | 3,550 | 3,750 | 200 mm, còn phải đối chiếu mái |
| 12, nhánh hội nghị | 3,680 | 3,780 | 3,750 trong khung sơ bộ | Có ứng viên giao dầm 30 mm; cần kiểm tra cục bộ |

Các phần chuyển BOT khác vẫn giữ riêng: T6 giữa sảnh +2,680; T12 giữa sảnh +3,120; trunking T10 có +2,400 và +2,375. Chưa có chi tiết thì không nối bằng co tự chọn.

## Kết quả kiểm tra cục bộ đã chạy

Đã chạy tính toán hình học bằng Three.js và Node, không dùng trình duyệt. Quét AABB từng đoạn tuyến và từng bộ đèn so với dầm, cột, sàn, vách, tường và thang đã nạp. Gồm các sàn phía trên trong mô hình đã nạp. Tính cả tiếp xúc mặt, không có ngưỡng rà gần 50 mm. Không nạp toàn bộ bổ trụ mặt dựng và công trình tiếp cận V04 trong bài kiểm tra cục bộ này; kết quả không đại diện toàn mô hình hay mọi hệ kỹ thuật.

Phạm vi thống kê: đèn trong nhà, đoạn ELV-H-…-R và nhánh ELV-H-12-HALL. Một cặp có thể là giao của hai bao hình sơ bộ hoặc một tiếp xúc, không phải một lỗi thiết kế đã được xác nhận.

| Tầng | Số cặp cần đối chiếu trong phạm vi trên | Hiện trạng |
|---|---:|---|
| Hầm | 0 | Vị trí đèn bãi xe vẫn minh họa; không suy ra đã kiểm đủ |
| 1 | 0 | Đèn đã cập nhật theo RCP; máng R dùng BOT nguồn |
| 2 | 0 | Đèn đã cập nhật theo RCP |
| 3 | 0 | Đèn đã cập nhật theo RCP |
| 4 | 0 | Đèn đã cập nhật theo RCP |
| 5 | 8 | Bốn đèn kế thừa giao các vách phòng; cần RCP riêng |
| 6 | 1 | Một đèn kế thừa giao đoạn ELV-H-6-C; cần RCP riêng |
| 7–11 | 0 | Đèn vẫn kế thừa; số 0 không xác nhận đúng bố trí / cao độ |
| 12 | 6 | Hai đèn kế thừa và các đoạn máng R / hội nghị giao vách hoặc bao dầm |
| Tum | 0 | Đèn còn minh họa, chưa có RCP riêng |

Dữ liệu chi tiết nằm trong `DOI_CHIEU_HINH_HOC_V10.json`. Bật “Phối hợp tất cả hệ” và quét trên web sẽ có phạm vi rộng hơn, nên tổng số kết quả có thể khác bảng này. Các hệ thống đang ở trạng thái sơ bộ khác không được tự coi đã kiểm tra xong.

Các kiểm tra code đã đạt: cú pháp toàn bộ JS, liên kết tệp nguồn / ảnh / CSS, mã thiết bị không trùng, 325 ký hiệu đèn mới có cốt / nguồn / vị trí số hóa, không còn nhóm đèn 450 mm lặp trên T1–4, đúng BOT và chiều cao máng, phân nhánh T12, cốt đỉnh–đáy dầm, trục C, phân loại tiếp xúc và bật / tắt đèn theo phạm vi. Con số 325 là số ký hiệu được chọn để dựng, không phải khối lượng thiết kế. Trình duyệt chưa được kiểm thử lại ở lượt này do phiên kiểm tra bị chặn; không dùng kết quả UI của bản trước làm bằng chứng cho V10.

## Chỉ cần bổ sung phần còn thiếu

1. Mặt bằng trần tầng 5–12 và tum, thấy rõ nhãn loại trần / cao độ và ký hiệu đèn. Kiến trúc / nội thất các tầng này đã nhận, không cần gửi lại.
2. Ghi chú datum của nhãn cao độ trần nếu có, để xác nhận quy về FFL hay SSL.
3. Phóng rõ chi tiết phối hợp nhánh máng T12 qua vách hội nghị, co từ +3,450 sang +3,680 và mặt cắt mái / dầm tại vị trí đó. Các mặt bằng KC028–033 đã được sử dụng, không cần gửi lại nguyên bộ.
4. Vị trí lỗ chừa MEP, các co / nhánh có BOT riêng và mã sản phẩm bộ đèn để chốt chiều sâu thật. Không tự cắt / khoét kết cấu từ một ảnh phối cảnh.

## Cách mở gói cập nhật

Giải nén toàn bộ gói ZIP. Giữ `index.html` ngang hàng với `js`, `css`, `images` rồi mở `index.html`, hoặc thay các tệp đã giải nén trên GitHub. Mở riêng HTML trong thư mục tạm của ZIP sẽ thiếu ảnh / CSS / JS. Không tải nguyên ZIP lên rồi mong GitHub Pages tự giải nén. Gói vẫn dùng JavaScript classic và ảnh tách riêng, không yêu cầu npm để sử dụng.
