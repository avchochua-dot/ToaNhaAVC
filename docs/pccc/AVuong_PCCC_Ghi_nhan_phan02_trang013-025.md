# A Vương - Ghi nhận hồ sơ PCCC, phần 02: trang 013-025

Ngày đọc: 26/11/2026. Mục đích: nối tiếp kiến thức PCCC của phần 01 để chuẩn bị tích hợp vào mô hình trụ sở A Vương trên nền V16. **Lượt này đọc hồ sơ và lập dữ liệu đối chiếu; chưa sửa code hoặc dựng hệ PCCC.**

Nguồn: **8. QUYỂN 2.8 - PCCC_phan02_trang013-025(1).pdf**, gồm 13 trang scan, 82.772.594 byte. Không có lớp văn bản trích xuất. Đã xem toàn bộ 13 trang, phóng lớn 12 mặt bằng, 12 bảng tính, các ghi chú và khung tên. SHA-256: `09d5f42489beeebca6bcb67f7d084a47104d2a9c5740dbc4c791bac5fbc05d1b`.

Các thông số dưới đây là **giá trị ghi trong hồ sơ**. Các phép cộng được đánh dấu riêng là phép kiểm tra số học khi đọc, không thay cho đo tuyến trên CAD/BIM hoặc thẩm định thiết kế. Từ “ĐẠT” trong các bảng là kết luận in trên bản vẽ, chưa phải kết quả kiểm tra mô hình hiện có.

Tài liệu nối tiếp: **AVuong_PCCC_Ghi_nhan_phan01_trang001-012.md**. Giữ nguyên bản ghi phần 01 và các vấn đề F-RFI-001 đến F-RFI-010; phần này bổ sung, không tự đóng các vấn đề đó.

## 1. Danh mục trang và mã bản vẽ

“Trang bộ hồ sơ” lấy theo tên phần đã tách; “trang PDF” là số trang trong chính tệp này. Không dùng mã TN thay cho số trang.

| Trang PDF | Trang bộ hồ sơ | Mã tờ | Nội dung |
|---:|---:|---|---|
| 1 | 013 | TN-02 | Mặt bằng khoảng cách thoát nạn tầng 1 |
| 2 | 014 | TN-03 | Mặt bằng khoảng cách thoát nạn tầng 2 |
| 3 | 015 | TN-04 | Mặt bằng khoảng cách thoát nạn tầng 3 |
| 4 | 016 | TN-05 | Mặt bằng khoảng cách thoát nạn tầng 4 |
| 5 | 017 | TN-06 | Mặt bằng khoảng cách thoát nạn tầng 5 |
| 6 | 018 | TN-07 | Mặt bằng khoảng cách thoát nạn tầng 6 |
| 7 | 019 | TN-08 | Mặt bằng khoảng cách thoát nạn tầng 7 |
| 8 | 020 | TN-09 | Mặt bằng khoảng cách thoát nạn tầng 8 |
| 9 | 021 | TN-10 | Mặt bằng khoảng cách thoát nạn tầng 9 |
| 10 | 022 | TN-11 | Mặt bằng khoảng cách thoát nạn tầng 10 |
| 11 | 023 | TN-12 | Mặt bằng khoảng cách thoát nạn tầng 11 |
| 12 | 024 | TN-13 | Mặt bằng khoảng cách thoát nạn tầng 12 |
| 13 | 025 | Trang phân chương | **HỆ THỐNG BÁO CHÁY**; chưa có sơ đồ hoặc mặt bằng thiết bị báo cháy trong trang này |

Khung tên TN-02 đến TN-13 đều ghi ngày phát hành **20/5/2025**, giai đoạn **Thiết kế bản vẽ thi công**, hạng mục **Phòng cháy chữa cháy**. Tên trong khung tên là “Mặt bằng thoát nạn tầng ...”, còn tiêu đề dưới hình bổ sung chữ “khoảng cách”. Ô tỷ lệ trong các khung tên đã xem để trống; khi đăng ký bản vẽ vào mô hình phải dùng kích thước trục, không suy tỷ lệ từ độ lớn ảnh scan.

