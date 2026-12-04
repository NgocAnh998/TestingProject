# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\attendance.spec.js >> Attendance - phạm vi Admin trên Horilla Demo >> AT16 - Attendances hiển thị bảng hoặc trạng thái không có dữ liệu
- Location: anh\tests\attendance.spec.js:112:3

# Error details

```
Error: Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng

Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng

expect(received).toBeTruthy()

Received: false

Call Log:
- Timeout 15000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "Unlock sidebar (auto-collapses on hover-out)" [ref=e5] [cursor=pointer]
      - generic [ref=e8]:
        - img "Northwind Technologies Inc." [ref=e9]
        - generic [ref=e10]:
          - generic [ref=e11]: Northwind Technologies Inc..
          - link "My Company" [ref=e12] [cursor=pointer]:
            - /url: "#"
    - navigation "Main navigation" [ref=e13]:
      - link [ref=e14] [cursor=pointer]:
        - /url: /dashboard/
        - generic [aria-hidden] [ref=e15]: Dashboard
      - button "Employee" [ref=e17] [cursor=pointer]
      - button "Attendance" [ref=e20] [cursor=pointer]
      - button "Leave" [ref=e23] [cursor=pointer]
      - button "Payroll" [ref=e26] [cursor=pointer]
      - button "Recruitment" [ref=e29] [cursor=pointer]
      - button "Onboarding" [ref=e32] [cursor=pointer]
      - button "Offboarding" [ref=e35] [cursor=pointer]
      - button "Performance" [ref=e38] [cursor=pointer]
      - button "Project" [ref=e41] [cursor=pointer]
      - button "Assets" [ref=e44] [cursor=pointer]
      - button "Tickets" [ref=e47] [cursor=pointer]
      - button "Reports" [ref=e50] [cursor=pointer]
    - generic "Horilla HR version 2.4.0" [ref=e52]: Version 2.4.0
  - generic "Quick Actions" [ref=e54] [cursor=pointer]: arrow_forward
  - generic [ref=e57]:
    - generic:
      - generic [ref=e58]:
        - list [ref=e60]:
          - listitem [ref=e61]:
            - text: 
            - link "Horilla" [ref=e62] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/?breadcrumb_nav=true
          - listitem [ref=e63]:
            - text: 
            - link "Attendance" [ref=e64] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/
          - listitem [ref=e65]:
            - link "Attendances" [ref=e66] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/attendance-view/?breadcrumb_nav=true
        - generic [ref=e67]:
          - generic [ref=e68]:
            - button " 03:17:58" [ref=e70] [cursor=pointer]:
              - generic [ref=e71]:
                - generic [ref=e72]: 
                - generic [ref=e73]: 03:17:58
            - button [ref=e74] [cursor=pointer]:
              - link "Toggle theme" [ref=e75]:
                - /url: "#"
                - generic [ref=e76]: 
            - button [ref=e77] [cursor=pointer]:
              - link "" [ref=e78]:
                - /url: /settings/system-preferences-view/
            - button "" [ref=e81] [cursor=pointer]
            - button " 1" [ref=e84] [cursor=pointer]:
              - generic [ref=e85]: 
              - generic [ref=e86]: "1"
            - button "" [ref=e89] [cursor=pointer]
          - button "user Adam Admin Online" [ref=e92] [cursor=pointer]:
            - generic [ref=e93]:
              - img "user" [ref=e95]
              - generic [ref=e98]:
                - heading "Adam Admin" [level=5] [ref=e99]
                - paragraph [ref=e100]: Online
      - generic [ref=e103]:
        - heading [level=3] [ref=e104]:
          - button "" [ref=e105] [cursor=pointer]
          - text: All Notifications
        - button "Clear All" [ref=e107] [cursor=pointer]
    - generic [ref=e111]:
      - generic [ref=e113]:
        - button "2 Attendance To Validate" [ref=e115] [cursor=pointer]:
          - generic "2 Items" [ref=e116]: "2"
          - text: Attendance To Validate
        - button "874 OT Attendances" [ref=e118] [cursor=pointer]:
          - generic "874 Items" [ref=e119]: "874"
          - text: OT Attendances
        - button "999+ Validated Attendances" [ref=e121] [cursor=pointer]:
          - generic "1063 Items" [ref=e122]: 999+
          - text: Validated Attendances
      - generic [ref=e124]:
        - generic [ref=e126]:
          - heading "Attendances" [level=3] [ref=e127]
          - generic [ref=e128]:
            - generic [ref=e129]:
              - generic [ref=e130]:
                - textbox "Search Input" [active] [ref=e131]:
                  - /placeholder: Search
                - generic [ref=e132]: 
              - generic [ref=e133]:
                - button [ref=e134] [cursor=pointer]:
                  - img "Filter" [ref=e135]
                  - text: Filter
                - generic [ref=e136]:
                  - generic [ref=e137]:
                    - heading "Filter Attendances" [level=3] [ref=e138]
                    - button "Close" [ref=e139] [cursor=pointer]
                  - textbox "Find a filter" [ref=e145]
                  - generic [ref=e147]:
                    - generic [ref=e148]:
                      - generic [ref=e151]:
                        - generic [ref=e152]: Name or Badge ID
                        - textbox "Name or Badge ID" [ref=e153]:
                          - /placeholder: e.g. John, PEP01, PEP02
                      - generic [ref=e154]:
                        - generic [ref=e155] [cursor=pointer]: Work Info
                        - generic [ref=e163]:
                          - generic [ref=e165]:
                            - generic [ref=e166]: Employee
                            - listbox [aria-hidden] [ref=e167]
                            - combobox [ref=e170]:
                              - list [ref=e171]:
                                - listitem [ref=e172]:
                                  - searchbox "Search employee..." [ref=e173]
                          - generic [ref=e175]:
                            - generic [ref=e176]: Department
                            - listbox [aria-hidden] [ref=e177]
                            - combobox [ref=e180]:
                              - list [ref=e181]:
                                - listitem [ref=e182]:
                                  - searchbox "Select department..." [ref=e183]
                          - generic [ref=e185]:
                            - generic [ref=e186]: Job Position
                            - listbox [aria-hidden] [ref=e187]
                            - combobox [ref=e190]:
                              - list [ref=e191]:
                                - listitem [ref=e192]:
                                  - searchbox "Select job position..." [ref=e193]
                          - generic [ref=e195]:
                            - generic [ref=e196]: Reporting Manager
                            - listbox [aria-hidden] [ref=e197]
                            - combobox [ref=e200]:
                              - list [ref=e201]:
                                - listitem [ref=e202]:
                                  - searchbox "Search employee..." [ref=e203]
                          - generic [ref=e205]:
                            - generic [ref=e206]: Company
                            - listbox [aria-hidden] [ref=e207]
                            - combobox [ref=e210]:
                              - list [ref=e211]:
                                - listitem [ref=e212]:
                                  - searchbox "Select company..." [ref=e213]
                          - generic [ref=e215]:
                            - generic [ref=e216]: Shift
                            - listbox [aria-hidden] [ref=e217]
                            - combobox [ref=e220]:
                              - list [ref=e221]:
                                - listitem [ref=e222]:
                                  - searchbox "Select shift..." [ref=e223]
                          - generic [ref=e225]:
                            - generic [ref=e226]: Work Type
                            - listbox [aria-hidden] [ref=e227]
                            - combobox [ref=e230]:
                              - list [ref=e231]:
                                - listitem [ref=e232]:
                                  - searchbox "Select work type..." [ref=e233]
                          - generic [ref=e235]:
                            - generic [ref=e236]: Work Location
                            - textbox "Work Location" [ref=e237]
                      - generic [ref=e238]:
                        - generic [ref=e239] [cursor=pointer]: Attendance
                        - generic [ref=e256]:
                          - generic [ref=e258]:
                            - generic [ref=e259]: Attendance Date
                            - textbox "Attendance Date" [ref=e260]:
                              - /placeholder: Attendance date
                          - generic [ref=e262]:
                            - generic [ref=e263]: Min Hour
                            - textbox "Min Hour" [ref=e264]:
                              - /placeholder: Minimum Hour
                          - generic [ref=e266]:
                            - generic [ref=e267]: Validated?
                            - generic [ref=e268]:
                              - generic [ref=e269] [cursor=pointer]:
                                - radio "Any" [checked]
                                - generic [ref=e270]: Any
                              - generic [ref=e271] [cursor=pointer]:
                                - radio "Yes"
                                - generic [ref=e272]: "Yes"
                              - generic [ref=e273] [cursor=pointer]:
                                - radio "No"
                                - generic [ref=e274]: "No"
                          - generic [ref=e276]:
                            - generic [ref=e277]: On Time?
                            - generic [ref=e278]:
                              - generic [ref=e279] [cursor=pointer]:
                                - radio "Any" [checked]
                                - generic [ref=e280]: Any
                              - generic [ref=e281] [cursor=pointer]:
                                - radio "Yes"
                                - generic [ref=e282]: "Yes"
                              - generic [ref=e283] [cursor=pointer]:
                                - radio "No"
                                - generic [ref=e284]: "No"
                          - generic [ref=e286]:
                            - generic [ref=e287]: OT Approved?
                            - generic [ref=e288]:
                              - generic [ref=e289] [cursor=pointer]:
                                - radio "Any" [checked]
                                - generic [ref=e290]: Any
                              - generic [ref=e291] [cursor=pointer]:
                                - radio "Yes"
                                - generic [ref=e292]: "Yes"
                              - generic [ref=e293] [cursor=pointer]:
                                - radio "No"
                                - generic [ref=e294]: "No"
                      - generic [ref=e295]:
                        - generic [ref=e296] [cursor=pointer]: Advanced
                        - generic [ref=e305]:
                          - generic [ref=e306]:
                            - generic [ref=e307]:
                              - generic [ref=e308]:
                                - generic [ref=e309]: Attendance From
                                - textbox "Attendance From" [ref=e310]:
                                  - /placeholder: Attendance date is greater than or equal to
                              - generic [ref=e311]:
                                - generic [ref=e312]: At Work Greater or Equal
                                - textbox "At Work Greater or Equal" [ref=e313]:
                                  - /placeholder: At work second is greater than or equal to
                            - generic [ref=e314]:
                              - generic [ref=e315]:
                                - generic [ref=e316]: Attendance Till
                                - textbox "Attendance Till" [ref=e317]:
                                  - /placeholder: Attendance date is less than or equal to
                              - generic [ref=e318]:
                                - generic [ref=e319]: At Work Lesser or Equal
                                - textbox "At Work Lesser or Equal" [ref=e320]:
                                  - /placeholder: At work second is less than or equal to
                          - button "+ Add filter" [ref=e324] [cursor=pointer]
                    - generic [ref=e325]: Group By
                  - generic [ref=e333]:
                    - button "Clear all" [ref=e334] [cursor=pointer]
                    - button "Apply" [ref=e339] [cursor=pointer]
            - button [ref=e345] [cursor=pointer]:
              - img "Actions" [ref=e346]
              - text: Actions
            - generic [ref=e347] [cursor=pointer]:
              - img "Create" [ref=e348]
              - text: Create
        - generic [ref=e350]:
          - paragraph [ref=e351]: The request took too long to respond.
          - button "Retry" [ref=e352] [cursor=pointer]
  - log [ref=e353]
```

