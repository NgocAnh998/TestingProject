# Bộ kiểm thử Horilla của Ngọc Ánh

Sử dụng JavaScript + Playwright với tài khoản Admin của Horilla Demo. Giữ 12 ca nghiệp vụ trên main, tích hợp các tình huống giao diện từ bản ZIP anh_horilla_patched_v3 thành 14 ca bổ sung, không tạo/sửa/xóa dữ liệu nhân viên.

| Module | Nghiệp vụ (Excel v2) | UI bổ sung | Tổng tự động |
|---|---:|---:|---:|
| Attendance | 5 | 6 | 11 |
| Onboarding | 3 | 4 | 7 |
| Offboarding | 4 | 4 | 8 |
| Tổng | 12 | 14 | 26 |

## Đối chiếu với 33 ca trong ZIP

Các mã cũ không có dấu gạch (AT01...) thuộc ZIP; các mã có tiền tố UI- là mã bổ sung mới, không dùng lại mã nghiệp vụ đã có. Những ca kiểm tra cùng mục tiêu được gom vào một ca có nhiều assertion. ON08 được thay bằng ba ca tìm kiếm nghiệp vụ đã có.

| Mã ZIP | Mã sau tích hợp |
|---|---|
| AT01–AT03 | UI-AT-01 |
| AT04–AT06 | UI-AT-02 |
| AT07, AT08, AT10 | UI-AT-03 |
| AT09 | UI-AT-04 |
| AT13 | UI-AT-05 |
| AT11, AT12, AT14 | UI-AT-06 |
| ON01–ON04 | UI-ON-01 |
| ON05–ON07 | UI-ON-02 |
| ON08 | ON-01, ON-02, ON-03 |
| ON09 | UI-ON-03 |
| ON10, ON11 | UI-ON-04 |
| OF01, OF02, OF07, OF08 | UI-OF-01 |
| OF03, OF04 | UI-OF-02 |
| OF05 | UI-OF-03 |
| OF06 | UI-OF-04 |

## Chuẩn bị

Tại thư mục Automation Testing Project - Group 12:

~~~bash
npm ci
npx playwright install chromium
npm run auth:save:anh
~~~

Tạo .env từ .env.example nếu chưa có. Đăng nhập Admin trong Chromium, quay lại Terminal và nhấn Enter để lưu phiên. Không commit file anh/playwright/.auth/user.json. Chỉ lưu lại khi phiên hết hạn hoặc file bị mất.

## Chạy kiểm thử

~~~bash
npm run test:anh
npm run test:anh:attendance
npm run test:anh:onboarding
npm run test:anh:offboarding
npx playwright test --project=anh --list
npx playwright test --project=anh -g "^UI-" --headed
npx playwright test --project=anh -g "AT-13" --headed
npm run report
~~~

## Ghi nhận kết quả

Workbook Excel v2 hiện có 88 ca (12 Playwright, 76 thủ công) chưa được chỉnh sửa trong lần tích hợp code này. 14 ca UI là bộ bổ sung; dùng bảng ánh xạ trên để đối chiếu với ZIP. Không tự ghi kết quả PASS khi chưa chạy. Test bị chặn do thiếu dữ liệu hoặc control tùy chọn cần ghi rõ lý do. UI-OF-02 chỉ kiểm tra thao tác nhập/xóa, UI-OF-03 kiểm tra thao tác chuyển chế độ và danh sách còn hiển thị; không khẳng định tính đúng của thuật toán tìm kiếm hay chế độ xem. Bộ mới cần chạy thật với phiên Admin hợp lệ để xác nhận selector và kết quả.