## 2. Hệ trục, cao độ và cấu trúc đường thoát

- Trục ngang **1-2-3-4-5** có các nhịp **5.700 + 2.500 + 5.200 + 10.200 = 23.600 mm**.
- Trục **A-B-C** có các nhịp **11.700 + 10.600 = 22.300 mm**. Đây là khoảng cách hệ trục, không phải diện tích sàn hoặc đường bao hoàn thiện của mọi tầng.
- Tầng 2 trở lên có phần mặt bằng nhô ra phía ngoài trục A; bản vẽ ghi đường chéo tầng **33.659 mm**. Tầng 1 ghi đường chéo **32,47 m**. Không lấy đường chéo này làm chiều dài tuyến thoát.
- Tầng 2 đến tầng 12 có hai cụm thang bộ ở hai bên lõi thang máy. Phía phải lõi có vùng đệm/thang 2, các cửa DC1 và ô kỹ thuật TA; nhiều tờ ghi **P.ĐỆM N3**. Giữ vùng đệm là không gian riêng khi dựng đường đi và kiểm tra thiết bị.
- Các cửa thang máy ghi **CTM-E30**. Không tự đổi thành EI30 hoặc đưa thang máy vào tuyến đi bộ thoát nạn từ những tờ này.
- Tầng 1 có đại sảnh, cửa ra phía trước, phòng vận hành tòa nhà + trực điều khiển chống cháy, hành lang thoát hiểm bên phòng máy phát/bồn dầu. Phải nối đường thoát trong nhà với cao độ ngoài nhà và các lối ra thực tế khi kiểm tra mô hình sau này.

| Tầng | Cao độ ghi trên mặt bằng (m) | Nguồn |
|---|---:|---|
| 1 | +1,500 | TN-02 |
| 2 | +5,700 | TN-03 |
| 3 | +9,000 | TN-04 |
| 4 | +12,300 | TN-05; nhãn sảnh có nét kích thước chồng qua |
| 5 | +15,600 | TN-06 |
| 6 | +18,900 | TN-07 |
| 7 | +22,500 | TN-08 |
| 8 | +25,800 | TN-09 |
| 9 | +29,100 | TN-10 |
| 10 | +32,400 | TN-11 |
| 11 | +35,700 | TN-12 |
| 12 | +39,000 | TN-13 |

Các cốt tầng này phù hợp với chuỗi cao độ đã ghi ở phần 01. Phần 02 không bổ sung mặt bằng mái/tum hoặc giải quyết chênh lệch +44,800 / +44,900 đã nêu ở F-RFI-003.

## 3. Bảng số người và bề rộng cửa/lối ra

Chép theo bảng ở chân từng tờ. **Định mức người thoát nạn đều là 165 người/m**, không phải 165 người trên mỗi tầng. “Yêu cầu theo định mức” và “yêu cầu tối thiểu” là hai cột riêng.

| Tầng | Số người trong bảng | Bề rộng yêu cầu theo định mức (m) | Bề rộng tối thiểu trong bảng (m) | Thông thủy cửa/lối ra thiết kế trong bảng (m) | Đánh giá in trên tờ |
|---|---:|---:|---:|---:|---|
| 1 | 15 | 0,09 | 0,8 | 1,94 | ĐẠT |
| 2 | 45 | 0,27 | 0,8 | 1,94 | ĐẠT |
| 3 | 30 | 0,18 | 0,8 | 1,94 | ĐẠT |
| 4 | 66 | 0,40 | 0,8 | 1,94 | ĐẠT |
| 5 | 66 | 0,40 | 0,8 | 1,94 | ĐẠT |
| 6 | 48 | 0,29 | **1,2** | 1,94 | ĐẠT |
| 7 | 59 | 0,36 | 0,8 | 1,94 | ĐẠT |
| 8 | 55 | 0,33 | 0,8 | 1,94 | ĐẠT |
| 9 | 63 | 0,38 | 0,8 | 1,94 | ĐẠT |
| 10 | 61 | 0,37 | 0,8 | 1,94 | ĐẠT |
| 11 | 52 | 0,32 | 0,8 | 1,94 | ĐẠT |
| 12 | 156 | 0,95 | **1,2** | 1,94 | ĐẠT |