# Test source

```ts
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
  158 |   // Một số trang Horilla nạp bảng bằng AJAX sau khi DOM đã sẵn sàng.
  159 |   // Chờ cấu trúc danh sách hoặc trạng thái rỗng thay vì kiểm tra ngay lập tức.
  160 |   const structured = page.locator([
  161 |     "table:visible",
  162 |     "[role=table]:visible",
  163 |     "[role=grid]:visible",
  164 |     "[role=row]:visible",
  165 |     ".oh-sticky-table:visible",
  166 |     ".oh-sticky-table__tr:visible",
  167 |     "[class*=oh-table]:visible",
  168 |     "[class*=table-responsive]:visible",
  169 |     "[class*=kanban]:visible",
  170 |     "[class*=pipeline]:visible",
  171 |     "[class*=list-view]:visible",
  172 |     "[class*=oh-card]:visible",
  173 |     "[class*=card-container]:visible",
  174 |     "[class*=attendance-list]:visible",
  175 |     ".list-group:visible",
  176 |     ".pagination:visible",
  177 |     ".apexcharts-canvas:visible",
  178 |     "canvas:visible",
  179 |   ].join(", "));
  180 |   const emptyPattern = /no data|no records|no results|no .* (found|available)|empty|không có dữ liệu|không tìm thấy|chưa có/i;
  181 | 
  182 |   await expect.poll(async () => {
  183 |     const body = (await page.locator("body").innerText().catch(() => "")).replace(/\s+/g, " ");
  184 |     return (await hasVisibleLocator(structured)) || emptyPattern.test(body);
  185 |   }, {
  186 |     message: "Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng",
  187 |     timeout: 15000,
  188 |     intervals: [250, 500, 1000, 1500],
> 189 |   }).toBeTruthy();
      |      ^ Error: Trang không hiển thị bảng, danh sách, card/kanban, biểu đồ hoặc trạng thái rỗng
  190 | }
  191 | 
  192 | async function assertNoApplicationError(page) {
  193 |   const body = await page.locator("body").innerText().catch(() => "");
  194 |   expect(body, "Website hiển thị lỗi ứng dụng").not.toMatch(APP_ERROR);
  195 | }
  196 | 
  197 | async function reloadAndVerify(page, route) {
  198 |   await page.reload({ waitUntil: "domcontentloaded", timeout: 45000 });
  199 |   await expect.poll(() => new URL(page.url()).pathname, {
  200 |     message: "Sau khi tải lại, website chuyển khỏi URL kiểm thử",
  201 |     timeout: 15000,
  202 |   }).toBe(route);
  203 |   await waitForPageContent(page, route.includes("attendance") ? "Attendance" : route.includes("onboarding") ? "Onboarding" : "Offboarding", route);
  204 |   await assertNoApplicationError(page);
  205 | }
  206 | 
  207 | module.exports = {
  208 |   openPage,
  209 |   firstVisible,
  210 |   findAction,
  211 |   findSearch,
  212 |   findFilterPanel,
  213 |   openFilterPanel,
  214 |   closeFilterPanel,
  215 |   assertListOrEmpty,
  216 |   assertNoApplicationError,
  217 |   reloadAndVerify,
  218 |   escapeRegExp,
  219 | };
  220 | 
```