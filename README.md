# Hồ Nam & Ngọc Như

Mở site/index.html bằng Chrome hoặc Edge. Giữ nguyên các thư mục con khi chép sang USB. Trang dùng tài nguyên cục bộ, không cần cài đặt.

Bấm nền hoặc F để trình chiếu. Esc để thoát chế độ của trang. F11 bật hoặc tắt chế độ toàn màn hình của Chrome trên Windows. Space tạm dừng hoặc tiếp tục. Di chuột để hiện nút trong 3 giây.

## Deploy
Upload riêng thư mục site với index.html ở cấp đầu tiên. Có thể giải nén wedding-background.zip để lấy đúng các tệp. Nếu kết nối kho mã, chọn site làm thư mục xuất bản và bỏ trống lệnh build. Ảnh thiệp gốc có mã QR nằm ngoài thư mục công khai.

## Tùy chỉnh
- Bấm **Phông chữ** bên cạnh **Tạm dừng** để đổi nét chữ của tên. Mặc định và Nét thiệp là hình SVG có sẵn. Menu hiển thị tối đa 8 kiểu mỗi lần. Cuộn chuột để xem đủ 20 kiểu đánh số từ 1 đến 20. 18 font Google cần mạng lần đầu trên mỗi trình duyệt và địa chỉ trang. Trang lưu font và lựa chọn trong localStorage nếu trình duyệt cho phép. Kiểm tra lại trên máy chiếu trước khi ngắt mạng.
- site/js/config.js chứa nội dung, vị trí dải sao theo tỷ lệ chiều cao, số hạt mỗi dải, sao nền, sao rơi, tốc độ, giới hạn FPS và thời gian ẩn nút tính bằng mili giây. Thử fps 30 nếu máy chiếu bị giật.
- site/css/stage.css điều khiển kích thước, màu và bố cục.
- site/assets/nn.svg và names.svg là hình vector dựng thủ công. Khi đổi names, trang chuyển sang chữ nghiêng hệ thống. Muốn giữ nét thư pháp cho tên khác, thay SVG và cập nhật alt trong index.html cho khớp names.
- Làm mới trang sau khi sửa. Trước buổi lễ, kiểm tra trên đúng màn LED và máy phát, bao gồm chế độ ngủ và thời gian chạy dài.