**Cần phân biệt bề rộng tổng hợp với từng cửa:** mặt bằng ghi nhiều cửa DC1 **970 mm**, trong khi cột thiết kế ở bảng đều là **1,94 m**. 1,94 = 2 × 0,97 là quan hệ số học, gợi ý bảng tổng hợp hai lối; chưa có thuyết minh xác nhận cách phân tải cho từng cửa. Không dựng tất cả cửa rộng 1,94 m, cũng không lấy tổng hai cửa để bỏ qua nút thắt tại một cửa cụ thể. Tầng 1 còn ghi cửa chính **2.290 mm**, khác cột tổng hợp 1,94 m. Tầng 6 và tầng 12 cần làm rõ phạm vi yêu cầu tối thiểu 1,2 m so với các cửa DC1 970 mm trên tuyến; chưa kết luận đạt/không đạt độc lập từ phép cộng này.

## 4. Bảng bề rộng hành lang

Giữ riêng ba đại lượng: bề rộng thiết kế nhỏ nhất, phần cửa mở vào hành lang được bảng dùng để tính, và bề rộng hành lang tính toán sau khi trừ. Không coi phần trừ là bề rộng thông thủy cửa hoặc tự áp một hệ số chung cho mọi tầng.

| Tầng | Thiết kế nhỏ nhất (m) | Phần cửa mở vào hành lang trong bảng (m) | Hành lang tính toán (m) | Tối thiểu trong bảng (m) | Đánh giá in trên tờ |
|---|---:|---:|---:|---:|---|
| 1 | 2,5 | 0,70 | 1,80 | 1 | ĐẠT |
| 2 | 2,4 | 0,33 | 2,07 | 1 | ĐẠT |
| 3 | 2,4 | 0,66 | 1,74 | 1 | ĐẠT |
| 4 | 2,4 | 0,72 | 1,68 | 1 | ĐẠT |
| 5 | 2,4 | 0,72 | 1,68 | 1 | ĐẠT |
| 6 | 2,4 | 0,38 | 2,02 | 1 | ĐẠT |
| 7 | 2,4 | 0,33 | 2,07 | 1 | ĐẠT |
| 8 | 2,4 | 0,33 | 2,07 | 1 | ĐẠT |
| 9 | 2,4 | 0,33 | 2,07 | 1 | ĐẠT |
| 10 | 2,4 | 0,32 | 2,08 | 1 | ĐẠT |
| 11 | 2,4 | 0,32 | 2,08 | 1 | ĐẠT |
| 12 | 2,5 | 0,32 | 2,18 | 1 | ĐẠT |

Kiểm số học: các hàng đều khớp phép lấy bề rộng thiết kế trừ cột cửa mở. Đây chưa phải xác nhận vị trí mọi cánh cửa, hộp kỹ thuật, tủ hoặc thiết bị đang dựng không chiếm đường đi. Trong mô hình phải kiểm cả trạng thái mở cửa và không gian đi bộ tại từng vị trí.

## 5. Bảng diện tích đường thoát, mật độ và khoảng cách

**Diện tích đường thoát nạn** trong bảng không phải tổng diện tích sàn tầng. Mật độ là giá trị ghi nguồn, không phải mật độ phân bố đều cần áp cho mọi phòng.

