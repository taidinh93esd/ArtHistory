# Gallery hội hoạ · Tai Dinh Art Archive

Trang chủ gom các website lịch sử hội hoạ do Tai Dinh tổng hợp. Mỗi cuốn băng VHS trên kệ là một website, click vào bìa để xem gallery tranh tiêu biểu và vào website con.

- Japonisme: https://taidinh93esd.github.io/Japonisme/
- Impressionnisme: https://taidinh93esd.github.io/Impressionnisme/

Trang web: https://taidinh93esd.github.io/ArtHistory/

Thêm website mới: thêm một mục vào `BOOKS` và mã của nó vào `SLOTS` trong `index.html`, kèm ảnh trong `img/`.

Ảnh tranh: Wikimedia Commons, phạm vi công cộng.

## Cài như app trên điện thoại

Trang là một PWA: mở https://taidinh93esd.github.io/ArtHistory/ trên điện thoại rồi bấm "Cài app".
- iPhone (Safari): nút Chia sẻ → Thêm vào MH chính.
- Android (Chrome): bấm "Cài app" hoặc menu ⋮ → Cài đặt ứng dụng.

App mở toàn màn hình và xem được khi không có mạng.

## Phát hành bản mới

Mỗi lần cập nhật nội dung:
1. Đổi `V` trong `sw.js` (ví dụ `ah-v5` → `ah-v6`). App đang mở sẽ hiện "Có bản mới · Tải lại".

Khi đổi icon, làm thêm:
2. Đổi tên các file icon sang số mới: `icon-192-v5.png`, `icon-512-v5.png`, `icon-maskable-512-v5.png`, `apple-touch-icon-v5.png`, `favicon-32-v5.png`.
3. Sửa các tên đó trong `manifest.webmanifest`, `index.html` (favicon, apple-touch-icon) và danh sách `CORE` trong `sw.js`.
4. Đổi `const ICON="4"` trong `index.html` thành số mới.

Kết quả: Android và máy tính tự cập nhật icon ở lần Chrome kiểm tra kế tiếp (có thể hỏi xác nhận). iPhone không tự đổi được icon; app sẽ nhắc người dùng gỡ ra rồi thêm lại.

Giữ nguyên `"id": "/ArtHistory/"` trong manifest để Chrome coi đây vẫn là cùng một app.
