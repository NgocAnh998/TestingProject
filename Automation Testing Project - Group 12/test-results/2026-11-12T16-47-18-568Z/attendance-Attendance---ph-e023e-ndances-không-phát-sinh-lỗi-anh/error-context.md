# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\attendance.spec.js >> Attendance - phạm vi Admin trên Horilla Demo >> AT13 - Tải lại My Attendances không phát sinh lỗi
- Location: anh\tests\attendance.spec.js:95:3

# Error details

```
Error: Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - generic [ref=f2e3]:
    - generic [ref=f2e4]:
      - button "Unlock sidebar (auto-collapses on hover-out)" [ref=f2e5] [cursor=pointer]
      - generic [ref=f2e8]:
        - img "مدرسة إشراقة الغد" [ref=f2e9]
        - generic [ref=f2e10]:
          - generic [ref=f2e11]: مدرسة إشراقة الغد.
          - link "My Company" [ref=f2e12] [cursor=pointer]:
            - /url: "#"
    - navigation "Main navigation" [ref=f2e13]:
      - link [ref=f2e14] [cursor=pointer]:
        - /url: /dashboard/
        - generic [aria-hidden] [ref=f2e15]: Dashboard
      - button "Employee" [ref=f2e17] [cursor=pointer]
      - button "Attendance" [ref=f2e20] [cursor=pointer]
      - button "Leave" [ref=f2e23] [cursor=pointer]
      - button "Payroll" [ref=f2e26] [cursor=pointer]
      - button "Recruitment" [ref=f2e29] [cursor=pointer]
      - button "Onboarding" [ref=f2e32] [cursor=pointer]
      - button "Offboarding" [ref=f2e35] [cursor=pointer]
      - button "Performance" [ref=f2e38] [cursor=pointer]
      - button "Project" [ref=f2e41] [cursor=pointer]
      - button "Assets" [ref=f2e44] [cursor=pointer]
      - button "Tickets" [ref=f2e47] [cursor=pointer]
      - button "Reports" [ref=f2e50] [cursor=pointer]
    - generic "Horilla HR version 2.4.0" [ref=f2e52]: Version 2.4.0
  - generic "Quick Actions" [ref=f2e54] [cursor=pointer]: arrow_forward
  - generic [ref=f2e57]:
    - generic:
      - generic [ref=f2e58]:
        - list [ref=f2e60]:
          - listitem [ref=f2e61]:
            - text: 
            - link "Horilla" [ref=f2e62] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/?breadcrumb_nav=true
          - listitem [ref=f2e63]:
            - text: 
            - link "Attendance" [ref=f2e64] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/
          - listitem [ref=f2e65]:
            - link "My Attendances" [ref=f2e66] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/view-my-attendance/?breadcrumb_nav=true
        - generic [ref=f2e67]:
          - generic [ref=f2e68]:
            - button " 05:51:32" [ref=f2e70] [cursor=pointer]:
              - generic [ref=f2e71]:
                - generic [ref=f2e72]: 
                - generic [ref=f2e73]: 05:51:32
            - button [ref=f2e74] [cursor=pointer]:
              - link "Toggle theme" [ref=f2e75]:
                - /url: "#"
                - generic [ref=f2e76]: 
            - button [ref=f2e77] [cursor=pointer]:
              - link "" [ref=f2e78]:
                - /url: /settings/system-preferences-view/
            - button "" [ref=f2e81] [cursor=pointer]
            - button "" [ref=f2e84] [cursor=pointer]
            - button "" [ref=f2e87] [cursor=pointer]
          - button "user Adam Admin Online" [ref=f2e90] [cursor=pointer]:
            - generic [ref=f2e91]:
              - img "user" [ref=f2e93]
              - generic [ref=f2e96]:
                - heading "Adam Admin" [level=5] [ref=f2e97]
                - paragraph [ref=f2e98]: Online
      - generic [ref=f2e101]:
        - heading [level=3] [ref=f2e102]:
          - button "" [ref=f2e103] [cursor=pointer]
          - text: All Notifications
        - button "Clear All" [ref=f2e105] [cursor=pointer]
    - generic [ref=f2e108]:
      - heading "My Attendances" [level=3] [ref=f2e109]
      - generic [ref=f2e111]:
        - generic: 
        - generic [ref=f2e113]:
          - button [ref=f2e114] [cursor=pointer]:
            - img "Filter" [ref=f2e115]
            - text: Filter
          - generic [ref=f2e116]:
            - generic [ref=f2e117]:
              - heading "Filter My Attendances" [level=3] [ref=f2e118]
              - button "Close" [ref=f2e119] [cursor=pointer]
            - textbox "Find a filter" [ref=f2e125]
            - generic [ref=f2e127]:
              - generic [ref=f2e128]:
                - generic [ref=f2e129]:
                  - generic [ref=f2e130] [cursor=pointer]: Attendance
                  - generic [ref=f2e147]:
                    - generic [ref=f2e149]:
                      - generic [ref=f2e150]: Attendance Date
                      - textbox "Attendance Date" [ref=f2e151]:
                        - /placeholder: Attendance date
                    - generic [ref=f2e153]:
                      - generic [ref=f2e154]: Min Hour
                      - textbox "Min Hour" [ref=f2e155]:
                        - /placeholder: Minimum Hour
                    - generic [ref=f2e157]:
                      - generic [ref=f2e158]: Validated?
                      - generic [ref=f2e159]:
                        - generic [ref=f2e160] [cursor=pointer]:
                          - radio "Any" [checked]
                          - generic [ref=f2e161]: Any
                        - generic [ref=f2e162] [cursor=pointer]:
                          - radio "Yes"
                          - generic [ref=f2e163]: "Yes"
                        - generic [ref=f2e164] [cursor=pointer]:
                          - radio "No"
                          - generic [ref=f2e165]: "No"
                    - generic [ref=f2e167]:
                      - generic [ref=f2e168]: OT Approved?
                      - generic [ref=f2e169]:
                        - generic [ref=f2e170] [cursor=pointer]:
                          - radio "Any" [checked]
                          - generic [ref=f2e171]: Any
                        - generic [ref=f2e172] [cursor=pointer]:
                          - radio "Yes"
                          - generic [ref=f2e173]: "Yes"
                        - generic [ref=f2e174] [cursor=pointer]:
                          - radio "No"
                          - generic [ref=f2e175]: "No"
                    - generic [ref=f2e177]:
                      - generic [ref=f2e178]: Requested?
                      - generic [ref=f2e179]:
                        - generic [ref=f2e180] [cursor=pointer]:
                          - radio "Any" [checked]
                          - generic [ref=f2e181]: Any
                        - generic [ref=f2e182] [cursor=pointer]:
                          - radio "Yes"
                          - generic [ref=f2e183]: "Yes"
                        - generic [ref=f2e184] [cursor=pointer]:
                          - radio "No"
                          - generic [ref=f2e185]: "No"
                    - generic [ref=f2e187]:
                      - generic [ref=f2e188]: Approved Request?
                      - generic [ref=f2e189]:
                        - generic [ref=f2e190] [cursor=pointer]:
                          - radio "Any" [checked]
                          - generic [ref=f2e191]: Any
                        - generic [ref=f2e192] [cursor=pointer]:
                          - radio "Yes"
                          - generic [ref=f2e193]: "Yes"
                        - generic [ref=f2e194] [cursor=pointer]:
                          - radio "No"
                          - generic [ref=f2e195]: "No"
                - generic [ref=f2e196]:
                  - generic [ref=f2e197] [cursor=pointer]: Advanced
                  - generic [ref=f2e206]:
                    - generic [ref=f2e207]:
                      - generic [ref=f2e208]:
                        - generic [ref=f2e209]:
                          - generic [ref=f2e210]: Attendance From
                          - textbox "Attendance From" [ref=f2e211]:
                            - /placeholder: Attendance date is greater than or equal to
                        - generic [ref=f2e212]:
                          - generic [ref=f2e213]: At Work Greater or Equal
                          - textbox "At Work Greater or Equal" [ref=f2e214]:
                            - /placeholder: At work second is greater than or equal to
                      - generic [ref=f2e215]:
                        - generic [ref=f2e216]:
                          - generic [ref=f2e217]: Attendance Till
                          - textbox "Attendance Till" [ref=f2e218]:
                            - /placeholder: Attendance date is less than or equal to
                        - generic [ref=f2e219]:
                          - generic [ref=f2e220]: At Work Lesser or Equal
                          - textbox "At Work Lesser or Equal" [ref=f2e221]:
                            - /placeholder: At work second is less than or equal to
                    - button "+ Add filter" [ref=f2e225] [cursor=pointer]
              - generic [ref=f2e226]: Group By
            - generic [ref=f2e234]:
              - button "Clear all" [ref=f2e235] [cursor=pointer]
              - button "Apply" [ref=f2e240] [cursor=pointer]
  - log [ref=f2e245]
```

# Test source

```ts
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
> 147 |   ).toBeTruthy();
      |     ^ Error: Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng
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
  165 | module.exports = {
  166 |   openPage,
  167 |   firstVisible,
  168 |   findAction,
  169 |   findSearch,
  170 |   findFilterPanel,
  171 |   openFilterPanel,
  172 |   assertListOrEmpty,
  173 |   assertNoApplicationError,
  174 |   reloadAndVerify,
  175 |   escapeRegExp,
  176 | };
  177 | 
```