| Tầng | Diện tích đường thoát (m²) | Mật độ trong bảng (người/m²) | Khoảng cách tối đa trong bảng (m) | Khoảng cách thiết kế trong bảng (m) | Đánh giá in trên tờ |
|---|---:|---:|---:|---:|---|
| 1 | 157,3 | 0,10 | **60** | 23,3 | ĐẠT |
| 2 | 85 | 0,53 | 30 | 20 | ĐẠT |
| 3 | 85 | 0,35 | 30 | 20,4 | ĐẠT |
| 4 | 85 | 0,78 | 30 | 21 | ĐẠT |
| 5 | 85 | 0,78 | 30 | 21,3 | ĐẠT |
| 6 | 85 | 0,56 | 30 | 20,8 | ĐẠT |
| 7 | 109 | 0,54 | 30 | 20,7 | ĐẠT |
| 8 | 109 | 0,50 | 30 | 18,5 | ĐẠT |
| 9 | 109 | 0,58 | 30 | 20 | ĐẠT |
| 10 | 104 | 0,59 | 30 | 20,7 | ĐẠT |
| 11 | 109 | 0,48 | 30 | 22 | ĐẠT |
| 12 | 137 | 1,14 | 30 | 24,3 | ĐẠT |

Không áp 60 m của tầng 1 cho các tầng trên hoặc cho tầng hầm. Phần 01 TN-01 dùng giới hạn 20 m cho hầm theo tham chiếu khác; giữ dữ liệu theo từng loại không gian và nguồn, không làm thành một ngưỡng chung của tòa nhà.

## 6. Ghi nhận từng tầng và kiểm số người

Các phép cộng dưới đây dùng **nhãn người trên mặt bằng**, không đếm biểu tượng ghế để tự thay số thiết kế. Tổng khớp chưa chứng minh đã bao phủ mọi phòng hoặc mọi trường hợp sử dụng đồng thời.

| Tầng / tờ | Công năng và nhãn số người đọc được | Quan hệ với bảng tổng hợp |
|---|---|---|
| 1 / TN-02 | Khu bàn đại sảnh 3; khánh tiết 10; phòng vận hành tòa nhà + trực điều khiển chống cháy 2 | 3 + 10 + 2 = **15**, khớp bảng |
| 2 / TN-03 | Truyền thống 6; đào tạo 25; y tế 2; Đảng đoàn 14; còn có phòng máy chủ | Các nhãn đã ghi người cộng **47**, trong khi bảng là **45**. Chưa rõ giả thiết sử dụng đồng thời/phạm vi tính |
| 3 / TN-04 | Thí nghiệm thiết bị điện tối đa 10; dự phòng các dự án tương lai tối đa 10; thư viện tối đa 10 | Tổng tối đa ba nhóm **30**, khớp bảng |
| 4 / TN-05 | Nghỉ nhân viên có nhãn 10; sinh hoạt chung 1: 17; sinh hoạt chung 2: 17; sinh hoạt chung 3: 22 | 10 + 17 + 17 + 22 = **66**; chưa có bảng phân bổ từng buồng nghỉ nhỏ |
| 5 / TN-06 | Các nhóm nhãn tương tự tầng 4: 10, 17, 17, 22 | Tổng **66**, khớp bảng; cửa/vách các buồng nghỉ có khác tầng 4, không sao chép nguyên tuyến |
| 6 / TN-07 | Ăn uống tại chỗ của cantin 48; còn cantin pha chế, phòng nghỉ nhân viên cantin, không gian tập thể thao giữa giờ | Bảng **48** trùng nhãn khu ăn uống; chưa thấy tách tải người của các khu còn lại hoặc giả thiết không đồng thời |
| 7 / TN-08 | Hành chính và lao động 18; kế hoạch và vật tư 15; họp 26; còn các phòng trưởng phòng/bộ phận LĐTL | Ba nhãn cộng **59**, khớp bảng; các phòng còn lại chưa ghi số người riêng |
| 8 / TN-09 | PX sửa chữa 14; tổ trưởng điện 6; PX vận hành 12; kỹ thuật và an toàn 14; trưởng phòng 3: 1; tổ TBTĐ và ĐVKT 8 | 14 + 6 + 12 + 14 + 1 + 8 = **55**, khớp bảng; có phòng máy chủ |
| 9 / TN-10 | Thủ quỹ 1; kế toán trưởng 7; tài chính kế toán 23; xây dựng và QLDA 23; thành viên BKS 2; trưởng phòng BKS 7 | Tổng **63**, khớp bảng |
| 10 / TN-11 | Phó TGĐ1: 10; Phó TGĐ2: 10; TGĐ: 14; họp 27; có phòng nghỉ/WC riêng | Tổng **61**, khớp bảng; không cộng thêm người cho phòng nghỉ khi chưa có giả thiết nguồn |
| 11 / TN-12 | Chủ tịch HĐQT và ba phòng HĐQT, mỗi phòng 10; thư ký 1; họp 11; có phòng nghỉ/WC riêng | 4 × 10 + 1 + 11 = **52**, khớp bảng |
| 12 / TN-13 | Hội nghị **144**; khách **12**; còn phòng phục vụ/hậu cần | 144 + 12 = **156**, khớp bảng; không dùng 156 làm số ghế hội nghị |

