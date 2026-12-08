# My Wallet

Ứng dụng ghi chi tiêu bằng ảnh, xem lại theo lịch tháng, với khung cảnh hoa anh đào đổi theo sáng, trưa, chiều và tối.

**Mở và cài đặt:** https://sen06-cyber.github.io/my-wallet/

Trên Android, mở link bằng Chrome rồi bấm menu ⋮ > **Cài đặt ứng dụng**. Ứng dụng có biểu tượng riêng, mở toàn màn hình và dùng được khi không có mạng.

**Bản Android (có widget):** tải [MyWallet.apk](https://github.com/Sen06-cyber/my-wallet/releases/download/apk-latest/MyWallet.apk) rồi mở file để cài. Chi tiết trong [android/README.md](android/README.md).

## Dữ liệu

- Khoản chi và ảnh chỉ lưu trên điện thoại (IndexedDB), không gửi lên GitHub hay máy chủ nào. Repo này chỉ chứa mã của ứng dụng.
- Gỡ ứng dụng hoặc xoá dữ liệu Chrome sẽ làm mất dữ liệu. Hãy vào **Cài đặt > Sao lưu ra file** định kỳ và cất file lên Google Drive.

## Các file

| File | Vai trò |
| --- | --- |
| `index.html` | Khung trang |
| `app.js` | Logic: khoản chi/thu, nhiều ví, sổ tiết kiệm, vay nợ, nhóm, ngân sách, hóa đơn định kỳ, sao lưu |
| `app.css` | Giao diện và hiệu ứng chuyển cảnh |
| `scene.js` | Khung cảnh hoa anh đào đổi theo giờ |
| `sw.js` | Service worker, giúp ứng dụng chạy khi không có mạng |
| `manifest.webmanifest` | Tên, biểu tượng và cách hiển thị khi cài |
| `icon-192.png`, `icon-512.png`, `maskable-512.png` | Biểu tượng ứng dụng |

Khi cập nhật, chỉ cần đẩy file mới lên nhánh `main`. Ứng dụng đã cài sẽ tự nhận bản mới ở lần mở sau, dữ liệu cũ vẫn giữ nguyên.
