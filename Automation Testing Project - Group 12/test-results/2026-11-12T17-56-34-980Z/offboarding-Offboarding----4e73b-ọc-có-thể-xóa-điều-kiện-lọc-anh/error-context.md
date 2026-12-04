# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\offboarding.spec.js >> Offboarding - phạm vi Admin trên Horilla Demo >> OF15 - Bộ lọc có thể xóa điều kiện lọc
- Location: anh\tests\offboarding.spec.js:127:3

# Error details

```
Error: locator.click: Element is outside of the viewport
Call log:
  - waiting for getByRole('heading', { name: /^filter\b/i }).first().locator('xpath=ancestor::div[.//input or .//select or .//textarea][1]').first().getByRole('button', { name: /clear all/i }).first()
    - locator resolved to <button type="button" class="oh-filter-panel__clear" onclick="clearAllFilter(this)">…</button>
  - attempting click action
    - scrolling into view if needed
    - done scrolling

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - button "Unlock sidebar (auto-collapses on hover-out)" [ref=e5] [cursor=pointer]
      - generic [ref=e8]:
        - img "مدرسة إشراقة الغد" [ref=e9]
        - generic [ref=e10]:
          - generic [ref=e11]: مدرسة إشراقة الغد.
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
            - link "Offboarding" [ref=e64] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/offboarding/
          - listitem [ref=e65]:
            - link "Pipeline" [ref=e66] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/offboarding/offboarding-pipeline/?breadcrumb_nav=true
        - generic [ref=e67]:
          - generic [ref=e68]:
            - button " 07:07:18" [ref=e70] [cursor=pointer]:
              - generic [ref=e71]:
                - generic [ref=e72]: 
                - generic [ref=e73]: 07:07:18
            - button [ref=e74] [cursor=pointer]:
              - link "Toggle theme" [ref=e75]:
                - /url: "#"
                - generic [ref=e76]: 
            - button [ref=e77] [cursor=pointer]:
              - link "" [ref=e78]:
                - /url: /settings/system-preferences-view/
            - button "" [ref=e81] [cursor=pointer]
            - button "" [ref=e84] [cursor=pointer]
            - button "" [ref=e87] [cursor=pointer]
          - button "user Adam Admin Online" [ref=e90] [cursor=pointer]:
            - generic [ref=e91]:
              - img "user" [ref=e93]
              - generic [ref=e96]:
                - heading "Adam Admin" [level=5] [ref=e97]
                - paragraph [ref=e98]: Online
      - generic [ref=e101]:
        - heading [level=3] [ref=e102]:
          - button "" [ref=e103] [cursor=pointer]
          - text: All Notifications
        - button "Clear All" [ref=e105] [cursor=pointer]
    - generic [ref=e107]:
      - generic [ref=e109]:
        - heading "Exit Process" [level=3] [ref=e110]
        - generic [ref=e111]:
          - generic [ref=e112]:
            - generic [ref=e113]:
              - textbox "Search Input" [active] [ref=e114]:
                - /placeholder: Search
              - generic [ref=e115]: 
            - generic [ref=e116]:
              - listitem "List" [ref=e117]
              - listitem "Card" [ref=e126]
            - generic [ref=e135]:
              - button [ref=e136] [cursor=pointer]:
                - img "Filter" [ref=e137]
                - text: Filter
              - generic [ref=e138]:
                - generic [ref=e139]:
                  - heading "Filter Exit Process" [level=3] [ref=e140]
                  - button "Close" [ref=e141] [cursor=pointer]
                - textbox "Find a filter" [ref=e147]
                - generic [ref=e150]:
                  - generic [ref=e151]:
                    - generic [ref=e152] [cursor=pointer]: Employee
                    - generic [ref=e162]:
                      - generic [ref=e164]:
                        - generic [ref=e165]: Department
                        - listbox [aria-hidden] [ref=e166]
                        - combobox [ref=e169]:
                          - list [ref=e170]:
                            - listitem [ref=e171]:
                              - searchbox "Select department..." [ref=e172]
                      - generic [ref=e174]:
                        - generic [ref=e175]: Job Position
                        - listbox [aria-hidden] [ref=e176]
                        - combobox [ref=e179]:
                          - list [ref=e180]:
                            - listitem [ref=e181]:
                              - searchbox "Select job position..." [ref=e182]
                      - generic [ref=e184]:
                        - generic [ref=e185]: Job Role
                        - listbox [aria-hidden] [ref=e186]
                        - combobox [ref=e189]:
                          - list [ref=e190]:
                            - listitem [ref=e191]:
                              - searchbox "Select job role..." [ref=e192]
                      - generic [ref=e194]:
                        - generic [ref=e195]: Employee Type
                        - listbox [aria-hidden] [ref=e196]
                        - combobox [ref=e199]:
                          - list [ref=e200]:
                            - listitem [ref=e201]:
                              - searchbox "Select employee type..." [ref=e202]
                      - generic [ref=e204]:
                        - generic [ref=e205]: Shift
                        - listbox [aria-hidden] [ref=e206]
                        - combobox [ref=e209]:
                          - list [ref=e210]:
                            - listitem [ref=e211]:
                              - searchbox "Select shift..." [ref=e212]
                      - generic [ref=e214]:
                        - generic [ref=e215]: Work Type
                        - listbox [aria-hidden] [ref=e216]
                        - combobox [ref=e219]:
                          - list [ref=e220]:
                            - listitem [ref=e221]:
                              - searchbox "Select work type..." [ref=e222]
                  - generic [ref=e223]:
                    - generic [ref=e224] [cursor=pointer]: Offboarding
                    - generic [ref=e231]:
                      - generic [ref=e233]:
                        - generic [ref=e234]: Managers
                        - listbox [aria-hidden] [ref=e235]:
                          - option [disabled] [ref=e236]: "---Choose Managers---"
                        - combobox [ref=e239]:
                          - list [ref=e240]:
                            - listitem [ref=e241]:
                              - searchbox "Search employee..." [ref=e242]
                      - generic [ref=e244]:
                        - generic [ref=e245]: Status
                        - combobox [aria-hidden] [ref=e246]
                        - combobox [ref=e249] [cursor=pointer]:
                          - textbox [ref=e250]
                  - generic [ref=e251]:
                    - generic [ref=e252] [cursor=pointer]: Stage
                    - generic [ref=e260]:
                      - generic [ref=e262]:
                        - generic [ref=e263]: Offboarding
                        - listbox [aria-hidden] [ref=e264]
                        - combobox [ref=e267]:
                          - list [ref=e268]:
                            - listitem [ref=e269]:
                              - searchbox "Select offboarding..." [ref=e270]
                      - generic [ref=e272]:
                        - generic [ref=e273]: Stage Type
                        - combobox [aria-hidden] [ref=e274]
                        - combobox [ref=e277] [cursor=pointer]:
                          - textbox [ref=e278]
                  - generic [ref=e279]:
                    - generic [ref=e280] [cursor=pointer]: Advanced
                    - generic [ref=e290]:
                      - generic [ref=e291]:
                        - generic [ref=e292]: Employee
                        - button "+ Add filter" [ref=e294] [cursor=pointer]
                      - generic [ref=e295]:
                        - generic [ref=e296]: Offboarding
                        - button "+ Add filter" [ref=e298] [cursor=pointer]
                      - generic [ref=e299]:
                        - generic [ref=e300]: Stage
                        - button "+ Add filter" [ref=e302] [cursor=pointer]
                - generic [ref=e303]:
                  - button "Clear all" [ref=e304] [cursor=pointer]
                  - button "Apply" [ref=e309] [cursor=pointer]
          - generic [ref=e314] [cursor=pointer]:
            - img "Create" [ref=e315]
            - text: Create
      - generic [ref=e316]:
        - button "10 Voluntary Exit" [ref=e321] [cursor=pointer]:
          - generic "10 Employees" [ref=e322]: "10"
          - text: Voluntary Exit
        - generic [ref=e324]:
          - generic [ref=e326]:
            - generic [ref=e327]: Voluntary Exit
            - generic [ref=e329]:
              - button [ref=e331] [cursor=pointer]:
                - img "Actions" [ref=e332]
                - text: Actions
              - generic [ref=e333] [cursor=pointer]:
                - img "Create" [ref=e334]
                - text: Add
          - generic [ref=e336]:
            - generic [ref=e338]:
              - generic [ref=e340] [cursor=pointer]:
                - generic [ref=e341]: "1"
                - text: Notice Period
              - generic [ref=e348]:
                - generic [ref=e349]:
                  - button "Select (1)" [ref=e351] [cursor=pointer]
                  - button [ref=e354] [cursor=pointer]:
                    - img "Actions" [ref=e355]
                    - text: Actions
                - table [ref=e358]:
                  - rowgroup [ref=e359]:
                    - row [ref=e360]:
                      - columnheader [ref=e361]:
                        - checkbox "Select All" [ref=e363] [cursor=pointer]
                      - columnheader "Employee" [ref=e364]
                      - columnheader "Notice Period" [ref=e368]
                      - columnheader "Start Date" [ref=e372]
                      - columnheader "End Date" [ref=e376]
                      - columnheader "Stage" [ref=e380]
                      - columnheader "Created At" [ref=e384]
                      - columnheader "Task Status" [ref=e388]
                      - columnheader "Acknowledge resignation" [ref=e392]:
                        - generic [ref=e396]:
                          - generic [ref=e397]: Acknowledge resignation
                          - generic [ref=e398]:
                            - button "Edit" [ref=e399] [cursor=pointer]
                            - generic "Delete" [ref=e405] [cursor=pointer]
                      - columnheader "Share notice period terms" [ref=e411]:
                        - generic [ref=e415]:
                          - generic [ref=e416]: Share notice period terms
                          - generic [ref=e417]:
                            - button "Edit" [ref=e418] [cursor=pointer]
                            - generic "Delete" [ref=e424] [cursor=pointer]
                      - columnheader [ref=e430]:
                        - button "Task" [ref=e434] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e439]:
                        - generic [ref=e440]:
                          - generic [ref=e441]: Actions
                          - button "Customize columns" [ref=e442] [cursor=pointer]
                  - rowgroup [ref=e450]:
                    - row [ref=e451] [cursor=pointer]:
                      - cell [ref=e452]:
                        - checkbox "Select Row" [ref=e454]
                      - cell "Natalie Cohen (NTI0021)" [ref=e455]:
                        - generic "Natalie Cohen (NTI0021)" [ref=e458]
                      - cell "In 1 week, 4 days" [ref=e459]
                      - cell "2026-09-24" [ref=e461]
                      - cell "2026-11-23" [ref=e463]
                      - cell [ref=e465]:
                        - combobox [ref=e468]:
                          - option "Notice Period" [selected]
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived"
                      - cell "2026-11-12" [ref=e469]
                      - cell "0 / 2" [ref=e471]:
                        - generic "0 / 2" [ref=e472]:
                          - generic "Completed 0 of 2 tasks" [ref=e473]: 0 / 2
                      - cell [ref=e474]:
                        - combobox [ref=e477]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck" [selected]
                          - option "Completed"
                      - cell [ref=e478]:
                        - combobox [ref=e481]:
                          - option "Todo"
                          - option "In progress" [selected]
                          - option "Stuck"
                          - option "Completed"
                      - cell [ref=e482]
                      - cell [ref=e483]:
                        - generic [ref=e484]:
                          - button "Send Mail" [ref=e485]
                          - button "Notes" [ref=e491]
                          - button "Show managing records" [ref=e499]
                          - generic "Edit" [ref=e507]
                          - generic "Delete" [ref=e513]
            - generic [ref=e520]:
              - generic [ref=e522] [cursor=pointer]:
                - generic [ref=e523]: "1"
                - text: Exit interview
              - generic [ref=e530]:
                - generic [ref=e531]:
                  - button "Select (1)" [ref=e533] [cursor=pointer]
                  - button [ref=e536] [cursor=pointer]:
                    - img "Actions" [ref=e537]
                    - text: Actions
                - table [ref=e540]:
                  - rowgroup [ref=e541]:
                    - row [ref=e542]:
                      - columnheader [ref=e543]:
                        - checkbox "Select All" [ref=e545] [cursor=pointer]
                      - columnheader "Employee" [ref=e546]
                      - columnheader "Notice Period" [ref=e550]
                      - columnheader "Start Date" [ref=e554]
                      - columnheader "End Date" [ref=e558]
                      - columnheader "Stage" [ref=e562]
                      - columnheader "Created At" [ref=e566]
                      - columnheader "Task Status" [ref=e570]
                      - columnheader "Schedule exit interview" [ref=e574]:
                        - generic [ref=e578]:
                          - generic [ref=e579]: Schedule exit interview
                          - generic [ref=e580]:
                            - button "Edit" [ref=e581] [cursor=pointer]
                            - generic "Delete" [ref=e587] [cursor=pointer]
                      - columnheader [ref=e593]:
                        - button "Task" [ref=e597] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e602]:
                        - generic [ref=e603]:
                          - generic [ref=e604]: Actions
                          - button "Customize columns" [ref=e605] [cursor=pointer]
                  - rowgroup [ref=e613]:
                    - row [ref=e614] [cursor=pointer]:
                      - cell [ref=e615]:
                        - checkbox "Select Row" [ref=e617]
                      - cell "Grace Sullivan (NTI0019)" [ref=e618]:
                        - generic "Grace Sullivan (NTI0019)" [ref=e621]
                      - cell "Notice period ended" [ref=e622]
                      - cell "2026-08-21" [ref=e624]
                      - cell "2026-10-20" [ref=e626]
                      - cell [ref=e628]:
                        - combobox [ref=e631]:
                          - option "Notice Period"
                          - option "Exit interview" [selected]
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived"
                      - cell "2026-11-12" [ref=e632]
                      - cell "3 / 3" [ref=e634]:
                        - generic "3 / 3" [ref=e635]:
                          - generic "Completed 3 of 3 tasks" [ref=e636]: 3 / 3
                      - cell [ref=e637]:
                        - combobox [ref=e640]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e641]
                      - cell [ref=e642]:
                        - generic [ref=e643]:
                          - button "Send Mail" [ref=e644]
                          - button "Notes" [ref=e650]
                          - button "Show managing records" [ref=e658]
                          - generic "Edit" [ref=e666]
                          - generic "Delete" [ref=e672]
            - generic [ref=e679]:
              - generic [ref=e681] [cursor=pointer]:
                - generic [ref=e682]: "1"
                - text: Work Handover
              - generic [ref=e689]:
                - generic [ref=e690]:
                  - button "Select (1)" [ref=e692] [cursor=pointer]
                  - button [ref=e695] [cursor=pointer]:
                    - img "Actions" [ref=e696]
                    - text: Actions
                - table [ref=e699]:
                  - rowgroup [ref=e700]:
                    - row [ref=e701]:
                      - columnheader [ref=e702]:
                        - checkbox "Select All" [ref=e704] [cursor=pointer]
                      - columnheader "Employee" [ref=e705]
                      - columnheader "Notice Period" [ref=e709]
                      - columnheader "Start Date" [ref=e713]
                      - columnheader "End Date" [ref=e717]
                      - columnheader "Stage" [ref=e721]
                      - columnheader "Created At" [ref=e725]
                      - columnheader "Task Status" [ref=e729]
                      - columnheader "Transfer ongoing work" [ref=e733]:
                        - generic [ref=e737]:
                          - generic [ref=e738]: Transfer ongoing work
                          - generic [ref=e739]:
                            - button "Edit" [ref=e740] [cursor=pointer]
                            - generic "Delete" [ref=e746] [cursor=pointer]
                      - columnheader "Return laptop and access card" [ref=e752]:
                        - generic [ref=e756]:
                          - generic [ref=e757]: Return laptop and access card
                          - generic [ref=e758]:
                            - button "Edit" [ref=e759] [cursor=pointer]
                            - generic "Delete" [ref=e765] [cursor=pointer]
                      - columnheader [ref=e771]:
                        - button "Task" [ref=e775] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e780]:
                        - generic [ref=e781]:
                          - generic [ref=e782]: Actions
                          - button "Customize columns" [ref=e783] [cursor=pointer]
                  - rowgroup [ref=e791]:
                    - row [ref=e792] [cursor=pointer]:
                      - cell [ref=e793]:
                        - checkbox "Select Row" [ref=e795]
                      - cell "Maria Gonzalez (NTI0017)" [ref=e796]:
                        - generic "Maria Gonzalez (NTI0017)" [ref=e799]
                      - cell "Notice period ended" [ref=e800]
                      - cell "2026-08-14" [ref=e802]
                      - cell "2026-10-13" [ref=e804]
                      - cell [ref=e806]:
                        - combobox [ref=e809]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover" [selected]
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived"
                      - cell "2026-11-12" [ref=e810]
                      - cell "3 / 5" [ref=e812]:
                        - generic "3 / 5" [ref=e813]:
                          - generic "Completed 3 of 5 tasks" [ref=e814]: 3 / 5
                      - cell [ref=e815]:
                        - combobox [ref=e818]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck" [selected]
                          - option "Completed"
                      - cell [ref=e819]:
                        - combobox [ref=e822]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck" [selected]
                          - option "Completed"
                      - cell [ref=e823]
                      - cell [ref=e824]:
                        - generic [ref=e825]:
                          - button "Send Mail" [ref=e826]
                          - button "Notes" [ref=e832]
                          - button "Show managing records" [ref=e840]
                          - generic "Edit" [ref=e848]
                          - generic "Delete" [ref=e854]
            - generic [ref=e861]:
              - generic [ref=e863] [cursor=pointer]:
                - generic [ref=e864]: "2"
                - text: FNF
              - generic [ref=e871]:
                - generic [ref=e872]:
                  - button "Select (2)" [ref=e874] [cursor=pointer]
                  - button [ref=e877] [cursor=pointer]:
                    - img "Actions" [ref=e878]
                    - text: Actions
                - table [ref=e881]:
                  - rowgroup [ref=e882]:
                    - row [ref=e883]:
                      - columnheader [ref=e884]:
                        - checkbox "Select All" [ref=e886] [cursor=pointer]
                      - columnheader "Employee" [ref=e887]
                      - columnheader "Notice Period" [ref=e891]
                      - columnheader "Start Date" [ref=e895]
                      - columnheader "End Date" [ref=e899]
                      - columnheader "Stage" [ref=e903]
                      - columnheader "Created At" [ref=e907]
                      - columnheader "Task Status" [ref=e911]
                      - columnheader "Clear pending reimbursements" [ref=e915]:
                        - generic [ref=e919]:
                          - generic [ref=e920]: Clear pending reimbursements
                          - generic [ref=e921]:
                            - button "Edit" [ref=e922] [cursor=pointer]
                            - generic "Delete" [ref=e928] [cursor=pointer]
                      - columnheader "Prepare final settlement" [ref=e934]:
                        - generic [ref=e938]:
                          - generic [ref=e939]: Prepare final settlement
                          - generic [ref=e940]:
                            - button "Edit" [ref=e941] [cursor=pointer]
                            - generic "Delete" [ref=e947] [cursor=pointer]
                      - columnheader [ref=e953]:
                        - button "Task" [ref=e957] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e962]:
                        - generic [ref=e963]:
                          - generic [ref=e964]: Actions
                          - button "Customize columns" [ref=e965] [cursor=pointer]
                  - rowgroup [ref=e973]:
                    - row [ref=e974] [cursor=pointer]:
                      - cell [ref=e975]:
                        - checkbox "Select Row" [ref=e977]
                      - cell "Isabella Rossi (NTI0013)" [ref=e978]:
                        - generic "Isabella Rossi (NTI0013)" [ref=e981]
                      - cell "Notice period ended" [ref=e982]
                      - cell "2026-08-14" [ref=e984]
                      - cell "2026-10-13" [ref=e986]
                      - cell [ref=e988]:
                        - combobox [ref=e991]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF" [selected]
                          - option "Farewell"
                          - option "Archived"
                      - cell "2026-11-12" [ref=e992]
                      - cell "7 / 7" [ref=e994]:
                        - generic "7 / 7" [ref=e995]:
                          - generic "Completed 7 of 7 tasks" [ref=e996]: 7 / 7
                      - cell [ref=e997]:
                        - combobox [ref=e1000]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1001]:
                        - combobox [ref=e1004]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1005]
                      - cell [ref=e1006]:
                        - generic [ref=e1007]:
                          - button "Send Mail" [ref=e1008]
                          - button "Notes" [ref=e1014]
                          - button "Show managing records" [ref=e1022]
                          - generic "Edit" [ref=e1030]
                          - generic "Delete" [ref=e1036]
                    - row [ref=e1042] [cursor=pointer]:
                      - cell [ref=e1043]:
                        - checkbox "Select Row" [ref=e1045]
                      - cell "Chloe Dubois (NTI0015)" [ref=e1046]:
                        - generic "Chloe Dubois (NTI0015)" [ref=e1049]
                      - cell "Notice period ended" [ref=e1050]
                      - cell "2026-08-14" [ref=e1052]
                      - cell "2026-10-13" [ref=e1054]
                      - cell [ref=e1056]:
                        - combobox [ref=e1059]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF" [selected]
                          - option "Farewell"
                          - option "Archived"
                      - cell "2026-11-12" [ref=e1060]
                      - cell "5 / 7" [ref=e1062]:
                        - generic "5 / 7" [ref=e1063]:
                          - generic "Completed 5 of 7 tasks" [ref=e1064]: 5 / 7
                      - cell [ref=e1065]:
                        - combobox [ref=e1068]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck" [selected]
                          - option "Completed"
                      - cell [ref=e1069]:
                        - combobox [ref=e1072]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck" [selected]
                          - option "Completed"
                      - cell [ref=e1073]
                      - cell [ref=e1074]:
                        - generic [ref=e1075]:
                          - button "Send Mail" [ref=e1076]
                          - button "Notes" [ref=e1082]
                          - button "Show managing records" [ref=e1090]
                          - generic "Edit" [ref=e1098]
                          - generic "Delete" [ref=e1104]
            - generic [ref=e1111]:
              - generic [ref=e1113] [cursor=pointer]:
                - generic [ref=e1114]: "1"
                - text: Farewell
              - generic [ref=e1121]:
                - generic [ref=e1122]:
                  - button "Select (1)" [ref=e1124] [cursor=pointer]
                  - button [ref=e1127] [cursor=pointer]:
                    - img "Actions" [ref=e1128]
                    - text: Actions
                - table [ref=e1131]:
                  - rowgroup [ref=e1132]:
                    - row [ref=e1133]:
                      - columnheader [ref=e1134]:
                        - checkbox "Select All" [ref=e1136] [cursor=pointer]
                      - columnheader "Employee" [ref=e1137]
                      - columnheader "Notice Period" [ref=e1141]
                      - columnheader "Start Date" [ref=e1145]
                      - columnheader "End Date" [ref=e1149]
                      - columnheader "Stage" [ref=e1153]
                      - columnheader "Created At" [ref=e1157]
                      - columnheader "Task Status" [ref=e1161]
                      - columnheader "Organise a team farewell" [ref=e1165]:
                        - generic [ref=e1169]:
                          - generic [ref=e1170]: Organise a team farewell
                          - generic [ref=e1171]:
                            - button "Edit" [ref=e1172] [cursor=pointer]
                            - generic "Delete" [ref=e1178] [cursor=pointer]
                      - columnheader [ref=e1184]:
                        - button "Task" [ref=e1188] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e1193]:
                        - generic [ref=e1194]:
                          - generic [ref=e1195]: Actions
                          - button "Customize columns" [ref=e1196] [cursor=pointer]
                  - rowgroup [ref=e1204]:
                    - row [ref=e1205] [cursor=pointer]:
                      - cell [ref=e1206]:
                        - checkbox "Select Row" [ref=e1208]
                      - cell "Raj Patel (NTI0014)" [ref=e1209]:
                        - generic "Raj Patel (NTI0014)" [ref=e1212]
                      - cell "Notice period ended" [ref=e1213]
                      - cell "2026-09-11" [ref=e1215]
                      - cell "2026-11-10" [ref=e1217]
                      - cell [ref=e1219]:
                        - combobox [ref=e1222]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell" [selected]
                          - option "Archived"
                      - cell "2026-11-12" [ref=e1223]
                      - cell "9 / 9" [ref=e1225]:
                        - generic "9 / 9" [ref=e1226]:
                          - generic "Completed 9 of 9 tasks" [ref=e1227]: 9 / 9
                      - cell [ref=e1228]:
                        - combobox [ref=e1231]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1232]
                      - cell [ref=e1233]:
                        - generic [ref=e1234]:
                          - button "Send Mail" [ref=e1235]
                          - button "Notes" [ref=e1241]
                          - button "Show managing records" [ref=e1249]
                          - generic "Edit" [ref=e1257]
                          - generic "Delete" [ref=e1263]
            - generic [ref=e1270]:
              - generic [ref=e1272] [cursor=pointer]:
                - generic [ref=e1273]: "4"
                - text: Archived
              - generic [ref=e1280]:
                - generic [ref=e1281]:
                  - button "Select (4)" [ref=e1283] [cursor=pointer]
                  - button [ref=e1286] [cursor=pointer]:
                    - img "Actions" [ref=e1287]
                    - text: Actions
                - table [ref=e1290]:
                  - rowgroup [ref=e1291]:
                    - row [ref=e1292]:
                      - columnheader [ref=e1293]:
                        - checkbox "Select All" [ref=e1295] [cursor=pointer]
                      - columnheader "Employee" [ref=e1296]
                      - columnheader "Notice Period" [ref=e1300]
                      - columnheader "Start Date" [ref=e1304]
                      - columnheader "End Date" [ref=e1308]
                      - columnheader "Stage" [ref=e1312]
                      - columnheader "Created At" [ref=e1316]
                      - columnheader "Task Status" [ref=e1320]
                      - columnheader "Archive employee records" [ref=e1324]:
                        - generic [ref=e1328]:
                          - generic [ref=e1329]: Archive employee records
                          - generic [ref=e1330]:
                            - button "Edit" [ref=e1331] [cursor=pointer]
                            - generic "Delete" [ref=e1337] [cursor=pointer]
                      - columnheader [ref=e1343]:
                        - button "Task" [ref=e1347] [cursor=pointer]
                      - columnheader "Actions Customize columns" [ref=e1352]:
                        - generic [ref=e1353]:
                          - generic [ref=e1354]: Actions
                          - button "Customize columns" [ref=e1355] [cursor=pointer]
                  - rowgroup [ref=e1363]:
                    - row [ref=e1364] [cursor=pointer]:
                      - cell [ref=e1365]:
                        - checkbox "Select Row" [ref=e1367]
                      - cell "Andre Williams (NTI0022)" [ref=e1368]:
                        - generic "Andre Williams (NTI0022)" [ref=e1371]
                      - cell "Notice period ended" [ref=e1372]
                      - cell "2026-08-21" [ref=e1374]
                      - cell "2026-10-20" [ref=e1376]
                      - cell [ref=e1378]:
                        - combobox [ref=e1381]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived" [selected]
                      - cell "2026-11-12" [ref=e1382]
                      - cell "9 / 9" [ref=e1384]:
                        - generic "9 / 9" [ref=e1385]:
                          - generic "Completed 9 of 9 tasks" [ref=e1386]: 9 / 9
                      - cell [ref=e1387]:
                        - combobox [ref=e1390]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1391]
                      - cell [ref=e1392]:
                        - generic [ref=e1393]:
                          - button "Send Mail" [ref=e1394]
                          - button "Notes" [ref=e1400]
                          - generic "Un Archive" [ref=e1408]
                          - button "Show managing records" [ref=e1414]
                          - generic "Delete" [ref=e1422]
                    - row [ref=e1428] [cursor=pointer]:
                      - cell [ref=e1429]:
                        - checkbox "Select Row" [ref=e1431]
                      - cell "Omar Farouk (NTI0020)" [ref=e1432]:
                        - generic "Omar Farouk (NTI0020)" [ref=e1435]
                      - cell "Notice period ended" [ref=e1436]
                      - cell "2026-09-04" [ref=e1438]
                      - cell "2026-11-03" [ref=e1440]
                      - cell [ref=e1442]:
                        - combobox [ref=e1445]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived" [selected]
                      - cell "2026-11-12" [ref=e1446]
                      - cell "9 / 9" [ref=e1448]:
                        - generic "9 / 9" [ref=e1449]:
                          - generic "Completed 9 of 9 tasks" [ref=e1450]: 9 / 9
                      - cell [ref=e1451]:
                        - combobox [ref=e1454]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1455]
                      - cell [ref=e1456]:
                        - generic [ref=e1457]:
                          - button "Send Mail" [ref=e1458]
                          - button "Notes" [ref=e1464]
                          - generic "Un Archive" [ref=e1472]
                          - button "Show managing records" [ref=e1478]
                          - generic "Delete" [ref=e1486]
                    - row [ref=e1492] [cursor=pointer]:
                      - cell [ref=e1493]:
                        - checkbox "Select Row" [ref=e1495]
                      - cell "Kenji Tanaka (NTI0018)" [ref=e1496]:
                        - generic "Kenji Tanaka (NTI0018)" [ref=e1499]
                      - cell "Notice period ended" [ref=e1500]
                      - cell "2026-08-28" [ref=e1502]
                      - cell "2026-10-27" [ref=e1504]
                      - cell [ref=e1506]:
                        - combobox [ref=e1509]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived" [selected]
                      - cell "2026-11-12" [ref=e1510]
                      - cell "9 / 9" [ref=e1512]:
                        - generic "9 / 9" [ref=e1513]:
                          - generic "Completed 9 of 9 tasks" [ref=e1514]: 9 / 9
                      - cell [ref=e1515]:
                        - combobox [ref=e1518]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1519]
                      - cell [ref=e1520]:
                        - generic [ref=e1521]:
                          - button "Send Mail" [ref=e1522]
                          - button "Notes" [ref=e1528]
                          - generic "Un Archive" [ref=e1536]
                          - button "Show managing records" [ref=e1542]
                          - generic "Delete" [ref=e1550]
                    - row [ref=e1556] [cursor=pointer]:
                      - cell [ref=e1557]:
                        - checkbox "Select Row" [ref=e1559]
                      - cell "Tyler Brooks (NTI0016)" [ref=e1560]:
                        - generic "Tyler Brooks (NTI0016)" [ref=e1563]
                      - cell "Notice period ended" [ref=e1564]
                      - cell "2026-09-08" [ref=e1566]
                      - cell "2026-11-07" [ref=e1568]
                      - cell [ref=e1570]:
                        - combobox [ref=e1573]:
                          - option "Notice Period"
                          - option "Exit interview"
                          - option "Work Handover"
                          - option "FNF"
                          - option "Farewell"
                          - option "Archived" [selected]
                      - cell "2026-11-12" [ref=e1574]
                      - cell "9 / 9" [ref=e1576]:
                        - generic "9 / 9" [ref=e1577]:
                          - generic "Completed 9 of 9 tasks" [ref=e1578]: 9 / 9
                      - cell [ref=e1579]:
                        - combobox [ref=e1582]:
                          - option "Todo"
                          - option "In progress"
                          - option "Stuck"
                          - option "Completed" [selected]
                      - cell [ref=e1583]
                      - cell [ref=e1584]:
                        - generic [ref=e1585]:
                          - button "Send Mail" [ref=e1586]
                          - button "Notes" [ref=e1592]
                          - generic "Un Archive" [ref=e1600]
                          - button "Show managing records" [ref=e1606]
                          - generic "Delete" [ref=e1614]
  - log [ref=e1620]
```