**Tầng 12 cần lưu riêng ba trường:** số người hội nghị 144, số người phòng khách 12, tải người theo bảng tầng 156. Không dùng tên phòng hoặc số biểu tượng ghế của một bản kiến trúc khác để ghi đè dữ liệu này khi chưa thống nhất phiên bản.

## 7. Tuyến bất lợi và nhãn chiều dài trên mặt bằng

Mũi tên đậm chỉ đường đi; đường kích thước, đường chéo tầng và đường dẫn chú thích là các loại khác. Các chuỗi dưới đây ghi các đoạn có nhãn theo hướng mũi tên từ điểm bất lợi đến cửa. Một số đoạn ngắn qua cửa/chuyển hướng không có nhãn riêng, vì vậy **tổng nhãn không mặc nhiên bằng toàn bộ tuyến**. Khi dựng cần truy vết đủ đường đi qua đúng cửa và vùng đệm, tránh cắt qua vách, bàn hoặc hàng ghế.

| Tầng / tờ | Điểm bất lợi và các nhãn đoạn (m) | Tổng số học của các nhãn đã liệt kê (m) | Đối chiếu với bảng |
|---|---|---:|---|
| 1 / TN-02 | Góc phòng khánh tiết; **4,35 + 19,66**, qua khánh tiết và đại sảnh tới cửa phía trước | **24,01** | Bảng **23,3**; cần xác định lại hai đầu đo và phiên bản số liệu |
| 2 / TN-03 | Góc phòng đào tạo; **8,55 + 3,19 + 3,42 + 1,51 + 3,33**, tới cửa vùng đệm thang 2 | **20,00** | Khớp **20** trong bảng |
| 3 / TN-04 | Góc thư viện; **8,72 + 1,51 + 1,54 + 8,14**, rồi chuyển vào cửa vùng đệm | **19,91** | Bảng **20,4**; còn đoạn nối/chuyển hướng vào cửa chưa tách số |
| 4 / TN-05 | Góc buồng nghỉ phía phải; **4,77 + 7,69 + 5,74 + 3,16** | **21,36** | Chú thích điểm và bảng ghi **21**; cần đối chiếu cách làm tròn/đầu đo |
| 5 / TN-06 | Góc buồng nghỉ phía phải; **4,77 + 7,69 + 5,74 + 3,16** | **21,36** | Chú thích điểm và bảng ghi **21,3**; giữ nguyên cả hai dữ liệu |
| 6 / TN-07 | Góc cantin pha chế; **6,96 + 5,18 + 3,51 + 5,23** | **20,88** | Bảng **20,8**; kiểm đầu đo và cách làm tròn |
| 7 / TN-08 | Góc phòng kế hoạch và vật tư; **4,77 + 4,20 + 5,74 + 6,15** | **20,86** | Bảng **20,7**; cần khớp lại chuỗi tuyến |
| 8 / TN-09 | Góc phòng trưởng phòng 3, qua kỹ thuật và an toàn; các nhãn **10,47 + 6,81** | **17,28**, chưa gồm mọi đoạn | Bảng **18,5**; có đoạn ngang đầu tuyến và chuyển hướng không ghi chiều dài riêng |
| 9 / TN-10 | Góc phòng xây dựng & QLDA; **4,19 + 9,04 + 6,72** | **19,95** | Gần giá trị **20** theo độ chính xác ghi bảng |
| 10 / TN-11 | Góc phòng nghỉ TGĐ, qua phòng TGĐ; **3,70 + 10,47 + 6,55** | **20,72** | Gần giá trị **20,7** theo độ chính xác ghi bảng |
| 11 / TN-12 | Góc phòng nghỉ HĐQT3; **2,72 + 1,61 + 8,16 + 9,55** | **22,04** | Gần giá trị **22** theo độ chính xác ghi bảng |
| 12 / TN-13 | Góc cuối hội nghị, đi men cuối hàng ghế và lối biên tới cửa DC8 bên cụm thang 2; nhãn **8,19 + 7,27** | **15,46**, tới vùng cửa theo hai nhãn chính | Bảng **24,3**; chưa thấy chuỗi kích thước giải thích đủ giá trị này. Giữ nguyên và chờ truy vết tuyến thiết kế |

