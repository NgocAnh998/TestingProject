# Test data – 23130017 Đoàn Ngọc Ánh

Thư mục này giữ riêng các giá trị đầu vào cố định được dùng trong bộ kiểm thử Attendance, Offboarding và Onboarding.

## Quy ước

- Các giá trị tìm kiếm bắt đầu bằng `QA_NO_` là từ khóa giả lập để kiểm tra kết quả rỗng; chúng không đại diện cho nhân viên, ứng viên hay quy trình thật.
- Các ngày/tháng kiểm thử biên được lưu trong `attendance.json`.
- Tên stage và task kiểm tra thao tác hủy được tạo động bằng cách ghép tiền tố trong `onboarding.json` với timestamp để tránh trùng.
- Các test cần nhân viên, ca làm, ứng viên, đợt tuyển dụng hoặc stage có sẵn sẽ đọc dữ liệu trực tiếp từ Horilla trong lúc chạy. Không có bản ghi demo nào được giả làm dữ liệu cố định trong các file JSON này.
- Không lưu tài khoản, mật khẩu hoặc thông tin phiên đăng nhập ở đây.

Các file JSON được nạp trực tiếp bởi các Playwright spec tương ứng.
