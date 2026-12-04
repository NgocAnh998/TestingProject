# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\attendance.spec.js >> Attendance - phạm vi Admin trên Horilla Demo >> AT01 - Mở trang Attendance
- Location: anh\tests\attendance.spec.js:18:3

# Error details

```
Error: Website không mở đúng trang Attendance Dashboard

Website không mở đúng trang Attendance Dashboard

expect(received).toBe(expected) // Object.is equality

Expected: "/attendance/dashboard/"
Received: "/login/"

Call Log:
- Timeout 15000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - heading "Welcome to Horilla HR" [level=1] [ref=e4]
  - paragraph [ref=e5]: Please login to access the dashboard.
  - paragraph [ref=e7]:
    - strong [ref=e8]: Demo Credentials
    - text: "— Username:"
    - strong [ref=e9]: admin
    - text: "• Password:"
    - strong [ref=e10]: admin
  - generic [ref=e11]:
    - generic [ref=e12]:
      - text: Username
      - textbox "Username" [ref=e13]:
        - /placeholder: e.g. adam.luis@horilla.com
        - text: admin
    - text: Password
    - textbox "Password" [ref=e15]:
      - /placeholder: Enter Password
      - text: admin
    - button "Sign In" [ref=e16] [cursor=pointer]
```

# Test source