TN-05 và TN-06 còn có điểm bất lợi thứ hai ở **phòng sinh hoạt chung 3**, ghi cách lối ra gần nhất **18,3 m**. Nhãn đoạn của tuyến này là **3,80 + 8,95 + 1,45 + 1,00 + 3,16 = 18,36 m**. Không thay tuyến chính 21/21,3 m bằng tuyến phụ 18,3 m.

TN-13 còn có kích thước **25.791 mm** đặt theo đường chéo khu hội nghị và **11.530 mm** theo phần chiều sâu phía trên. Chúng không phải hai đoạn tiếp theo của mũi tên 8,19 + 7,27; không cộng vào đường thoát để cố khớp 24,3 m. Khoảng **1 m** cạnh hàng ghế/cửa DC8 cũng là một kích thước lối đi cục bộ, không thay cho chiều dài toàn tuyến.

**Điểm dừng đo:** ở các tầng trên, tuyến thường kết thúc tại cửa vào vùng đệm/thang, không phải toàn quãng xuống đất. Nếu làm mô phỏng sơ tán toàn nhà, phải bổ sung đoạn trong vùng đệm, thang, chiếu nghỉ, tầng 1 và ra ngoài; không dùng các con số này làm tổng quãng đi từ tầng đó tới sân.

## 8. Hai lối ra và vùng thông thoáng lối vào trên cao

### 8.1. Ghi chú phân tán lối ra

Các tờ TN-02 đến TN-13 đều nêu tầng có hai lối ra thoát nạn bố trí phân tán, nhà có sprinkler và khoảng cách giữa hai lối ra lớn hơn hoặc bằng **1/3 đường chéo tầng**, dẫn điều 3.2.8 của QCVN 06:2022/Sửa đổi 1:2023. Đây là ghi chú của hồ sơ, không phải kết quả xác nhận mạng sprinkler đã được dựng hoặc mọi điều kiện áp dụng đã được kiểm.

| Tờ | Kích thước phân tán ghi trên mặt bằng | Đường chéo ghi trên mặt bằng | 1/3 đường chéo - chỉ kiểm số học |
|---|---:|---:|---:|
| TN-02, tầng 1 | **14,07 m** | **32,47 m** | Khoảng 10,823 m |
| TN-03 đến TN-13, tầng 2-12 | **12.570 mm = 12,570 m** | **33.659 mm = 33,659 m** | Khoảng 11,220 m |

Các con số phân tán lớn hơn 1/3 con số đường chéo theo phép tính trên. Tuy nhiên cần kiểm đúng cửa nào, hai đầu đoạn đo và đường bao nào trong mô hình, không chỉ so sánh số rồi đánh dấu toàn bộ kiến trúc đạt.

### 8.2. Vùng lối vào trên cao

Trên **11 mặt bằng tầng 2-12**, mỗi tờ có chú thích **“Vùng đảm bảo thông thoáng của lối vào trên cao”** ở đầu phải sảnh/hành lang, gần trục **5-B**. Cạnh vùng này có kích thước **1.000 mm**. Đây là vị trí cần giữ thông thoáng khi phối hợp tủ, nội thất và MEP.

