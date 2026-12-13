# Bảo mật của My Wallet

Mã của app công khai trên GitHub, nên mọi thứ trong repo đều coi như ai cũng đọc được.
Dữ liệu được bảo vệ bằng các cài đặt **trong Firebase Console**, không phải bằng việc giấu mã.

## Vì sao khoá Firebase trong `app.js` không phải lỗi

`apiKey`, `projectId` và `webClientId` là cấu hình công khai mà web app Firebase nào cũng gửi
xuống trình duyệt. Có khoá này chỉ giúp người khác *gọi tới* dự án. Họ đọc được gì là do
**Firestore Rules** quyết định. Vì vậy Rules phải đúng như file `firestore.rules`.

## Việc cần kiểm tra trong Firebase Console

1. **Firestore Database > Rules**: nội dung phải giống `firestore.rules`.
   - Nếu thấy `allow read, write: if true;` hoặc `if request.time < timestamp.date(...)`
     (chế độ thử nghiệm), thì **ai cũng đọc được toàn bộ dữ liệu**. Hãy thay ngay.
   - Nếu thấy `if request.auth != null;` thì **ai tạo một tài khoản bất kỳ cũng đọc được dữ liệu
     của mọi người**, vì app cho tự đăng ký. Hãy thay bằng điều kiện `request.auth.uid == uid`.
   - Bấm **Rules Playground**: chọn `get`, đường dẫn `users/abc/entries/x`, bật Authenticated với
     UID `xyz`. Kết quả phải là **Denied**. Đổi UID thành `abc` thì mới **Allowed**.
2. **Authentication > Settings**:
   - Bật **Email enumeration protection**.
   - **Password policy**: đặt độ dài tối thiểu 8 ký tự trở lên.
   - **Authorized domains**: chỉ giữ `sen06-cyber.github.io`, `localhost` và các domain
     `my-wallet-49410.firebaseapp.com` / `.web.app`.
3. **Google Cloud Console > APIs & Services > Credentials**, mở khoá API của dự án:
   - **Application restrictions > Websites**: thêm `https://sen06-cyber.github.io/*`.
   - **API restrictions**: chỉ chọn Identity Toolkit API, Token Service API, Cloud Firestore API.
4. **Billing / Usage**: đặt cảnh báo ngân sách, để biết sớm nếu có ai lạm dụng dự án.

## Bản Android

- App Android mở trang `https://sen06-cyber.github.io/my-wallet/`. Ai sửa được nhánh `main`
  thì sửa được app trên máy mọi người, nên hãy bật **xác thực hai lớp (2FA)** cho tài khoản GitHub
  và vào **Settings > Branches** thêm quy tắc bảo vệ nhánh `main`.
- Khoá ký APK nằm trong secret `SIGNING_KEY_B64`, không bao giờ để trong repo.
  Mật khẩu mặc định của khoá đang là `mywallet` và đã công khai trong lịch sử repo. Nên đổi
  (`keytool -storepasswd -keystore release.p12` rồi `keytool -keypasswd -alias mywallet -keystore release.p12`),
  sau đó cập nhật secret `SIGNING_KEY_B64` và thêm secret `SIGNING_KEY_PASS` bằng mật khẩu mới.

## Đã có sẵn trong mã

- Trang có Content-Security-Policy (`index.html`): chỉ chạy script của chính trang và chỉ gửi dữ liệu
  tới Firebase. Nếu sau này dùng thêm dịch vụ khác, phải thêm domain của nó vào dòng này.
- File sao lưu và file CSV được làm sạch trước khi nhập: chỉ nhận mã, màu, ngày giờ đúng định dạng,
  ảnh phải là `data:image/...`. Tên nhóm, ghi chú… luôn được hiển thị như chữ, không phải HTML.
- Các GitHub Action được ghim theo commit cụ thể.

## Báo lỗi bảo mật

Nếu bạn tìm thấy lỗ hổng, đừng mở issue công khai. Hãy dùng
**Security > Report a vulnerability** của repo này.
