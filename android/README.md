# My Wallet cho Android

Ứng dụng Android gồm:

- **Màn hình chính:** một WebView mở trang https://sen06-cyber.github.io/my-wallet/. Giao diện cập nhật theo trang web, nên sửa giao diện không cần cài lại APK.
- **Widget ngoài màn hình chính:** hiện ảnh chụp gần nhất, số tiền đã chi hôm nay và tổng tháng. Nút máy ảnh trên widget mở thẳng camera để ghi khoản mới.
- **Sao lưu:** file sao lưu được lưu vào thư mục Tải xuống của máy.

Mỗi lần có thay đổi trong thư mục `android/`, GitHub Actions sẽ build lại APK và cập nhật bản phát hành `apk-latest`. APK được ký bằng khoá trong secret `SIGNING_KEY_B64`, nên bản mới cài đè lên bản cũ mà không mất dữ liệu.

Tải về: https://github.com/Sen06-cyber/my-wallet/releases/download/apk-latest/MyWallet.apk