Kết hợp phần 01 MBTT-05: chi tiết lối vào trên cao điển hình rộng × cao **1.300 × 1.300 mm**, vùng thông thoáng **1 m**, có dấu nhận biết. Kích thước 1.000 mm của vùng trên mặt bằng và 1.300 mm của ô cửa là **hai đối tượng khác nhau**. Các callout phần 02 giúp định vị trên mặt bằng nhưng chưa thay cho đối chiếu mọi ô cửa trên mặt đứng hoặc chốt tổng số ô toàn nhà. Lối này dùng cho tiếp cận chữa cháy, không tự đổi thành cửa thoát ra ngoài cho người ở tầng cao.

## 9. Ghi chú vật liệu, vật dụng và các tham chiếu của hồ sơ

Các ghi chú chung lặp lại ở 12 tờ:

1. Đường thoát có sàn bê tông cốt thép, tường gạch xây bao che; ghi cấp nguy hiểm cháy vật liệu của gian phòng và đường thoát **CV0**.
2. Phần hoàn thiện gian phòng/đường thoát được mô tả bằng sàn bê tông cốt thép và tường gạch xây. Cần đối chiếu lớp hoàn thiện thực tế ở bộ kiến trúc, không coi màu hoặc vật liệu hiển thị của mô hình là bằng chứng CV0.
3. Vật dụng, thiết bị tạm như bàn ghế, kệ, máy móc có quy mô vừa/nhỏ, cao **không quá 2 m** theo ghi chú.
4. Đường thoát không bị **giật cấp**, bảo đảm thuận tiện cho người thoát nạn. Cần kiểm cả chuyển tiếp cốt, ngưỡng cửa và các vật cản thực tế.

Các bảng dẫn **QCVN 06:2022 và Sửa đổi 1:2023**: điều G.2.1.1 cho định mức người; điều 3.2.9 cho bề rộng tối thiểu cửa/lối ra; điều 3.3.5 cho cửa mở vào hành lang; điều 3.3.6 cho hành lang; Bảng G.2a cho khoảng cách. Đây là danh mục tham chiếu in trong nguồn, **chưa tra cứu hiệu lực pháp lý hiện tại hoặc đánh giá đầy đủ điều kiện áp dụng**. Khác biệt tham chiếu với MBTT-03 đã nêu ở phần 01 vẫn để mở.

## 10. Các điểm cần đối chiếu trước khi đưa vào code

Đánh số tiếp theo phần 01. “Cần đối chiếu” ở đây là trạng thái dữ liệu, không tự kết luận thiết kế sai.

| Mã | Nội dung | Chứng cứ và việc cần xử lý |
|---|---|---|
| F-RFI-011 | Số người tầng 2 không trùng giữa nhãn phòng và bảng | TN-03: 6 + 25 + 2 + 14 = **47**, bảng **45**. Cần xác nhận phạm vi tải người/giả thiết đồng thời; chưa tự sửa thành 47 |
| F-RFI-012 | Tổng chiều dài tầng 1 chưa khớp | TN-02: nhãn **4,35 + 19,66 = 24,01 m**, bảng **23,3 m**. Truy vết đầu/cuối đo trên bản gốc |
| F-RFI-013 | Tuyến hội nghị tầng 12 chưa giải thích đủ số tổng | TN-13: hai nhãn chính **8,19 + 7,27 = 15,46 m**, bảng **24,3 m**. Cần xác định đầy đủ tuyến, điểm dừng và trường hợp bất lợi; không lấy đường chéo 25.791 mm để bù |
| F-RFI-014 | Cột cửa thiết kế 1,94 m cần phân rã từng lối | TN-02 đến TN-13: bảng **1,94 m**, nhiều cửa DC1 **970 mm**; tầng 1 còn cửa chính **2.290 mm**. Xác nhận hai cửa nào, tải phân bổ và thông thủy từng cửa |
| F-RFI-015 | Yêu cầu 1,2 m ở tầng 6 và 12 cần rõ phạm vi | TN-07/TN-13: cột tối thiểu **1,2 m**, mặt bằng có DC1 **970 mm**. Không dùng tổng 1,94 m để tự bỏ qua việc kiểm từng nút thắt |
| F-RFI-016 | Các nhãn đoạn và giá trị tổng còn cần truy vết | TN-04 đến TN-09: có đoạn nối không ghi số và chênh lệch độ chính xác/làm tròn. Giữ riêng chiều dài bảng, nhãn đoạn, tổng nhãn và chiều dài đo mô hình |
| F-RFI-017 | Chưa có tải người riêng/giả thiết đồng thời cho mọi không gian | Đặc biệt tầng 6: bảng 48 trùng khu ăn uống nhưng còn pha chế/nghỉ/thể thao; tầng 7 có phòng lãnh đạo chưa ghi người riêng. Không suy người bằng 0 cho phòng không có nhãn |
| F-RFI-018 | Cần nối đường thoát tới ngoài nhà và kiểm mọi đoạn | Phần này chủ yếu là đường trên tầng đến cửa thang/đệm. Bổ sung cầu thang, cửa tầng 1, đường ra sân, cốt +1,500/ngoài nhà và các điểm chuyển tiếp |

