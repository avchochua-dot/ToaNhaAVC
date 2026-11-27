# Kiểm tra V16

Mở `index.html` trực tiếp để dùng ứng dụng. Node.js và `@napi-rs/canvas` chỉ cần nếu chạy lại kiểm tra.

```sh
node tests/check-hvac.cjs .
node tests/check-roof.cjs .
```

Kiểm HVAC giữ 96 dàn lạnh, 9 nhóm ODU, 48 trang nguồn, mạng gas / đầu nối, 20 máy treo tường và 40 nhánh âm. Kiểm mái kiểm đồng thời nước và HVAC, cả lớp ẩn / tách tầng, và hai nhánh D50 đã sửa. Kết quả ghi vào `checks/`.

So sánh riêng với V15 bằng hai tiến trình:

```sh
node tests/snapshot-legacy.cjs /duong/dan/V15 /tmp/base-v15.json
ROOF_BASELINE=/tmp/base-v15.json node tests/check-roof.cjs .
```

Bản so sánh cho phép sửa đường đi của hai nhánh CW-B trên mái và 5 cờ tham gia quét; các dữ liệu còn lại phải khớp. Không dùng phép băm toàn bộ không đổi của V15 cho V16.

`HVAC_CPU_RENDER=/tmp/roof-views node tests/check-roof.cjs .` tạo ảnh bằng bộ vẽ CPU của ứng dụng. DOM giả lập không xác nhận CSS hay GPU; kiểm Chrome bổ sung được ghi riêng trong `checks/browser-v16.json`.


V17 PCCC: `node tests/check-fire.cjs .` kiểm đầu nối, thông mạng, đủ135trang, số lượng đầu báo, tách19vùngCO₂, giữ metadata5658 phần tửV16, chọn tầng/lớp/cô lập, bắt chọn từng thiết bị trong meshgộp và rà bao mái. Chạy thêm `check-hvac.cjs` và `check-roof.cjs` để kiểm hệ kế thừa. `FIRE_CPU_RENDER=/path` tạo ba hình kiểm tra. Các tệp log không dùng thay chứng cứ JSON đãPASS.
