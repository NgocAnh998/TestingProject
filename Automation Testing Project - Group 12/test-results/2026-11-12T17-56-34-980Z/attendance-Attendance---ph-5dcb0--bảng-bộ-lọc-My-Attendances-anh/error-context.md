# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\attendance.spec.js >> Attendance - phạm vi Admin trên Horilla Demo >> AT09 - Đóng bảng bộ lọc My Attendances
- Location: anh\tests\attendance.spec.js:70:3

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  getByRole('heading', { name: /^filter\b/i }).first().locator('xpath=ancestor::div[.//input or .//select or .//textarea][1]').first()
Expected: hidden
Received: visible
Timeout:  10000ms

Call log:
  - Expect "toBeHidden" getByRole('heading', { name: /^filter\b/i }).first().locator('xpath=ancestor::div[.//input or .//select or .//textarea][1]').first() with timeout 10000ms
  - waiting for getByRole('heading', { name: /^filter\b/i }).first().locator('xpath=ancestor::div[.//input or .//select or .//textarea][1]').first()
    23 × locator resolved to <div id="modernFilterPanel" class="oh-filter-panel">…</div>
       - unexpected value "visible"

```

```yaml
- heading "Filter My Attendances" [level=3]
- button "Close":
  - img
- textbox "Find a filter"
- img:
  - img
- text: Attendance Attendance Date
- textbox "Attendance Date":
  - /placeholder: Attendance date
- text: Min Hour
- textbox "Min Hour":
  - /placeholder: Minimum Hour
- text: Validated?
- radio "Any" [checked]
- text: Any
- radio "Yes"
- text: "Yes"
- radio "No"
- text: No OT Approved?
- radio "Any" [checked]
- text: Any
- radio "Yes"
- text: "Yes"
- radio "No"
- text: No Requested?
- radio "Any" [checked]
- text: Any
- radio "Yes"
- text: "Yes"
- radio "No"
- text: No Approved Request?
- radio "Any" [checked]
- text: Any
- radio "Yes"
- text: "Yes"
- radio "No"
- text: "No"
- img:
  - img
- text: Advanced Attendance From
- textbox "Attendance From":
  - /placeholder: Attendance date is greater than or equal to
- text: At Work Greater or Equal
- textbox "At Work Greater or Equal":
  - /placeholder: At work second is greater than or equal to
- text: Attendance Till
- textbox "Attendance Till":
  - /placeholder: Attendance date is less than or equal to
- text: At Work Lesser or Equal
- textbox "At Work Lesser or Equal":
  - /placeholder: At work second is less than or equal to
- button "+ Add filter"
- img:
  - img
- text: Group By
- button "Clear all":
  - img
  - text: Clear all
- button "Apply":
  - img
  - text: Apply
```

# Test source

```ts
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
  123 |   // Một số trang Horilla nạp bảng bằng AJAX sau khi DOM đã sẵn sàng.
  124 |   // Chờ cấu trúc danh sách hoặc trạng thái rỗng thay vì kiểm tra ngay lập tức.
  125 |   const structured = page.locator([
  126 |     "table:visible",
  127 |     "[role=table]:visible",
  128 |     "[role=grid]:visible",
  129 |     "[role=row]:visible",
  130 |     ".oh-sticky-table:visible",
  131 |     ".oh-sticky-table__tr:visible",
  132 |     "[class*=oh-table]:visible",
  133 |     "[class*=table-responsive]:visible",
  134 |     "[class*=kanban]:visible",
  135 |     "[class*=pipeline]:visible",
  136 |     "[class*=list-view]:visible",
  137 |     "[class*=oh-card]:visible",
  138 |     "[class*=card-container]:visible",
  139 |     "[class*=attendance-list]:visible",
  140 |     ".list-group:visible",
  141 |     ".pagination:visible",
  142 |     ".apexcharts-canvas:visible",
  143 |     "canvas:visible",
  144 |   ].join(", "));
  145 |   const emptyPattern = /no data|no records|no results|no .* (found|available)|empty|không có dữ liệu|không tìm thấy|chưa có/i;
  146 | 
  147 |   await expect.poll(async () => {
  148 |     const body = (await page.locator("body").innerText().catch(() => "")).replace(/\s+/g, " ");
  149 |     return (await hasVisibleLocator(structured)) || emptyPattern.test(body);
  150 |   }, {
  151 |     message: "Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng",
  152 |     timeout: 15000,
  153 |     intervals: [250, 500, 1000, 1500],
  154 |   }).toBeTruthy();
  155 | }
  156 | 
  157 | async function closeFilterPanel(page, panel) {
  158 |   // Nút đóng filter drawer của Horilla đôi khi nằm ngoài viewport dù drawer đang mở.
  159 |   // Dùng selector đặc trưng và force click để không bị lỗi do vị trí cuộn.
  160 |   const close = await firstVisible(page.locator(".oh-filter-panel__close"))
  161 |     || await findAction(page, /^close$/i, panel || page);
  162 | 
  163 |   expect(close, "Không tìm thấy nút đóng bảng bộ lọc").not.toBeNull();
  164 |   // Gọi click trực tiếp trên DOM vì locator.click không thể cuộn nút vào viewport ở một số layout.
  165 |   await close.evaluate((element) => element.click());
> 166 |   await expect(panel || page.locator(".oh-filter-panel")).toBeHidden({ timeout: 10000 });
      |                                                           ^ Error: expect(locator).toBeHidden() failed
  167 | }
  168 | 
  169 | async function assertNoApplicationError(page) {
  170 |   const body = await page.locator("body").innerText().catch(() => "");
  171 |   expect(body, "Website hiển thị lỗi ứng dụng").not.toMatch(APP_ERROR);
  172 | }
  173 | 
  174 | async function reloadAndVerify(page, route) {
  175 |   await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
  176 |   await expect.poll(() => new URL(page.url()).pathname, {
  177 |     message: "Sau khi tải lại, website chuyển khỏi URL kiểm thử",
  178 |     timeout: 15000,
  179 |   }).toBe(route);
  180 |   await waitForPageContent(page, route.includes("attendance") ? "Attendance" : route.includes("onboarding") ? "Onboarding" : "Offboarding", route);
  181 |   await assertNoApplicationError(page);
  182 | }
  183 | 
  184 | module.exports = {
  185 |   openPage,
  186 |   firstVisible,
  187 |   findAction,
  188 |   findSearch,
  189 |   findFilterPanel,
  190 |   openFilterPanel,
  191 |   closeFilterPanel,
  192 |   assertListOrEmpty,
  193 |   assertNoApplicationError,
  194 |   reloadAndVerify,
  195 |   escapeRegExp,
  196 | };
  197 | 
```