Tiếp tục theo dõi các vấn đề phần 01:

- **F-RFI-005:** đã có thêm mã DC8, DC14 và nhiều DC1/DC3 nhưng chưa có lịch cửa/cấu tạo đầy đủ; chưa gán tự động EI hoặc cơ cấu tự đóng từ mã.
- **F-RFI-006:** đã có callout vùng thông thoáng tại đầu phải hành lang tầng 2-12. Vẫn cần đối chiếu mặt đứng, cửa thực tế và mốc cao độ; chưa chốt tổng số ô tiếp cận toàn nhà.
- **F-RFI-008/F-RFI-009:** phần 02 chưa cung cấp nguyên lý/lưu lượng tạo áp-hút khói, mạng chữa cháy hoặc báo cháy. Trang 025 chỉ là phân chương báo cháy.
- Các vấn đề cốt hầm, cốt mái, chiều cao PCCC, tải xe và phiên bản QCVN ở phần 01 chưa được giải quyết trong phần này.

## 11. Dữ liệu cần giữ cho bước tích hợp BIM sau này

1. Mỗi tầng lưu riêng mã tờ, trang nguồn, cốt, công năng, tải người theo bảng và nhãn phòng. Có trạng thái “cần đối chiếu” khi dữ liệu chưa thống nhất.
2. Lưu riêng **chiều dài theo bảng**, **các nhãn đoạn**, **chiều dài đo từ mô hình** và **điểm dừng đo**. Không ghi đè số nguồn bằng tổng nhãn hoặc số đo hình ảnh.
3. Dựng đường đi có kết nối qua cửa, vùng đệm và thang; kiểm khoảng trống thực tế, nội thất và trạng thái cánh cửa. Khi kiểm sơ tán toàn nhà phải nối đến khu vực ngoài nhà theo hồ sơ.
4. Bề rộng từng cửa, hành lang hình học, phần chiếm chỗ khi mở cửa và tổng bề rộng lối ra là các trường khác nhau. Giữ các nút thắt và phân tải theo tuyến.
5. Dựng vùng giữ thoáng lối vào trên cao thành đối tượng kiểm tra không gian; quét đồng thời với kiến trúc, kết cấu, điện/máng cáp, nước, HVAC và nội thất. Không ẩn lớp để coi như hết xung đột.
6. Chức năng báo cháy, bơm chữa cháy, sprinkler, họng nước, bình/khí và liên động quạt chỉ được lập số lượng, tuyến, kết nối từ những phần thiết kế tương ứng khi đọc được. Giữ độc lập với mạng nước sinh hoạt và quạt HVAC đã dựng.

**Trạng thái sau lượt đọc:** hồ sơ PCCC đã được ghi nhận liên tục từ trang 001 đến 025, gồm thông tin chung và mặt bằng thoát nạn hầm đến tầng 12. Chương báo cháy mới có trang tiêu đề; chưa coi là đã có đủ dữ liệu thiết bị báo cháy hoặc đủ toàn bộ hồ sơ PCCC.
