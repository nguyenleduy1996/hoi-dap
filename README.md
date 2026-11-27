# Web đặt câu hỏi + Trang Admin

- `index.html`: trang đặt câu hỏi, có mã QR để quét bằng điện thoại
- `admin.html`: trang admin, câu hỏi mới hiện ra ngay; có đánh dấu đã trả lời, xoá, chiếu QR toàn màn hình
- Host: GitHub Pages, lưu dữ liệu bằng Firebase Firestore (cả hai đều miễn phí)

## 1. Tạo Firebase (khoảng 5 phút)

1. Vào https://console.firebase.google.com, tạo project mới (Google Analytics tắt cũng được).
2. **Build → Firestore Database → Create database**, chọn vùng `asia-southeast1`, chọn *production mode*.
3. Vào tab **Rules**, dán nội dung file `firestore.rules`, đổi `ADMIN_EMAIL@example.com` thành email admin của bạn, rồi bấm **Publish**.
4. **Build → Authentication → Get started → Email/Password**, bật lên.
   Vào tab **Users → Add user**, tạo tài khoản admin (đúng email đã ghi trong rules).
5. **Project settings (⚙️) → Your apps → Web (</>)**, đăng ký app, copy `firebaseConfig` rồi dán vào `firebase-config.js`.

## 2. Deploy lên GitHub Pages

1. Tạo repo mới trên https://github.com/new (để Public, vì GitHub Pages miễn phí chỉ chạy với repo public).
2. Push code lên:
   ```bash
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
3. Trong repo, vào **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**, rồi bấm Save.
4. Đợi khoảng 1 phút là web chạy được:
   - Trang đặt câu hỏi: `https://<user>.github.io/<repo>/`
   - Trang admin: `https://<user>.github.io/<repo>/admin.html`
5. Firebase → Authentication → **Settings → Authorized domains**, thêm `<user>.github.io`.

## Chạy thử trên máy

```bash
npx serve .
```
(Không mở file trực tiếp bằng `file://` được, vì ES module cần chạy qua server.)