# Test source

```ts
  32  |     await openExitProcess(page);
  33  |     const search = await findSearch(page);
  34  |     expect(search, "Không tìm thấy ô Search trên Exit Process").not.toBeNull();
  35  |     await search.fill("exit-process-not-existing-qa");
  36  |     await search.press("Enter").catch(() => {});
  37  |     await assertNoApplicationError(page);
  38  |     await search.fill("");
  39  |     await search.press("Enter").catch(() => {});
  40  |   });
  41  | 
  42  |   test("OF05 - Chuyển đổi chế độ List và Card nếu các nút được cung cấp", async ({ page }) => {
  43  |     await openExitProcess(page);
  44  |     const list = await findAction(page, /^list$/i);
  45  |     const card = await findAction(page, /^card$/i);
  46  |     test.skip(!list || !card, "Exit Process không cung cấp đủ hai chế độ List và Card.");
  47  |     await card.click();
  48  |     await assertNoApplicationError(page);
  49  |     await list.click();
  50  |     await assertNoApplicationError(page);
  51  |   });
  52  | 
  53  |   test("OF06 - Mở bộ lọc Exit Process", async ({ page }) => {
  54  |     await openExitProcess(page);
  55  |     const filter = await findAction(page, /^filter$/i);
  56  |     test.skip(!filter, "Exit Process không cung cấp bộ lọc trong giao diện hiện tại.");
  57  |     const panel = await openFilterPanel(page);
  58  |     await expect(panel).toBeVisible();
  59  |     await expect(panel).toContainText(/filter/i);
  60  |   });
  61  | 
  62  |   test("OF07 - Exit Process không hiển thị lỗi ứng dụng", async ({ page }) => {
  63  |     await openExitProcess(page);
  64  |     await assertNoApplicationError(page);
  65  |   });
  66  | 
  67  |   test("OF08 - Tải lại Exit Process không phát sinh lỗi", async ({ page }) => {
  68  |     await openExitProcess(page);
  69  |     await reloadAndVerify(page, route);
  70  |     await assertListOrEmpty(page);
  71  |   });
  72  | 
  73  |   test("OF09 - Exit Process có nội dung về nhân viên và các giai đoạn", async ({ page }) => {
  74  |     await openExitProcess(page);
  75  |     const body = await page.locator("body").innerText();
  76  |     expect(body).toMatch(/exit process|offboarding|employee|stage|task/i);
  77  |   });
  78  | 
  79  |   test("OF10 - Ô tìm kiếm Exit Process hiển thị và có thể nhập liệu", async ({ page }) => {
  80  |     await openExitProcess(page);
  81  |     const search = await findSearch(page);
  82  |     test.skip(!search, "Exit Process không có ô tìm kiếm trong giao diện hiện tại.");
  83  |     await expect(search).toBeVisible();
  84  |     await expect(search).toBeEnabled();
  85  |     await search.fill("search-check-exit-process");
  86  |     await expect(search).toHaveValue("search-check-exit-process");
  87  |   });
  88  | 
  89  |   test("OF11 - Tìm kiếm từ khóa không tồn tại không làm lỗi trang", async ({ page }) => {
  90  |     await openExitProcess(page);
  91  |     const search = await findSearch(page);
  92  |     test.skip(!search, "Exit Process không có ô tìm kiếm trong giao diện hiện tại.");
  93  |     await search.fill("qa-exit-process-not-found-000000");
  94  |     await search.press("Enter").catch(() => {});
  95  |     await assertNoApplicationError(page);
  96  |     await expect(page.locator("body")).toContainText(/exit process|offboarding|no result|no data|empty/i);
  97  |   });
  98  | 
  99  |   test("OF12 - Có thể xóa từ khóa tìm kiếm Exit Process", async ({ page }) => {
  100 |     await openExitProcess(page);
  101 |     const search = await findSearch(page);
  102 |     test.skip(!search, "Exit Process không có ô tìm kiếm trong giao diện hiện tại.");
  103 |     await search.fill("qa-exit-process-not-found-000000");
  104 |     await search.press("Enter").catch(() => {});
  105 |     await search.fill("");
  106 |     await search.press("Enter").catch(() => {});
  107 |     await expect(search).toHaveValue("");
  108 |     await assertNoApplicationError(page);
  109 |   });
  110 | 
  111 |   test("OF13 - Bộ lọc Exit Process có trường nhập liệu", async ({ page }) => {
  112 |     await openExitProcess(page);
  113 |     const panel = await openFilterPanel(page);
  114 |     const controls = panel.locator("input:not([type=hidden]), select, textarea");
  115 |     expect(await controls.count()).toBeGreaterThan(0);
  116 |     const control = await firstVisible(controls);
  117 |     expect(control, "Không có trường lọc đang hiển thị").not.toBeNull();
  118 |     await expect(control).toBeVisible();
  119 |   });
  120 | 
  121 |   test("OF14 - Đóng bảng bộ lọc Exit Process", async ({ page }) => {
  122 |     await openExitProcess(page);
  123 |     const panel = await openFilterPanel(page);
  124 |     await closeFilterPanel(page, panel);
  125 |   });
  126 | 
  127 |   test("OF15 - Bộ lọc có thể xóa điều kiện lọc", async ({ page }) => {
  128 |     await openExitProcess(page);
  129 |     const panel = await openFilterPanel(page);
  130 |     const clear = await findAction(page, /^clear all$/i, panel);
  131 |     test.skip(!clear, "Bảng lọc không cung cấp nút Clear all.");
> 132 |     await clear.click({ force: true });
      |                 ^ Error: locator.click: Element is outside of the viewport
  133 |     await expect(panel).toBeVisible();
  134 |     await assertNoApplicationError(page);
  135 |   });
  136 | 
  137 |   test("OF16 - Chế độ List hiển thị danh sách Exit Process", async ({ page }) => {
  138 |     await openExitProcess(page);
  139 |     const list = await findAction(page, /^list$/i);
  140 |     test.skip(!list, "Exit Process không cung cấp chế độ List.");
  141 |     await list.click();
  142 |     await assertListOrEmpty(page);
  143 |   });
  144 | 
  145 |   test("OF17 - Chế độ Card hiển thị nội dung Exit Process", async ({ page }) => {
  146 |     await openExitProcess(page);
  147 |     const card = await findAction(page, /^card$/i);
  148 |     test.skip(!card, "Exit Process không cung cấp chế độ Card.");
  149 |     await card.click();
  150 |     await assertListOrEmpty(page);
  151 |     await assertNoApplicationError(page);
  152 |   });
  153 | 
  154 |   test("OF18 - Có thể quay lại List sau khi xem Card", async ({ page }) => {
  155 |     await openExitProcess(page);
  156 |     const card = await findAction(page, /^card$/i);
  157 |     const list = await findAction(page, /^list$/i);
  158 |     test.skip(!card || !list, "Exit Process không cung cấp đủ chế độ List và Card.");
  159 |     await card.click();
  160 |     await list.click();
  161 |     await assertListOrEmpty(page);
  162 |   });
  163 | 
  164 |   test("OF19 - Menu Actions có thể mở nếu giao diện cung cấp", async ({ page }) => {
  165 |     await openExitProcess(page);
  166 |     const actions = await findAction(page, /^actions?$/i);
  167 |     test.skip(!actions, "Exit Process không hiển thị menu Actions cho tài khoản hiện tại.");
  168 |     await actions.click();
  169 |     await expect(page.locator("body")).toContainText(/add employee|send mail|actions|note/i);
  170 |     await assertNoApplicationError(page);
  171 |   });
  172 | 
  173 |   test("OF20 - Điều hướng trình duyệt vẫn giữ đúng trang Exit Process", async ({ page }) => {
  174 |     await openExitProcess(page);
  175 |     await page.goto("/dashboard/", { waitUntil: "domcontentloaded" });
  176 |     await expect.poll(() => new URL(page.url()).pathname).toBe("/dashboard/");
  177 |     await page.goBack({ waitUntil: "domcontentloaded" });
  178 |     await expect.poll(() => new URL(page.url()).pathname).toBe(route);
  179 |     await assertNoApplicationError(page);
  180 |   });
  181 | 
  182 |   test("OF21 - Refresh sau khi quay lại trang không làm mất giao diện", async ({ page }) => {
  183 |     await openExitProcess(page);
  184 |     await page.reload({ waitUntil: "domcontentloaded" });
  185 |     await expect.poll(() => new URL(page.url()).pathname).toBe(route);
  186 |     await expect(page.locator("body")).toContainText(/exit process|offboarding|process/i);
  187 |     await assertListOrEmpty(page);
  188 |     await assertNoApplicationError(page);
  189 |   });
  190 | });
  191 | 
```