```ts
  1   | const { expect } = require("@playwright/test");
  2   | 
  3   | const APP_ERROR = /500 server error|traceback|application error|internal server error|server error/i;
  4   | 
  5   | function escapeRegExp(value) {
  6   |   return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  7   | }
  8   | 
  9   | async function firstVisible(locator) {
  10  |   const count = await locator.count().catch(() => 0);
  11  |   for (let i = 0; i < count; i += 1) {
  12  |     const item = locator.nth(i);
  13  |     if (await item.isVisible().catch(() => false)) return item;
  14  |   }
  15  |   return null;
  16  | }
  17  | 
  18  | async function closeBlockingNotification(page) {
  19  |   // Horilla mở All Notifications như một drawer; nút mũi tên nằm ngay trong heading.
  20  |   // Không tìm nút Close toàn trang vì có thể chọn nhầm nút của drawer khác.
  21  |   const heading = await firstVisible(page.getByRole("heading", { name: /all notifications/i }));
  22  |   if (!heading) return;
  23  | 
  24  |   const clearAll = await firstVisible(page.getByRole("button", { name: /^clear all$/i }));
  25  |   if (!clearAll) return; // Drawer đã thu gọn.
  26  | 
  27  |   const toggle = await firstVisible(heading.getByRole("button"));
  28  |   if (toggle) {
  29  |     await toggle.click({ timeout: 5000 }).catch(() => {});
  30  |     await expect(clearAll).toBeHidden({ timeout: 5000 }).catch(() => {});
  31  |   }
  32  | }
  33  | 
  34  | async function waitForPageContent(page, moduleName, pageName) {
  35  |   // Chờ nội dung ứng dụng được render, không chỉ chờ DOM/body xuất hiện.
  36  |   const modulePattern = moduleName === "Attendance"
  37  |     ? /attendance|monthly summary|check.?in|check.?out/i
  38  |     : moduleName === "Onboarding"
  39  |       ? /onboarding|candidate|applicant|stage/i
  40  |       : /offboarding|exit process|resignation|employee/i;
  41  | 
  42  |   await expect.poll(async () => {
  43  |     const text = (await page.locator("body").innerText().catch(() => "")).replace(/\s+/g, " ").trim();
  44  |     return text.length > 20 && modulePattern.test(text);
  45  |   }, {
  46  |     message: `Nội dung ${pageName || moduleName} chưa được render đầy đủ`,
  47  |     timeout: 20000,
  48  |     intervals: [250, 500, 1000, 1500],
  49  |   }).toBeTruthy();
  50  | 
  51  |   await closeBlockingNotification(page);
  52  |   await expect(page.locator("body")).toBeVisible({ timeout: 10000 });
  53  | }
  54  | 
  55  | async function openPage(page, route, moduleName, pageName) {
  56  |   const target = route.startsWith("http") ? route : route.startsWith("/") ? route : `/${route}`;
  57  |   await page.goto(target, { waitUntil: "domcontentloaded", timeout: 45000 });
  58  |   await expect(page.locator("body")).toBeVisible({ timeout: 15000 });
  59  | 
  60  |   const expected = new URL(target, process.env.BASE_URL || process.env.HORILLA_BASE_URL || "https://hr.demo.horilla.com");
  61  |   await expect.poll(() => new URL(page.url()).pathname, {
  62  |     message: `Website không mở đúng trang ${pageName || moduleName}`,
  63  |     timeout: 15000,
> 64  |   }).toBe(expected.pathname);
      |      ^ Error: Website không mở đúng trang Attendance Dashboard
  65  | 
  66  |   await waitForPageContent(page, moduleName, pageName);
  67  |   await assertNoApplicationError(page);
  68  | }
  69  | 
  70  | async function findAction(page, pattern, scope = page) {
  71  |   const regex = pattern instanceof RegExp ? pattern : new RegExp(pattern, "i");
  72  |   const loose = new RegExp(regex.source.replace(/^\^/, "").replace(/\$/, ""), regex.flags.replace("g", ""));
  73  |   return await firstVisible(scope.getByRole("button", { name: loose }))
  74  |     || await firstVisible(scope.getByRole("link", { name: loose }))
  75  |     // Một số nút Horilla có text ngắn nhưng accessible name bị ghép thêm alt của icon.
  76  |     || await firstVisible(scope.locator("button, [role=button], a").filter({ hasText: loose }))
  77  |     || await firstVisible(scope.getByRole("listitem", { name: loose }));
  78  | }
  79  | 
  80  | async function findSearch(page) {
  81  |   return await firstVisible(page.getByRole("searchbox"))
  82  |     || await firstVisible(page.getByRole("textbox", { name: /search/i }))
  83  |     || await firstVisible(page.locator('input[placeholder*="search" i], input[aria-label*="search" i], input[name*="search" i]'));
  84  | }
  85  | 
  86  | async function findFilterPanel(page) {
  87  |   const heading = await firstVisible(page.getByRole("heading", { name: /^filter\b/i }));
  88  |   const text = await firstVisible(page.getByText(/^filter\b/i));
  89  |   const anchor = heading || text;
  90  |   if (!anchor) return null;
  91  | 
  92  |   // Nút Close của Horilla thường đặt icon/alt bên trong button, không có text node
  93  |   // "Close". Tìm container theo heading và các control của form thay vì text nút.
  94  |   const panel = anchor.locator("xpath=ancestor::div[.//input or .//select or .//textarea][1]");
  95  |   return await firstVisible(panel) || anchor;
  96  | }
  97  | 
  98  | async function openFilterPanel(page) {
  99  |   let panel = await findFilterPanel(page);
  100 |   if (panel && await panel.isVisible().catch(() => false)) return panel;
  101 | 
  102 |   const button = await findAction(page, /^filter$/i);
  103 |   expect(button, "Trang không có nút Filter khả dụng").not.toBeNull();
  104 |   await button.click();
  105 |   await expect.poll(async () => {
  106 |     const candidate = await findFilterPanel(page);
  107 |     return Boolean(candidate && await candidate.isVisible().catch(() => false));
  108 |   }, { message: "Nhấn Filter nhưng bảng bộ lọc không xuất hiện", timeout: 10000 }).toBeTruthy();
  109 |   panel = await findFilterPanel(page);
  110 |   expect(panel).not.toBeNull();
  111 |   return panel;
  112 | }
  113 | 
  114 | async function hasVisibleLocator(locator) {
  115 |   const count = await locator.count().catch(() => 0);
  116 |   for (let i = 0; i < count; i += 1) {
  117 |     if (await locator.nth(i).isVisible().catch(() => false)) return true;
  118 |   }
  119 |   return false;
  120 | }
  121 | 
  122 | async function assertListOrEmpty(page) {
  123 |   // Hỗ trợ cả bảng HTML, bảng dạng div của Horilla, kanban/card và biểu đồ tổng hợp.
  124 |   const structured = page.locator([
  125 |     "table:visible",
  126 |     "[role=table]:visible",
  127 |     "[role=grid]:visible",
  128 |     "[role=row]:visible",
  129 |     ".oh-sticky-table:visible",
  130 |     ".oh-sticky-table__tr:visible",
  131 |     "[class*=oh-table]:visible",
  132 |     "[class*=kanban]:visible",
  133 |     "[class*=pipeline]:visible",
  134 |     "[class*=list-view]:visible",
  135 |     "[class*=oh-card]:visible",
  136 |     "[class*=card-container]:visible",
  137 |     ".apexcharts-canvas:visible",
  138 |     "canvas:visible",
  139 |   ].join(", "));
  140 |   const body = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  141 |   const empty = /no data|no records|no results|no .* (found|available)|empty|không có dữ liệu|không tìm thấy|chưa có/i.test(body);
  142 |   const hasStructure = await hasVisibleLocator(structured);
  143 | 
  144 |   expect(
  145 |     hasStructure || empty,
  146 |     "Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng",
  147 |   ).toBeTruthy();
  148 | }
  149 | 
  150 | async function assertNoApplicationError(page) {
  151 |   const body = await page.locator("body").innerText().catch(() => "");
  152 |   expect(body, "Website hiển thị lỗi ứng dụng").not.toMatch(APP_ERROR);
  153 | }
  154 | 
  155 | async function reloadAndVerify(page, route) {
  156 |   await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
  157 |   await expect.poll(() => new URL(page.url()).pathname, {
  158 |     message: "Sau khi tải lại, website chuyển khỏi URL kiểm thử",
  159 |     timeout: 15000,
  160 |   }).toBe(route);
  161 |   await waitForPageContent(page, route.includes("attendance") ? "Attendance" : route.includes("onboarding") ? "Onboarding" : "Offboarding", route);
  162 |   await assertNoApplicationError(page);
  163 | }
  164 | 
```