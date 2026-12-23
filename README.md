# VZLENS Việt Nam — V7.0 · Theme Studio

Bản demo frontend tĩnh, HTML/CSS/JavaScript thuần. Không cần npm, framework hoặc build step. Các tài nguyên nằm trong dự án; không có CDN hoặc web font.

## Chạy giao diện

1. Giải nén ZIP, giữ nguyên cấu trúc thư mục. Mở `index.html` bằng Chrome hoặc Edge để xem giao diện.
2. Để thử quản lý feedback, chạy bằng một HTTP server cục bộ từ thư mục chứa `index.html`:
   ```bash
   python -m http.server 8000
   ```
   Mở `http://localhost:8000/index.html` và `http://localhost:8000/admin-feedback.html` trên cùng trình duyệt. Có thể dùng Live Server trong VS Code thay thế; phải dùng cùng origin (giao thức, tên máy, cổng).
3. `admin-feedback.html` là công cụ demo nội bộ, không có đăng nhập, không phải CMS thật. Chọn nhiều ảnh PNG/JPEG/WebP/GIF/AVIF (tối đa 12 MB mỗi ảnh), tạo bộ ảnh, thêm/xóa ảnh hoặc xóa bộ. Lưu IndexedDB cục bộ. Tải lại trang chủ để thấy thay đổi. Dữ liệu chỉ có trên trình duyệt hiện tại, không đồng bộ giữa máy, không ghi vào thư mục dự án. Nút khôi phục đưa về bộ mẫu. Không triển khai trang admin này công khai như một CMS đã bảo mật.

## Cấu trúc

```
VZLENS-v7/
  index.html                      # Trang chủ
  admin-feedback.html             # Công cụ quản lý feedback thử nghiệm
  assets/
    css/
      base.css                    # Layout và responsive kế thừa V5
      theme.css                   # Design tokens, Aqua Bloom, font hệ thống
      feedback.css                # Gallery, card, lightbox
      admin.css                   # Trang quản lý thử nghiệm
    js/
      main.js                     # Menu, sản phẩm, drawer, tài khoản demo, ngôn ngữ
      search.js                   # Tìm kiếm trực tiếp
      carousel.js                 # Hero autoplay
      feedback-store.js           # Kho ảnh IndexedDB (demo)
      feedback.js                 # Render feedback, xem ảnh, vuốt
      admin-feedback.js           # Tạo bộ ảnh, thêm/xóa ảnh
    images/
      logos/                      # VZLENS, Lens++ mới, HiBou, CHAME, favicon
      banners/                    # Hero
      products/                   # Ảnh sản phẩm
      editorial/                  # Ảnh campaign, journal
      feedback/                   # Ảnh feedback riêng / placeholder
  data/
    assets.js                     # Mapping tên ảnh -> đường dẫn
    products.js                   # Danh mục dữ liệu mẫu
    feedback.js                   # Dữ liệu các bộ feedback (mảng ảnh)
  README.md
```

## Cập nhật feedback mặc định khi bàn giao

Sao chép từng ảnh đã được cho phép sử dụng vào `assets/images/feedback/`. Sửa `data/feedback.js` (không cần chỉnh HTML/CSS). Mỗi bộ có `id`, `title`, `brand`, `demo`, `images` (mảng dài tùy ý). Ví dụ:

```js
window.VZ_FEEDBACK = [
  {
    id: 'feedback-001', title: 'Bộ ảnh 01', brand: 'LENS++', demo: false,
    images: [
      {src: 'assets/images/feedback/001-a.webp', alt: 'Mô tả ảnh 1'},
      {src: 'assets/images/feedback/001-b.webp', alt: 'Mô tả ảnh 2'}
    ]
  }
];
```

Mỗi card hiển thị tối đa 4 thumbnail, ảnh thứ tư có nhãn `+N` nếu còn ảnh. Lightbox cho xem toàn bộ ảnh, nút trước/sau, phím trái/phải và vuốt trên mobile. Nếu trình duyệt đã lưu bộ ảnh cục bộ, chúng ưu tiên hơn dữ liệu mặc định; dùng nút khôi phục trong trang admin để đọc lại file cấu hình.

## Nhận diện

Aqua Bloom: nền Cloud `#F7F9FD`, Aqua `#82DBD9`, Teal `#087C88`, Berry `#AD3767`, Blush `#FCE9EF`, Lilac `#EEE9FA`, Ink `#243047`. Tiêu đề và nội dung dùng Arial, Segoe UI, Tahoma và fallback hệ thống. Không dùng font tải ngoài, bỏ letter-spacing âm trên chữ tiếng Việt, mã hóa UTF-8 và chuẩn hóa NFC. Giao diện bốn lựa chọn ngôn ngữ là UI demo, chưa có bản dịch toàn bộ. Không thể đảm bảo font hiển thị giống tuyệt đối trên mọi thiết bị nếu font hệ thống hoặc trình duyệt khác nhau.

## Phạm vi và lưu ý

