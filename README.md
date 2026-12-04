# Pet Station

Website đồ án IE106 dành cho người nuôi thú cưng tại TP.HCM. Bạn có thể tìm dịch vụ, đặt lịch mẫu, quản lý hồ sơ thú cưng và thử mua hàng. Dữ liệu tài khoản, lịch hẹn và đơn hàng được lưu trong trình duyệt đang dùng.

## Chạy trên máy cá nhân

1. Cài Node.js 22.12 trở lên (nhánh 22 LTS hoặc 24 LTS).
2. Trên GitHub, chọn **Code → Download ZIP**, giải nén rồi mở terminal trong thư mục chứa `package.json`. Bạn cũng có thể sao chép đường dẫn HTTPS ở nút **Code** và dùng `git clone`.
3. Cài các thư viện theo phiên bản của nhóm và chạy website:

   ```sh
   npm ci
   npm run dev
   ```

4. Mở địa chỉ **Local** mà terminal hiển thị và giữ terminal chạy trong lúc xem. Nhấn Ctrl+C để dừng.

Nếu PowerShell trên Windows chặn lệnh npm, dùng `npm.cmd ci` và `npm.cmd run dev`.

## Góp ý giao diện

Thử tìm spa ở Phú Nhuận dưới 200.000 đồng rồi đặt một lịch mẫu. Khi gặp vướng mắc, gửi ảnh màn hình kèm thiết bị, bước vừa thực hiện và kết quả bạn mong đợi.

Để lấy bản mới, dùng `git pull` nếu đã clone hoặc tải lại ZIP. Chạy lại `npm ci` khi nhóm cập nhật thư viện.
