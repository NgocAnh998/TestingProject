# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\offboarding.spec.js >> Offboarding - phạm vi Admin trên Horilla Demo >> OF07 - Exit Process không hiển thị lỗi ứng dụng
- Location: anh\tests\offboarding.spec.js:62:3

# Error details

```
Error: page.goto: net::ERR_NETWORK_CHANGED at https://hr.demo.horilla.com/offboarding/offboarding-pipeline/
Call log:
  - navigating to "https://hr.demo.horilla.com/offboarding/offboarding-pipeline/", waiting until "domcontentloaded"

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
> 57  |   await page.goto(target, { waitUntil: "domcontentloaded", timeout: 45000 });
      |              ^ Error: page.goto: net::ERR_NETWORK_CHANGED at https://hr.demo.horilla.com/offboarding/offboarding-pipeline/
  58  |   await expect(page.locator("body")).toBeVisible({ timeout: 15000 });
  59  | 
  60  |   const expected = new URL(target, process.env.BASE_URL || process.env.HORILLA_BASE_URL || "https://hr.demo.horilla.com");
  61  |   await expect.poll(() => new URL(page.url()).pathname, {
  62  |     message: `Website không mở đúng trang ${pageName || moduleName}`,
  63  |     timeout: 15000,
  64  |   }).toBe(expected.pathname);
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
  100 |   const isOpen = async (candidate) => {
  101 |     if (!candidate) return false;
  102 |     return candidate.evaluate((element) => element.classList.contains("oh-filter-panel--open"))
  103 |       .catch(() => false);
  104 |   };
  105 | 
  106 |   // Horilla keeps the drawer in the DOM while it is closed; isVisible() alone
  107 |   // cannot distinguish the off-canvas state from the open state.
  108 |   if (await isOpen(panel)) return panel;
  109 | 
  110 |   const button = await firstVisible(page.locator("#modernFilterTrigger"))
  111 |     || await findAction(page, /^filter$/i);
  112 |   expect(button, "Trang không có nút Filter khả dụng").not.toBeNull();
  113 |   await button.click();
  114 | 
  115 |   await expect.poll(async () => {
  116 |     const candidate = await findFilterPanel(page);
  117 |     return isOpen(candidate);
  118 |   }, {
  119 |     message: "Nhấn Filter nhưng drawer không chuyển sang trạng thái mở",
  120 |     timeout: 10000,
  121 |   }).toBeTruthy();
  122 | 
  123 |   panel = await findFilterPanel(page);
  124 |   expect(panel).not.toBeNull();
  125 |   return panel;
  126 | }
  127 | 
  128 | async function closeFilterPanel(page, panel) {
  129 |   const panelLocator = panel || page.locator("#modernFilterPanel");
  130 |   await expect.poll(() => panelLocator.evaluate(
  131 |     (element) => element.classList.contains("oh-filter-panel--open")
  132 |   )).toBe(true);
  133 | 
  134 |   const close = await firstVisible(panelLocator.locator(".oh-filter-panel__close"))
  135 |     || await findAction(page, /^close$/i, panelLocator);
  136 |   expect(close, "Không tìm thấy nút đóng bảng bộ lọc").not.toBeNull();
  137 | 
  138 |   // The close icon may be outside the viewport because the drawer uses a
  139 |   // translateX transition. Trigger the real button handler, then check state.
  140 |   await close.click();
  141 |   await expect.poll(() => panelLocator.evaluate(
  142 |     (element) => element.classList.contains("oh-filter-panel--open")
  143 |   ), {
  144 |     message: "Drawer vẫn ở trạng thái mở sau khi nhấn Close",
  145 |     timeout: 10000,
  146 |   }).toBe(false);
  147 | }
  148 | 
  149 | async function hasVisibleLocator(locator) {
  150 |   const count = await locator.count().catch(() => 0);
  151 |   for (let i = 0; i < count; i += 1) {
  152 |     if (await locator.nth(i).isVisible().catch(() => false)) return true;
  153 |   }
  154 |   return false;
  155 | }
  156 | 
  157 | async function assertListOrEmpty(page) {
```