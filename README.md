# Website khảo sát việc làm và định hướng khởi nghiệp - TDC

Website tĩnh dùng GitHub Pages; câu trả lời được gửi đến Google Apps Script và ghi vào Google Sheets.

## 1. Tạo Google Sheets và kết nối Apps Script

1. Tạo một Google Spreadsheet mới trong tài khoản Google của đơn vị phụ trách.
2. Mở **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Mở file `Code.gs` trong thư mục `google-apps-script` của gói này, sao chép toàn bộ nội dung và dán vào trình soạn thảo Apps Script.
4. Lưu dự án.
5. Chọn hàm `setupSheet` ở thanh công cụ và nhấn **Run/Chạy**. Cấp quyền theo hướng dẫn của Google. Hàm sẽ tạo trang tính `Phan hoi khao sat` và dòng tiêu đề.
6. Chọn **Deploy → New deployment → Select type → Web app**.
7. Chọn:
   - **Execute as:** Me
   - **Who has access:** Anyone
8. Nhấn **Deploy**, hoàn tất cấp quyền nếu Google yêu cầu.
9. Sao chép URL Web App có dạng `https://script.google.com/macros/s/.../exec`.

> Lưu ý: tùy chọn Anyone cho phép website gửi dữ liệu mà sinh viên không cần đăng nhập Google. Vì vậy, không chia sẻ công khai quyền chỉnh sửa Google Sheets. Chỉ cấp quyền xem/chỉnh sửa cho người phụ trách.

## 2. Cấu hình website

1. Mở file `config.js`.
2. Dán URL Web App vừa sao chép vào `GOOGLE_SCRIPT_URL`, ví dụ:

```js
window.SURVEY_CONFIG = {
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/PASTE_DEPLOYMENT_ID/exec"
};
```

3. Lưu file.

## 3. Đưa website lên GitHub Pages

1. Đăng nhập GitHub và tạo repository mới, ví dụ `khao-sat-viec-lam-tieng-anh`.
2. Tải lên các file ở thư mục gốc của gói: `index.html`, `style.css`, `script.js`, `config.js`.
3. Vào **Settings → Pages**.
4. Trong **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, folder `/ (root)`, rồi nhấn **Save**.
6. Chờ GitHub triển khai và mở URL GitHub Pages hiển thị tại trang Pages.

## 4. Kiểm tra trước khi gửi sinh viên

- Mở website bằng điện thoại và máy tính.
- Gửi một phiếu thử với MSSV kiểm thử, sau đó kiểm tra dòng dữ liệu mới trong Google Sheets.
- Xóa dòng thử trước khi phát hành khảo sát chính thức.
- Nếu thay đổi mã Apps Script sau này, vào **Deploy → Manage deployments → Edit → New version → Deploy** để cập nhật bản Web App.

## Lưu ý về xác nhận gửi

Trình duyệt gửi dữ liệu theo chế độ `no-cors` để tránh lỗi preflight khi gọi Google Apps Script. Vì vậy website có thể hiển thị thông báo đã gửi yêu cầu nhưng không đọc được phản hồi xử lý từ Google. Luôn kiểm tra một phản hồi thử trong Google Sheets trước khi phát hành chính thức. Nếu cần xác nhận thành công tuyệt đối ngay trên trang, nên triển khai thêm một backend có hỗ trợ CORS hoặc một dịch vụ trung gian phù hợp.

## Cấu trúc thư mục

- `index.html` — giao diện và nội dung phiếu khảo sát
- `style.css` — giao diện responsive
- `script.js` — kiểm tra và gửi dữ liệu
- `config.js` — URL Google Apps Script
- `google-apps-script/Code.gs` — mã ghi dữ liệu vào Google Sheets