- Giữ nguyên thứ tự layout V5, thêm feedback ngay dưới khu vực màu lens. Danh mục mobile dùng 2×2 để đọc đủ tên dài; desktop vẫn 4 cột.
- Logo Lens++ mới được cắt lề trắng, không chỉnh nội dung logo. Favicon lấy từ logo VZLENS. Email `viet@gorientalvz.com`, hotline `0909856930`.
- Ảnh mẫu feedback là ảnh chiến dịch có sẵn và hình placeholder, không phải review thật. Không tạo trích dẫn/đánh giá giả. Cần ảnh riêng được phép dùng, che thông tin cá nhân, thay trước khi công bố.
- PEGAVISION, Starlens, QUINLIVAN là thương hiệu minh họa chưa được xác nhận. Không có chức năng giao dịch thật; cần tích hợp backend/Haravan, CMS, bản dịch và xác nhận URL VZ CHANNEL/livestream.
- Tìm kiếm, giỏ hàng, yêu thích và các panel chỉ sử dụng dữ liệu demo.
- Trình duyệt kiểm thử trong môi trường tạo file chặn truy cập URL cục bộ; giao diện được kiểm tra bằng bản HTML gộp tương đương. Cần kiểm thử thực tế bản tách file và IndexedDB qua HTTP trên máy triển khai.

## Cơ sở tham khảo UX

- Hapa Kristin: https://hapakristin.us/home — cách tổ chức khám phá lens theo màu/phong cách.
- Baymard Institute: https://baymard.com/research-articles/allow-navigation-across-reviews-from-reviewer-images — điều hướng xuyên suốt ảnh review để khách hàng có thể xem ảnh thực tế thuận tiện.
- Bảng màu Aqua Bloom là lựa chọn thiết kế riêng của demo, chưa có A/B test hay dữ liệu chuyển đổi của VZLENS.

## V7 — Theme Studio

6 theme: Aqua Riviera (mặc định), Rose Sorbet, Lavender Muse, Honey Atelier, Midnight Lagoon, Velvet Plum. Nút nổi góc trái mở/thu gọn, không trùng cụm social góc phải, trên mobile nằm trên bottom navigation. Chọn theme đổi CSS variables ngay, lưu localStorage nếu trình duyệt cho phép. Không tải ảnh, font hay thư viện bên ngoài. Ảnh campaign và ảnh sản phẩm giữ màu thật; logo có nền sáng cục bộ ở chế độ tối.

- `assets/css/themes.css`: bảng token và lớp giao diện V7.
- `assets/js/theme-init.js`: đọc lựa chọn trước khi trang hiển thị.
- `assets/js/themes.js`: menu chuyển theme.
- `data/themes.json`: danh sách màu để tham khảo khi bàn giao.
- Trang admin vẫn giữ giao diện nội bộ V6, không cần đổi theme theo trang bán hàng.

Tham khảo: https://hapakristin.com/ (mua theo màu), https://hapakristin.sg/pages/about-us (màu lens và cảm xúc), https://www.shopify.com/blog/website-color-schemes (cách phân phối màu), https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum (tương phản chữ). Sáu theme là đề xuất thiết kế, không phải kết quả A/B test.

### Kiểm thử V7
- Chromium: nạp HTML self-contained vào DOM; 6 theme × 8 viewport (320,375,390,430,768,1024,1440,1920), không tràn ngang; menu không vượt mép; tìm kiếm trực tiếp hoạt động; không lỗi JS quan sát được, không ảnh có src bị lỗi.
- Môi trường chặn navigation file:// và URL thử nghiệm; localStorage bị chặn trong context kiểm thử, do đó chưa xác nhận lưu lựa chọn qua tải lại.
- Tính tương phản các cặp token chữ và nền chính (không phải audit toàn bộ WCAG): Aqua Riviera: 4.51:1, Rose Sorbet: 5.02:1, Lavender Muse: 4.68:1, Honey Atelier: 4.86:1, Midnight Lagoon: 4.89:1, Velvet Plum: 4.97:1.

### Bố cục và hiệu ứng V7 cập nhật
Bento discovery: desktop đặt danh mục bên cạnh hệ sinh thái thương hiệu, tablet/mobile xếp dọc. Các khối nội dung còn lại giữ đủ như V6. Nền nhiều lớp radial/linear gradient; dark có họa tiết sao tĩnh bằng CSS, không dùng video hay canvas. Nút quay về đầu trang bên phải hiện khi cuộn 320px, nằm trên cụm social desktop và trên bottom nav mobile, hỗ trợ reduced motion. Kiểm tra lại 48 tổ hợp theme/viewport bằng Chromium, kiểm tra đổi theme, tìm kiếm và quay đầu trang desktop/mobile. Không phát hiện tràn ngang, ảnh lỗi hay lỗi JS trong bài kiểm tra. Không có dữ liệu A/B test; ảnh và nội dung demo kế thừa V6.

## V7.1 — Brand Showcase
Tách khối Bento thành hai section độc lập. Thứ tự: Hero → Khám phá các thương hiệu → Livestream / VZ CHANNEL → Danh mục sản phẩm → Dịch vụ & social. Thương hiệu có nền aurora riêng, tiêu đề và logo lớn hơn; giữ 6 theme và các chức năng V7. Ba thương hiệu chưa xác nhận vẫn được đánh dấu minh họa.
