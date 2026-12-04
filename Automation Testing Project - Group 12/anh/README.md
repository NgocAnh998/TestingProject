# Bộ kiểm thử Horilla của Ngọc Ánh

Bộ kiểm thử Playwright tập trung vào ba module Attendance, Onboarding và Offboarding trên Horilla Demo, sử dụng tài khoản Admin.

## Phạm vi và số lượng testcase

| Module | Số testcase | Phạm vi chính |
|---|---:|---|
| Attendance | 21 | Dashboard, My Attendances, Monthly Summary, Attendances, Attendance Requests, Daily Work Status (kiểm tra redirect sang Day-wise), bộ lọc và tải lại |
| Onboarding | 21 | Onboarding View, Candidate View, stage/pipeline, tìm kiếm, bộ lọc, chọn bản ghi và điều hướng |
| Offboarding | 21 | Exit Process, tìm kiếm, bộ lọc, List/Card, menu Actions và điều hướng |
| **Tổng** | **63** | **21 testcase cho mỗi module** |

Các testcase tập trung vào điều hướng, nội dung, cấu trúc dữ liệu, trạng thái rỗng, tìm kiếm, bộ lọc, chế độ hiển thị và hành vi trình duyệt. Các thao tác có thể làm thay đổi dữ liệu như tạo/xóa quy trình, thêm nhân viên, gửi email hoặc cập nhật trạng thái không được submit trong bộ test này.

Một số testcase kiểm tra control tùy chọn sẽ dùng test.skip() với lý do rõ ràng khi tài khoản hoặc giao diện hiện tại không cung cấp control đó.

## Chuẩn bị

1. Tại thư mục gốc dự án, cài thư viện và Chromium nếu chưa cài:

   ~~~bash
   npm ci
   npx playwright install chromium
   ~~~

2. Tạo .env từ .env.example, bảo đảm có:

   ~~~env
   BASE_URL=https://hr.demo.horilla.com
   ~~~

3. Tạo hoặc cập nhật phiên Admin trên máy đang chạy test:

   ~~~bash
   npm run auth:save:anh
   ~~~

   Đăng nhập trong cửa sổ Chromium. Khi vào được Dashboard, quay lại Terminal và nhấn Enter để lưu phiên vào anh/playwright/.auth/user.json.

   **Không commit hoặc chia sẻ file session.** Thư mục .auth đã được thêm vào .gitignore; sau khi clone/pull branch mới, hãy tạo lại session bằng lệnh trên.

## Chạy kiểm thử

~~~bash
# Chạy toàn bộ 12 ca tự động của Ngọc Ánh
npm run test:anh

# Chạy riêng từng module
npm run test:anh:attendance
npm run test:anh:onboarding
npm run test:anh:offboarding

# Liệt kê testcase mà chưa chạy
npx playwright test --project=anh --list

# Mở báo cáo HTML sau khi chạy
npm run report
~~~

## Đối chiếu với Excel

Workbook phiên bản 2 có 88 ca. Cột **Cách chạy** đánh dấu 12 ca Playwright và 76 ca thủ công. Tên test trong báo cáo bắt đầu bằng mã ở cột **Mã ca**. Chạy riêng một ca từ thư mục chứa package.json:

```bash
npx playwright test --project=anh -g "OF-02"
```

- Attendance đọc lịch sử của Admin và kiểm tra lịch Day-wise.
- Onboarding dùng tên ứng viên đang hiển thị để tìm kiếm và khôi phục danh sách.
- Offboarding đối chiếu ngày báo trước và số nhiệm vụ hoàn tất trên cùng dòng.
- Chỉ ghi Đạt hoặc Không đạt sau khi kiểm tra kết quả chạy thật. Nếu thiếu dữ liệu tiên quyết hoặc phiên Admin hết hạn, ghi Bị chặn và lưu lý do. Ghi kết quả thực tế và minh chứng vào dòng tương ứng trong Excel.
