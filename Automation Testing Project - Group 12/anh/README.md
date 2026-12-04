# Bộ kiểm thử Horilla của Ngọc Ánh

Sử dụng JavaScript + Playwright với tài khoản Admin của Horilla Demo. Giữ nguyên 26 ca hiện có và bổ sung 34 ca theo Excel 60TC phiên bản 2.3, chỉ sử dụng phiên Admin; không tạo/sửa/xóa dữ liệu nhân viên.

| Module | Ca cũ | Ca bổ sung | Tổng |
|---|---:|---:|---:|
| Attendance | 11 | 9 | 20 |
| Onboarding | 7 | 13 | 20 |
| Offboarding | 8 | 12 | 20 |
| Tổng | 26 | 34 | 60 |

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

Workbook 60TC phiên bản 2.3 có 60 mã thiết kế, mỗi module 20. File Excel cũ đang lưu trong repo không phải bản 60TC; sử dụng file 60TC do thành viên cập nhật. Các ca bổ sung có assertion dữ liệu và điều kiện tiên quyết; nếu thiếu dữ liệu hoặc control, skip và ghi lý do. Các form chỉ kiểm tra validation HTML5 hoặc Cancel, không gửi POST. Chưa chạy xác minh DOM trên demo; không coi có script là PASS. Tài liệu tham chiếu template: https://github.com/horilla/horilla-hr/tree/master (phiên bản có thể khác demo).

Chạy `npx playwright test --project=anh --list` để kiểm tra 60 ca. Chạy với phiên Admin hợp lệ rồi cập nhật Actual Result, Status và Evidence trong Excel. Xem lý do Skip/Fail và điều chỉnh locator theo UI thật.
