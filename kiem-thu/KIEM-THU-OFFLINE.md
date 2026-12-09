# Kiểm thử: web chạy được khi mất mạng

## Tiêu chí nhóm tự đặt

> Sau **một lần mở web khi có mạng**, học sinh ở xã miền núi có thể **mất mạng hoàn toàn** mà vẫn:
> 1. mở được trang chính và trang game,
> 2. thấy bản đồ với đủ 11 ghim địa điểm, những vùng bản đồ đã xem vẫn hiện,
> 3. xem ảnh, đọc tư liệu, nghe thuyết minh của mọi địa điểm,
> 4. làm trắc nghiệm, tìm vị trí, chơi game, được cộng điểm,
> 5. được báo rõ ràng khi một chức năng thật sự cần mạng (bảng xếp hạng online), và điểm tự gửi lên khi có mạng lại.

## Cách làm

| Thành phần | Trước | Sau |
|---|---|---|
| Thư viện bản đồ Leaflet | tải từ unpkg.com | nằm trong `vendor/leaflet/` |
| Phông chữ | tải từ Google Fonts | nằm trong `vendor/fonts/` (chỉ bộ Việt + Latin, ~400 KB) |
| Trang, mã, dữ liệu, ảnh, âm thanh game | tải mỗi lần | service worker (`sw.js`) lưu sẵn trên máy |
| Thuyết minh (11 tệp, ~46 MB) | tải mỗi lần | tự lưu ở nền ngay sau ảnh (bỏ qua nếu máy bật "Tiết kiệm dữ liệu"); nút **Tải thuyết minh** ở mục Thống kê để tải lại phần còn thiếu |
| Ô bản đồ | tải mỗi lần | ô đã xem khi có mạng được lưu (tối đa 3000 ô), ô chưa xem hiện ô xám "Chưa có bản đồ offline" |
| Bảng xếp hạng online | báo lỗi Supabase | báo "Đang mất mạng…", tự gửi điểm khi có mạng lại |

Dung lượng lưu lần đầu khoảng 12 MB (mã + ảnh + âm thanh game), cộng 46 MB thuyết minh.

## Kết quả (Chromium, 09/12/2026)

Chạy tự động bằng `kiem-thu/offline.test.js` trên **2 điều kiện màn hình**: máy tính 1366×800 và điện thoại Pixel 7.
Kịch bản: mở web có mạng → đăng nhập → chờ web tự lưu → **cắt mạng** → tải lại trang và dùng thử mọi chức năng → bật mạng lại.

| # | Kiểm tra | Máy tính | Điện thoại |
|---|---|---|---|
| 1 | Lần đầu có mạng: cài service worker, tự lưu 30 ảnh địa điểm | Đạt | Đạt |
| 2 | Thuyết minh 11/11 tệp tự lưu ở nền, không cần bấm nút | Đạt | Đạt |
| 3 | Không phụ thuộc máy chủ ngoài (trừ ô bản đồ, bảng xếp hạng online) | Đạt | Đạt |
| 4 | Mất mạng: trang chính mở được (≈ 70 ms) | Đạt | Đạt |
| 5 | Mất mạng: thư viện bản đồ có sẵn | Đạt | Đạt |
| 6 | Mất mạng: không hiện hộp báo thiếu tệp | Đạt | Đạt |
| 7 | Mất mạng: phông chữ tiếng Việt đủ 24 kiểu | Đạt | Đạt |
| 8 | Mất mạng: đủ 11 ghim địa điểm | Đạt | Đạt |
| 9 | Mất mạng: ô bản đồ đã xem lấy lại từ bộ nhớ, 0 lần ra mạng | Đạt | Đạt |
| 10 | Mất mạng: ô chưa xem hiện ô xám có chữ, không vỡ trang | Đạt | Đạt |
| 11 | Mất mạng: ảnh địa điểm hiện đủ | Đạt | Đạt |
| 12 | Mất mạng: thuyết minh mp3 phát được | Đạt | Đạt |
| 13 | Mất mạng: tua thuyết minh tới 80% bài | Đạt | Đạt |
| 13b | Mất mạng: bấm ▶ dòng thời gian, thuyết minh tự phát | Đạt | Đạt |
| 14 | Mất mạng: làm được trắc nghiệm | Đạt | Đạt |
| 15 | Mất mạng: bảng xếp hạng online báo rõ lý do | Đạt | Đạt |
| 16 | Mất mạng: trang game mở được, không lỗi | Đạt | Đạt |
| 17 | Mất mạng: hiệu ứng âm thanh + nhạc nền game có sẵn | Đạt | Đạt |
| 18 | Không lỗi JavaScript | Đạt | Đạt |
| 19 | Có mạng lại: web nhận biết | Đạt | Đạt |

**Tổng: 20/20 × 2 điều kiện = 40/40 đạt.**

Ghi chú trung thực: máy kiểm thử không truy cập được máy chủ bản đồ OpenStreetMap, nên ô bản đồ trong bài test là ô giả (1 màu). Cơ chế lưu/lấy ô là thật; nên thử thêm bằng tay trên điện thoại thật (mục dưới).

## Tự thử bằng tay (nên làm trước khi thi)

1. Mở web bằng link GitHub Pages trên điện thoại khi có wifi, đăng nhập, kéo/phóng bản đồ quanh các địa điểm.
2. Vào **📊 Thống kê → Dùng khi mất mạng**, chờ dòng **Thuyết minh: 11/11** (chưa đủ thì bấm **Tải thuyết minh**).
3. Bật **chế độ máy bay**, đóng hẳn trình duyệt, mở lại web: mọi thứ phải chạy như trên.
4. Trên máy tính: Chrome → F12 → tab **Network** → chọn **Offline** → tải lại trang.

## Giới hạn

- Phải mở web **ít nhất một lần khi có mạng** (qua http/https: Live Server, GitHub Pages). Mở thẳng tệp `index.html` (file://) thì trình duyệt không cho dùng service worker.
- Vùng bản đồ **chưa từng xem** khi có mạng sẽ không có khi mất mạng. Nhóm không tải hàng loạt ô bản đồ vì quy định sử dụng máy chủ ô bản đồ của OpenStreetMap không cho phép tải hàng loạt.
- Video YouTube trong phần tư liệu và bảng xếp hạng "Tất cả" vẫn cần mạng.
