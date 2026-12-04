# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: anh\tests\attendance.spec.js >> Attendance - phạm vi Admin trên Horilla Demo >> AT09 - Đóng bảng bộ lọc My Attendances
- Location: anh\tests\attendance.spec.js:66:3

# Error details

```
TimeoutError: locator.click: Timeout 20000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: /^filter\b/i }).first().locator('xpath=ancestor::div[.//input or .//select or .//textarea][1]').first().getByRole('button', { name: /close/i }).first()
    - locator resolved to <button type="button" aria-label="Close" class="oh-filter-panel__close" onclick="toggleModernFilterPanel(false)">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - element is outside of the viewport
    - retrying click action
      - waiting 100ms
    38 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - element is outside of the viewport
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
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
            - link "Attendance" [ref=e64] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/
          - listitem [ref=e65]:
            - link "My Attendances" [ref=e66] [cursor=pointer]:
              - /url: https://hr.demo.horilla.com/attendance/view-my-attendance/?breadcrumb_nav=true
        - generic [ref=e67]:
          - generic [ref=e68]:
            - button " 05:50:13" [ref=e70] [cursor=pointer]:
              - generic [ref=e71]:
                - generic [ref=e72]: 
                - generic [ref=e73]: 05:50:13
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
    - generic [ref=e106]:
      - generic [ref=e108]:
        - heading "My Attendances" [level=3] [ref=e109]
        - generic [ref=e111]:
          - generic: 
          - generic [ref=e113]:
            - button [ref=e114] [cursor=pointer]:
              - img "Filter" [ref=e115]
              - text: Filter
            - generic [ref=e116]:
              - generic [ref=e117]:
                - heading "Filter My Attendances" [level=3] [ref=e118]
                - button "Close" [ref=e119] [cursor=pointer]
              - textbox "Find a filter" [ref=e125]
              - generic [ref=e127]:
                - generic [ref=e128]:
                  - generic [ref=e129]:
                    - generic [ref=e130] [cursor=pointer]: Attendance
                    - generic [ref=e147]:
                      - generic [ref=e149]:
                        - generic [ref=e150]: Attendance Date
                        - textbox "Attendance Date" [ref=e151]:
                          - /placeholder: Attendance date
                      - generic [ref=e153]:
                        - generic [ref=e154]: Min Hour
                        - textbox "Min Hour" [ref=e155]:
                          - /placeholder: Minimum Hour
                      - generic [ref=e157]:
                        - generic [ref=e158]: Validated?
                        - generic [ref=e159]:
                          - generic [ref=e160] [cursor=pointer]:
                            - radio "Any" [checked]
                            - generic [ref=e161]: Any
                          - generic [ref=e162] [cursor=pointer]:
                            - radio "Yes"
                            - generic [ref=e163]: "Yes"
                          - generic [ref=e164] [cursor=pointer]:
                            - radio "No"
                            - generic [ref=e165]: "No"
                      - generic [ref=e167]:
                        - generic [ref=e168]: OT Approved?
                        - generic [ref=e169]:
                          - generic [ref=e170] [cursor=pointer]:
                            - radio "Any" [checked]
                            - generic [ref=e171]: Any
                          - generic [ref=e172] [cursor=pointer]:
                            - radio "Yes"
                            - generic [ref=e173]: "Yes"
                          - generic [ref=e174] [cursor=pointer]:
                            - radio "No"
                            - generic [ref=e175]: "No"
                      - generic [ref=e177]:
                        - generic [ref=e178]: Requested?
                        - generic [ref=e179]:
                          - generic [ref=e180] [cursor=pointer]:
                            - radio "Any" [checked]
                            - generic [ref=e181]: Any
                          - generic [ref=e182] [cursor=pointer]:
                            - radio "Yes"
                            - generic [ref=e183]: "Yes"
                          - generic [ref=e184] [cursor=pointer]:
                            - radio "No"
                            - generic [ref=e185]: "No"
                      - generic [ref=e187]:
                        - generic [ref=e188]: Approved Request?
                        - generic [ref=e189]:
                          - generic [ref=e190] [cursor=pointer]:
                            - radio "Any" [checked]
                            - generic [ref=e191]: Any
                          - generic [ref=e192] [cursor=pointer]:
                            - radio "Yes"
                            - generic [ref=e193]: "Yes"
                          - generic [ref=e194] [cursor=pointer]:
                            - radio "No"
                            - generic [ref=e195]: "No"
                  - generic [ref=e196]:
                    - generic [ref=e197] [cursor=pointer]: Advanced
                    - generic [ref=e206]:
                      - generic [ref=e207]:
                        - generic [ref=e208]:
                          - generic [ref=e209]:
                            - generic [ref=e210]: Attendance From
                            - textbox "Attendance From" [ref=e211]:
                              - /placeholder: Attendance date is greater than or equal to
                          - generic [ref=e212]:
                            - generic [ref=e213]: At Work Greater or Equal
                            - textbox "At Work Greater or Equal" [ref=e214]:
                              - /placeholder: At work second is greater than or equal to
                        - generic [ref=e215]:
                          - generic [ref=e216]:
                            - generic [ref=e217]: Attendance Till
                            - textbox "Attendance Till" [ref=e218]:
                              - /placeholder: Attendance date is less than or equal to
                          - generic [ref=e219]:
                            - generic [ref=e220]: At Work Lesser or Equal
                            - textbox "At Work Lesser or Equal" [ref=e221]:
                              - /placeholder: At work second is less than or equal to
                      - button "+ Add filter" [ref=e225] [cursor=pointer]
                - generic [ref=e226]: Group By
              - generic [ref=e234]:
                - button "Clear all" [ref=e235] [cursor=pointer]
                - button "Apply" [ref=e240] [cursor=pointer]
      - generic [ref=e246]:
        - generic [ref=e247]:
          - button "Select (49)" [ref=e249] [cursor=pointer]
          - generic [ref=e251]:
            - button "Quick filter" [ref=e253] [cursor=pointer]
            - button "Approved Request" [ref=e262] [cursor=pointer]
            - button "Requested" [ref=e264] [cursor=pointer]
            - button "Not Validated" [ref=e266] [cursor=pointer]
            - button "Validated" [ref=e268] [cursor=pointer]
        - table [ref=e272]:
          - rowgroup [ref=e273]:
            - row [ref=e274]:
              - columnheader [ref=e275]:
                - checkbox "Select All" [ref=e277] [cursor=pointer]
              - columnheader "  Employee" [ref=e278]:
                - generic [ref=e280]:
                  - generic [ref=e281]:
                    - generic [ref=e282]: 
                    - generic [ref=e283]: 
                  - generic [ref=e284]: Employee
              - columnheader "  Date" [ref=e285]:
                - generic [ref=e287]:
                  - generic [ref=e288]:
                    - generic [ref=e289]: 
                    - generic [ref=e290]: 
                  - generic [ref=e291]: Date
              - columnheader "  Check-In" [ref=e292]:
                - generic [ref=e294]:
                  - generic [ref=e295]:
                    - generic [ref=e296]: 
                    - generic [ref=e297]: 
                  - generic [ref=e298]: Check-In
              - columnheader "  Check-Out" [ref=e299]:
                - generic [ref=e301]:
                  - generic [ref=e302]:
                    - generic [ref=e303]: 
                    - generic [ref=e304]: 
                  - generic [ref=e305]: Check-Out
              - columnheader "  Shift" [ref=e306]:
                - generic [ref=e308]:
                  - generic [ref=e309]:
                    - generic [ref=e310]: 
                    - generic [ref=e311]: 
                  - generic [ref=e312]: Shift
              - columnheader "  At Work" [ref=e313]:
                - generic [ref=e315]:
                  - generic [ref=e316]:
                    - generic [ref=e317]: 
                    - generic [ref=e318]: 
                  - generic [ref=e319]: At Work
              - columnheader "Penalties Customize columns" [ref=e320]:
                - generic [ref=e321]:
                  - generic [ref=e322]: Penalties
                  - button "Customize columns" [ref=e324] [cursor=pointer]
          - rowgroup [ref=e332]:
            - row [ref=e333] [cursor=pointer]:
              - cell [ref=e334]:
                - checkbox "Select Row" [ref=e336]
              - cell "Adam Admin" [ref=e337]:
                - generic "Adam Admin" [ref=e340]
              - cell "2026-11-12" [ref=e341]
              - cell "09:00:00" [ref=e343]
              - cell "None" [ref=e345]
              - cell "Regular Shift" [ref=e347]
              - cell "03:44" [ref=e349]
              - cell "No Penalties" [ref=e351]
            - row [ref=e359] [cursor=pointer]:
              - cell [ref=e360]:
                - checkbox "Select Row" [ref=e362]
              - cell "Adam Admin" [ref=e363]:
                - generic "Adam Admin" [ref=e366]
              - cell "2026-11-11" [ref=e367]
              - cell "09:00:00" [ref=e369]
              - cell "18:00:00" [ref=e371]
              - cell "Regular Shift" [ref=e373]
              - cell "09:00" [ref=e375]
              - cell "No Penalties" [ref=e377]
            - row [ref=e385] [cursor=pointer]:
              - cell [ref=e386]:
                - checkbox "Select Row" [ref=e388]
              - cell "Adam Admin" [ref=e389]:
                - generic "Adam Admin" [ref=e392]
              - cell "2026-11-10" [ref=e393]
              - cell "09:00:00" [ref=e395]
              - cell "18:00:00" [ref=e397]
              - cell "Regular Shift" [ref=e399]
              - cell "09:00" [ref=e401]
              - cell "No Penalties" [ref=e403]
            - row [ref=e411] [cursor=pointer]:
              - cell [ref=e412]:
                - checkbox "Select Row" [ref=e414]
              - cell "Adam Admin" [ref=e415]:
                - generic "Adam Admin" [ref=e418]
              - cell "2026-11-09" [ref=e419]
              - cell "09:00:00" [ref=e421]
              - cell "18:00:00" [ref=e423]
              - cell "Regular Shift" [ref=e425]
              - cell "09:00" [ref=e427]
              - cell "No Penalties" [ref=e429]
            - row [ref=e437] [cursor=pointer]:
              - cell [ref=e438]:
                - checkbox "Select Row" [ref=e440]
              - cell "Adam Admin" [ref=e441]:
                - generic "Adam Admin" [ref=e444]
              - cell "2026-11-06" [ref=e445]
              - cell "09:00:00" [ref=e447]
              - cell "18:00:00" [ref=e449]
              - cell "Regular Shift" [ref=e451]
              - cell "09:00" [ref=e453]
              - cell "No Penalties" [ref=e455]
            - row [ref=e463] [cursor=pointer]:
              - cell [ref=e464]:
                - checkbox "Select Row" [ref=e466]
              - cell "Adam Admin" [ref=e467]:
                - generic "Adam Admin" [ref=e470]
              - cell "2026-11-05" [ref=e471]
              - cell "09:00:00" [ref=e473]
              - cell "18:00:00" [ref=e475]
              - cell "Regular Shift" [ref=e477]
              - cell "09:00" [ref=e479]
              - cell "No Penalties" [ref=e481]
            - row [ref=e489] [cursor=pointer]:
              - cell [ref=e490]:
                - checkbox "Select Row" [ref=e492]
              - cell "Adam Admin" [ref=e493]:
                - generic "Adam Admin" [ref=e496]
              - cell "2026-11-04" [ref=e497]
              - cell "09:00:00" [ref=e499]
              - cell "18:00:00" [ref=e501]
              - cell "Regular Shift" [ref=e503]
              - cell "09:00" [ref=e505]
              - cell "No Penalties" [ref=e507]
            - row [ref=e515] [cursor=pointer]:
              - cell [ref=e516]:
                - checkbox "Select Row" [ref=e518]
              - cell "Adam Admin" [ref=e519]:
                - generic "Adam Admin" [ref=e522]
              - cell "2026-11-03" [ref=e523]
              - cell "09:00:00" [ref=e525]
              - cell "18:00:00" [ref=e527]
              - cell "Regular Shift" [ref=e529]
              - cell "09:00" [ref=e531]
              - cell "No Penalties" [ref=e533]
            - row [ref=e541] [cursor=pointer]:
              - cell [ref=e542]:
                - checkbox "Select Row" [ref=e544]
              - cell "Adam Admin" [ref=e545]:
                - generic "Adam Admin" [ref=e548]
              - cell "2026-11-02" [ref=e549]
              - cell "09:00:00" [ref=e551]
              - cell "18:00:00" [ref=e553]
              - cell "Regular Shift" [ref=e555]
              - cell "09:00" [ref=e557]
              - cell "No Penalties" [ref=e559]
            - row [ref=e567] [cursor=pointer]:
              - cell [ref=e568]:
                - checkbox "Select Row" [ref=e570]
              - cell "Adam Admin" [ref=e571]:
                - generic "Adam Admin" [ref=e574]
              - cell "2026-10-27" [ref=e575]
              - cell "09:00:00" [ref=e577]
              - cell "18:00:00" [ref=e579]
              - cell "Regular Shift" [ref=e581]
              - cell "09:00" [ref=e583]
              - cell "No Penalties" [ref=e585]
            - row [ref=e593] [cursor=pointer]:
              - cell [ref=e594]:
                - checkbox "Select Row" [ref=e596]
              - cell "Adam Admin" [ref=e597]:
                - generic "Adam Admin" [ref=e600]
              - cell "2026-10-26" [ref=e601]
              - cell "09:00:00" [ref=e603]
              - cell "18:00:00" [ref=e605]
              - cell "Regular Shift" [ref=e607]
              - cell "09:00" [ref=e609]
              - cell "No Penalties" [ref=e611]
            - row [ref=e619] [cursor=pointer]:
              - cell [ref=e620]:
                - checkbox "Select Row" [ref=e622]
              - cell "Adam Admin" [ref=e623]:
                - generic "Adam Admin" [ref=e626]
              - cell "2026-10-23" [ref=e627]
              - cell "09:00:00" [ref=e629]
              - cell "18:00:00" [ref=e631]
              - cell "Regular Shift" [ref=e633]
              - cell "09:00" [ref=e635]
              - cell "No Penalties" [ref=e637]
            - row [ref=e645] [cursor=pointer]:
              - cell [ref=e646]:
                - checkbox "Select Row" [ref=e648]
              - cell "Adam Admin" [ref=e649]:
                - generic "Adam Admin" [ref=e652]
              - cell "2026-10-22" [ref=e653]
              - cell "09:00:00" [ref=e655]
              - cell "18:00:00" [ref=e657]
              - cell "Regular Shift" [ref=e659]
              - cell "09:00" [ref=e661]
              - cell "No Penalties" [ref=e663]
            - row [ref=e671] [cursor=pointer]:
              - cell [ref=e672]:
                - checkbox "Select Row" [ref=e674]
              - cell "Adam Admin" [ref=e675]:
                - generic "Adam Admin" [ref=e678]
              - cell "2026-10-21" [ref=e679]
              - cell "09:00:00" [ref=e681]
              - cell "18:00:00" [ref=e683]
              - cell "Regular Shift" [ref=e685]
              - cell "09:00" [ref=e687]
              - cell "No Penalties" [ref=e689]
            - row [ref=e697] [cursor=pointer]:
              - cell [ref=e698]:
                - checkbox "Select Row" [ref=e700]
              - cell "Adam Admin" [ref=e701]:
                - generic "Adam Admin" [ref=e704]
              - cell "2026-10-20" [ref=e705]
              - cell "09:00:00" [ref=e707]
              - cell "18:00:00" [ref=e709]
              - cell "Regular Shift" [ref=e711]
              - cell "09:00" [ref=e713]
              - cell "No Penalties" [ref=e715]
            - row [ref=e723] [cursor=pointer]:
              - cell [ref=e724]:
                - checkbox "Select Row" [ref=e726]
              - cell "Adam Admin" [ref=e727]:
                - generic "Adam Admin" [ref=e730]
              - cell "2026-10-19" [ref=e731]
              - cell "09:00:00" [ref=e733]
              - cell "18:00:00" [ref=e735]
              - cell "Regular Shift" [ref=e737]
              - cell "09:00" [ref=e739]
              - cell "No Penalties" [ref=e741]
            - row [ref=e749] [cursor=pointer]:
              - cell [ref=e750]:
                - checkbox "Select Row" [ref=e752]
              - cell "Adam Admin" [ref=e753]:
                - generic "Adam Admin" [ref=e756]
              - cell "2026-10-16" [ref=e757]
              - cell "09:00:00" [ref=e759]
              - cell "18:00:00" [ref=e761]
              - cell "Regular Shift" [ref=e763]
              - cell "09:00" [ref=e765]
              - cell "No Penalties" [ref=e767]
            - row [ref=e775] [cursor=pointer]:
              - cell [ref=e776]:
                - checkbox "Select Row" [ref=e778]
              - cell "Adam Admin" [ref=e779]:
                - generic "Adam Admin" [ref=e782]
              - cell "2026-10-15" [ref=e783]
              - cell "09:00:00" [ref=e785]
              - cell "18:00:00" [ref=e787]
              - cell "Regular Shift" [ref=e789]
              - cell "09:00" [ref=e791]
              - cell "No Penalties" [ref=e793]
            - row [ref=e801] [cursor=pointer]:
              - cell [ref=e802]:
                - checkbox "Select Row" [ref=e804]
              - cell "Adam Admin" [ref=e805]:
                - generic "Adam Admin" [ref=e808]
              - cell "2026-10-14" [ref=e809]
              - cell "09:00:00" [ref=e811]
              - cell "18:00:00" [ref=e813]
              - cell "Regular Shift" [ref=e815]
              - cell "09:00" [ref=e817]
              - cell "No Penalties" [ref=e819]
            - row [ref=e827] [cursor=pointer]:
              - cell [ref=e828]:
                - checkbox "Select Row" [ref=e830]
              - cell "Adam Admin" [ref=e831]:
                - generic "Adam Admin" [ref=e834]
              - cell "2026-10-13" [ref=e835]
              - cell "09:00:00" [ref=e837]
              - cell "18:00:00" [ref=e839]
              - cell "Regular Shift" [ref=e841]
              - cell "09:00" [ref=e843]
              - cell "No Penalties" [ref=e845]
            - row [ref=e853] [cursor=pointer]:
              - cell [ref=e854]:
                - checkbox "Select Row" [ref=e856]
              - cell "Adam Admin" [ref=e857]:
                - generic "Adam Admin" [ref=e860]
              - cell "2026-10-12" [ref=e861]
              - cell "09:00:00" [ref=e863]
              - cell "18:00:00" [ref=e865]
              - cell "Regular Shift" [ref=e867]
              - cell "09:00" [ref=e869]
              - cell "No Penalties" [ref=e871]
            - row [ref=e879] [cursor=pointer]:
              - cell [ref=e880]:
                - checkbox "Select Row" [ref=e882]
              - cell "Adam Admin" [ref=e883]:
                - generic "Adam Admin" [ref=e886]
              - cell "2026-10-09" [ref=e887]
              - cell "09:00:00" [ref=e889]
              - cell "18:00:00" [ref=e891]
              - cell "Regular Shift" [ref=e893]
              - cell "09:00" [ref=e895]
              - cell "No Penalties" [ref=e897]
            - row [ref=e905] [cursor=pointer]:
              - cell [ref=e906]:
                - checkbox "Select Row" [ref=e908]
              - cell "Adam Admin" [ref=e909]:
                - generic "Adam Admin" [ref=e912]
              - cell "2026-10-08" [ref=e913]
              - cell "09:00:00" [ref=e915]
              - cell "18:00:00" [ref=e917]
              - cell "Regular Shift" [ref=e919]
              - cell "09:00" [ref=e921]
              - cell "No Penalties" [ref=e923]
            - row [ref=e931] [cursor=pointer]:
              - cell [ref=e932]:
                - checkbox "Select Row" [ref=e934]
              - cell "Adam Admin" [ref=e935]:
                - generic "Adam Admin" [ref=e938]
              - cell "2026-10-07" [ref=e939]
              - cell "09:00:00" [ref=e941]
              - cell "18:00:00" [ref=e943]
              - cell "Regular Shift" [ref=e945]
              - cell "09:00" [ref=e947]
              - cell "No Penalties" [ref=e949]
            - row [ref=e957] [cursor=pointer]:
              - cell [ref=e958]:
                - checkbox "Select Row" [ref=e960]
              - cell "Adam Admin" [ref=e961]:
                - generic "Adam Admin" [ref=e964]
              - cell "2026-10-06" [ref=e965]
              - cell "09:00:00" [ref=e967]
              - cell "18:00:00" [ref=e969]
              - cell "Regular Shift" [ref=e971]
              - cell "09:00" [ref=e973]
              - cell "No Penalties" [ref=e975]
            - row [ref=e983] [cursor=pointer]:
              - cell [ref=e984]:
                - checkbox "Select Row" [ref=e986]
              - cell "Adam Admin" [ref=e987]:
                - generic "Adam Admin" [ref=e990]
              - cell "2026-10-05" [ref=e991]
              - cell "09:00:00" [ref=e993]
              - cell "18:00:00" [ref=e995]
              - cell "Regular Shift" [ref=e997]
              - cell "09:00" [ref=e999]
              - cell "No Penalties" [ref=e1001]
            - row [ref=e1009] [cursor=pointer]:
              - cell [ref=e1010]:
                - checkbox "Select Row" [ref=e1012]
              - cell "Adam Admin" [ref=e1013]:
                - generic "Adam Admin" [ref=e1016]
              - cell "2026-10-02" [ref=e1017]
              - cell "09:00:00" [ref=e1019]
              - cell "18:00:00" [ref=e1021]
              - cell "Regular Shift" [ref=e1023]
              - cell "09:00" [ref=e1025]
              - cell "No Penalties" [ref=e1027]
            - row [ref=e1035] [cursor=pointer]:
              - cell [ref=e1036]:
                - checkbox "Select Row" [ref=e1038]
              - cell "Adam Admin" [ref=e1039]:
                - generic "Adam Admin" [ref=e1042]
              - cell "2026-10-01" [ref=e1043]
              - cell "09:00:00" [ref=e1045]
              - cell "18:00:00" [ref=e1047]
              - cell "Regular Shift" [ref=e1049]
              - cell "09:00" [ref=e1051]
              - cell "No Penalties" [ref=e1053]
            - row [ref=e1061] [cursor=pointer]:
              - cell [ref=e1062]:
                - checkbox "Select Row" [ref=e1064]
              - cell "Adam Admin" [ref=e1065]:
                - generic "Adam Admin" [ref=e1068]
              - cell "2026-09-30" [ref=e1069]
              - cell "09:00:00" [ref=e1071]
              - cell "18:00:00" [ref=e1073]
              - cell "Regular Shift" [ref=e1075]
              - cell "09:00" [ref=e1077]
              - cell "No Penalties" [ref=e1079]
            - row [ref=e1087] [cursor=pointer]:
              - cell [ref=e1088]:
                - checkbox "Select Row" [ref=e1090]
              - cell "Adam Admin" [ref=e1091]:
                - generic "Adam Admin" [ref=e1094]
              - cell "2026-09-29" [ref=e1095]
              - cell "09:00:00" [ref=e1097]
              - cell "18:00:00" [ref=e1099]
              - cell "Regular Shift" [ref=e1101]
              - cell "09:00" [ref=e1103]
              - cell "No Penalties" [ref=e1105]
            - row [ref=e1113] [cursor=pointer]:
              - cell [ref=e1114]:
                - checkbox "Select Row" [ref=e1116]
              - cell "Adam Admin" [ref=e1117]:
                - generic "Adam Admin" [ref=e1120]
              - cell "2026-09-28" [ref=e1121]
              - cell "09:00:00" [ref=e1123]
              - cell "18:00:00" [ref=e1125]
              - cell "Regular Shift" [ref=e1127]
              - cell "09:00" [ref=e1129]
              - cell "No Penalties" [ref=e1131]
            - row [ref=e1139] [cursor=pointer]:
              - cell [ref=e1140]:
                - checkbox "Select Row" [ref=e1142]
              - cell "Adam Admin" [ref=e1143]:
                - generic "Adam Admin" [ref=e1146]
              - cell "2026-09-25" [ref=e1147]
              - cell "09:00:00" [ref=e1149]
              - cell "18:00:00" [ref=e1151]
              - cell "Regular Shift" [ref=e1153]
              - cell "09:00" [ref=e1155]
              - cell "No Penalties" [ref=e1157]
            - row [ref=e1165] [cursor=pointer]:
              - cell [ref=e1166]:
                - checkbox "Select Row" [ref=e1168]
              - cell "Adam Admin" [ref=e1169]:
                - generic "Adam Admin" [ref=e1172]
              - cell "2026-09-24" [ref=e1173]
              - cell "09:00:00" [ref=e1175]
              - cell "18:00:00" [ref=e1177]
              - cell "Regular Shift" [ref=e1179]
              - cell "09:00" [ref=e1181]
              - cell "No Penalties" [ref=e1183]
            - row [ref=e1191] [cursor=pointer]:
              - cell [ref=e1192]:
                - checkbox "Select Row" [ref=e1194]
              - cell "Adam Admin" [ref=e1195]:
                - generic "Adam Admin" [ref=e1198]
              - cell "2026-09-23" [ref=e1199]
              - cell "09:00:00" [ref=e1201]
              - cell "18:00:00" [ref=e1203]
              - cell "Regular Shift" [ref=e1205]
              - cell "09:00" [ref=e1207]
              - cell "No Penalties" [ref=e1209]
            - row [ref=e1217] [cursor=pointer]:
              - cell [ref=e1218]:
                - checkbox "Select Row" [ref=e1220]
              - cell "Adam Admin" [ref=e1221]:
                - generic "Adam Admin" [ref=e1224]
              - cell "2026-09-22" [ref=e1225]
              - cell "09:00:00" [ref=e1227]
              - cell "18:00:00" [ref=e1229]
              - cell "Regular Shift" [ref=e1231]
              - cell "09:00" [ref=e1233]
              - cell "No Penalties" [ref=e1235]
            - row [ref=e1243] [cursor=pointer]:
              - cell [ref=e1244]:
                - checkbox "Select Row" [ref=e1246]
              - cell "Adam Admin" [ref=e1247]:
                - generic "Adam Admin" [ref=e1250]
              - cell "2026-09-21" [ref=e1251]
              - cell "09:00:00" [ref=e1253]
              - cell "18:00:00" [ref=e1255]
              - cell "Regular Shift" [ref=e1257]
              - cell "09:00" [ref=e1259]
              - cell "No Penalties" [ref=e1261]
            - row [ref=e1269] [cursor=pointer]:
              - cell [ref=e1270]:
                - checkbox "Select Row" [ref=e1272]
              - cell "Adam Admin" [ref=e1273]:
                - generic "Adam Admin" [ref=e1276]
              - cell "2026-09-18" [ref=e1277]
              - cell "09:00:00" [ref=e1279]
              - cell "18:00:00" [ref=e1281]
              - cell "Regular Shift" [ref=e1283]
              - cell "09:00" [ref=e1285]
              - cell "No Penalties" [ref=e1287]
            - row [ref=e1295] [cursor=pointer]:
              - cell [ref=e1296]:
                - checkbox "Select Row" [ref=e1298]
              - cell "Adam Admin" [ref=e1299]:
                - generic "Adam Admin" [ref=e1302]
              - cell "2026-09-17" [ref=e1303]
              - cell "09:00:00" [ref=e1305]
              - cell "18:00:00" [ref=e1307]
              - cell "Regular Shift" [ref=e1309]
              - cell "09:00" [ref=e1311]
              - cell "No Penalties" [ref=e1313]
            - row [ref=e1321] [cursor=pointer]:
              - cell [ref=e1322]:
                - checkbox "Select Row" [ref=e1324]
              - cell "Adam Admin" [ref=e1325]:
                - generic "Adam Admin" [ref=e1328]
              - cell "2026-09-16" [ref=e1329]
              - cell "09:00:00" [ref=e1331]
              - cell "18:00:00" [ref=e1333]
              - cell "Regular Shift" [ref=e1335]
              - cell "09:00" [ref=e1337]
              - cell "No Penalties" [ref=e1339]
            - row [ref=e1347] [cursor=pointer]:
              - cell [ref=e1348]:
                - checkbox "Select Row" [ref=e1350]
              - cell "Adam Admin" [ref=e1351]:
                - generic "Adam Admin" [ref=e1354]
              - cell "2026-09-15" [ref=e1355]
              - cell "09:00:00" [ref=e1357]
              - cell "18:00:00" [ref=e1359]
              - cell "Regular Shift" [ref=e1361]
              - cell "09:00" [ref=e1363]
              - cell "No Penalties" [ref=e1365]
            - row [ref=e1373] [cursor=pointer]:
              - cell [ref=e1374]:
                - checkbox "Select Row" [ref=e1376]
              - cell "Adam Admin" [ref=e1377]:
                - generic "Adam Admin" [ref=e1380]
              - cell "2026-09-14" [ref=e1381]
              - cell "09:00:00" [ref=e1383]
              - cell "18:00:00" [ref=e1385]
              - cell "Regular Shift" [ref=e1387]
              - cell "09:00" [ref=e1389]
              - cell "No Penalties" [ref=e1391]
            - row [ref=e1399] [cursor=pointer]:
              - cell [ref=e1400]:
                - checkbox "Select Row" [ref=e1402]
              - cell "Adam Admin" [ref=e1403]:
                - generic "Adam Admin" [ref=e1406]
              - cell "2026-09-11" [ref=e1407]
              - cell "09:00:00" [ref=e1409]
              - cell "18:00:00" [ref=e1411]
              - cell "Regular Shift" [ref=e1413]
              - cell "09:00" [ref=e1415]
              - cell "No Penalties" [ref=e1417]
            - row [ref=e1425] [cursor=pointer]:
              - cell [ref=e1426]:
                - checkbox "Select Row" [ref=e1428]
              - cell "Adam Admin" [ref=e1429]:
                - generic "Adam Admin" [ref=e1432]
              - cell "2026-09-10" [ref=e1433]
              - cell "09:00:00" [ref=e1435]
              - cell "18:00:00" [ref=e1437]
              - cell "Regular Shift" [ref=e1439]
              - cell "09:00" [ref=e1441]
              - cell "No Penalties" [ref=e1443]
            - row [ref=e1451] [cursor=pointer]:
              - cell [ref=e1452]:
                - checkbox "Select Row" [ref=e1454]
              - cell "Adam Admin" [ref=e1455]:
                - generic "Adam Admin" [ref=e1458]
              - cell "2026-09-09" [ref=e1459]
              - cell "09:00:00" [ref=e1461]
              - cell "18:00:00" [ref=e1463]
              - cell "Regular Shift" [ref=e1465]
              - cell "09:00" [ref=e1467]
              - cell "No Penalties" [ref=e1469]
            - row [ref=e1477] [cursor=pointer]:
              - cell [ref=e1478]:
                - checkbox "Select Row" [ref=e1480]
              - cell "Adam Admin" [ref=e1481]:
                - generic "Adam Admin" [ref=e1484]
              - cell "2026-09-08" [ref=e1485]
              - cell "09:00:00" [ref=e1487]
              - cell "18:00:00" [ref=e1489]
              - cell "Regular Shift" [ref=e1491]
              - cell "09:00" [ref=e1493]
              - cell "No Penalties" [ref=e1495]
            - row [ref=e1503] [cursor=pointer]:
              - cell [ref=e1504]:
                - checkbox "Select Row" [ref=e1506]
              - cell "Adam Admin" [ref=e1507]:
                - generic "Adam Admin" [ref=e1510]
              - cell "2026-09-07" [ref=e1511]
              - cell "09:00:00" [ref=e1513]
              - cell "18:00:00" [ref=e1515]
              - cell "Regular Shift" [ref=e1517]
              - cell "09:00" [ref=e1519]
              - cell "No Penalties" [ref=e1521]
            - row [ref=e1529] [cursor=pointer]:
              - cell [ref=e1530]:
                - checkbox "Select Row" [ref=e1532]
              - cell "Adam Admin" [ref=e1533]:
                - generic "Adam Admin" [ref=e1536]
              - cell "2026-09-04" [ref=e1537]
              - cell "09:00:00" [ref=e1539]
              - cell "18:00:00" [ref=e1541]
              - cell "Regular Shift" [ref=e1543]
              - cell "09:00" [ref=e1545]
              - cell "No Penalties" [ref=e1547]
            - row [ref=e1555] [cursor=pointer]:
              - cell [ref=e1556]:
                - checkbox "Select Row" [ref=e1558]
              - cell "Adam Admin" [ref=e1559]:
                - generic "Adam Admin" [ref=e1562]
              - cell "2026-09-03" [ref=e1563]
              - cell "09:00:00" [ref=e1565]
              - cell "18:00:00" [ref=e1567]
              - cell "Regular Shift" [ref=e1569]
              - cell "09:00" [ref=e1571]
              - cell "No Penalties" [ref=e1573]
            - row [ref=e1581] [cursor=pointer]:
              - cell [ref=e1582]:
                - checkbox "Select Row" [ref=e1584]
              - cell "Adam Admin" [ref=e1585]:
                - generic "Adam Admin" [ref=e1588]
              - cell "2026-09-02" [ref=e1589]
              - cell "09:00:00" [ref=e1591]
              - cell "18:00:00" [ref=e1593]
              - cell "Regular Shift" [ref=e1595]
              - cell "09:00" [ref=e1597]
              - cell "No Penalties" [ref=e1599]
  - log [ref=e1607]
```

# Test source

```ts
  1   | const { test, expect } = require("@playwright/test");
  2   | const {
  3   |   openPage, findAction, firstVisible,
  4   |   openFilterPanel, assertListOrEmpty, assertNoApplicationError, reloadAndVerify,
  5   | } = require("./helpers");
  6   | 
  7   | const routes = {
  8   |   dashboard: "/attendance/dashboard/",
  9   |   mine: "/attendance/view-my-attendance/",
  10  |   monthly: "/attendance/monthly-summary/",
  11  | };
  12  | 
  13  | async function openAttendance(page, route, label) {
  14  |   await openPage(page, route, "Attendance", label);
  15  | }
  16  | 
  17  | test.describe("Attendance - phạm vi Admin trên Horilla Demo", () => {
  18  |   test("AT01 - Mở trang Attendance", async ({ page }) => {
  19  |     await openAttendance(page, routes.dashboard, "Attendance Dashboard");
  20  |     await expect(page.locator("body")).toContainText(/attendance/i);
  21  |   });
  22  | 
  23  |   test("AT02 - Dashboard có vùng nội dung tổng quan", async ({ page }) => {
  24  |     await openAttendance(page, routes.dashboard, "Attendance Dashboard");
  25  |     const body = (await page.locator("body").innerText()).trim();
  26  |     expect(body.length).toBeGreaterThan(20);
  27  |     expect(body).toMatch(/attendance|dashboard|check.?in|check.?out/i);
  28  |   });
  29  | 
  30  |   test("AT03 - Dashboard không hiển thị lỗi ứng dụng", async ({ page }) => {
  31  |     await openAttendance(page, routes.dashboard, "Attendance Dashboard");
  32  |     await assertNoApplicationError(page);
  33  |   });
  34  | 
  35  |   test("AT04 - Mở My Attendances", async ({ page }) => {
  36  |     await openAttendance(page, routes.mine, "My Attendances");
  37  |     await expect(page.locator("body")).toContainText(/my attendances|attendance/i);
  38  |   });
  39  | 
  40  |   test("AT05 - My Attendances hiển thị danh sách hoặc trạng thái rỗng", async ({ page }) => {
  41  |     await openAttendance(page, routes.mine, "My Attendances");
  42  |     await assertListOrEmpty(page);
  43  |   });
  44  | 
  45  |   test("AT06 - My Attendances có các cột thông tin chấm công", async ({ page }) => {
  46  |     await openAttendance(page, routes.mine, "My Attendances");
  47  |     const headings = (await page.locator("th, [role=columnheader]").allInnerTexts()).join(" ");
  48  |     const body = await page.locator("body").innerText();
  49  |     expect(`${headings} ${body}`).toMatch(/date|employee|check.?in|check.?out|shift|at work|attendance/i);
  50  |   });
  51  | 
  52  |   test("AT07 - Bộ lọc My Attendances hiển thị các trường chấm công", async ({ page }) => {
  53  |     await openAttendance(page, routes.mine, "My Attendances");
  54  |     const panel = await openFilterPanel(page);
  55  |     await expect(panel).toContainText(/Attendance Date|Min Hour|Validated|OT Approved/i);
  56  |     const filterControls = panel.locator("input, select, textarea");
  57  |     await expect(filterControls.first()).toBeVisible();
  58  |   });
  59  | 
  60  |   test("AT08 - Mở bảng bộ lọc My Attendances", async ({ page }) => {
  61  |     await openAttendance(page, routes.mine, "My Attendances");
  62  |     const panel = await openFilterPanel(page);
  63  |     await expect(panel).toContainText(/filter/i);
  64  |   });
  65  | 
  66  |   test("AT09 - Đóng bảng bộ lọc My Attendances", async ({ page }) => {
  67  |     await openAttendance(page, routes.mine, "My Attendances");
  68  |     const panel = await openFilterPanel(page);
  69  |     const close = await findAction(page, /^close$/i, panel);
  70  |     expect(close, "Bảng bộ lọc không có nút Close").not.toBeNull();
> 71  |     await close.click();
      |                 ^ TimeoutError: locator.click: Timeout 20000ms exceeded.
  72  |     await expect(panel).toBeHidden();
  73  |   });
  74  | 
  75  |   test("AT10 - Bảng bộ lọc có thể thao tác với trường lọc", async ({ page }) => {
  76  |     await openAttendance(page, routes.mine, "My Attendances");
  77  |     const panel = await openFilterPanel(page);
  78  |     const control = await firstVisible(panel.locator("input:not([type=hidden]), select, textarea"));
  79  |     expect(control, "Bảng lọc không có control đang hiển thị").not.toBeNull();
  80  |     await expect(control).toBeVisible();
  81  |     await expect(panel).toContainText(/attendance date|min hour|validated|ot approved/i);
  82  |     await assertNoApplicationError(page);
  83  |   });
  84  | 
  85  |   test("AT11 - Mở Monthly Summary", async ({ page }) => {
  86  |     await openAttendance(page, routes.monthly, "Monthly Summary");
  87  |     await expect(page.locator("body")).toContainText(/monthly summary|monthly|attendance/i);
  88  |   });
  89  | 
  90  |   test("AT12 - Monthly Summary hiển thị dữ liệu hoặc trạng thái rỗng", async ({ page }) => {
  91  |     await openAttendance(page, routes.monthly, "Monthly Summary");
  92  |     await assertListOrEmpty(page);
  93  |   });
  94  | 
  95  |   test("AT13 - Tải lại My Attendances không phát sinh lỗi", async ({ page }) => {
  96  |     await openAttendance(page, routes.mine, "My Attendances");
  97  |     await reloadAndVerify(page, routes.mine);
  98  |     await assertListOrEmpty(page);
  99  |   });
  100 | 
  101 |   test("AT14 - Tải lại Monthly Summary không phát sinh lỗi", async ({ page }) => {
  102 |     await openAttendance(page, routes.monthly, "Monthly Summary");
  103 |     await reloadAndVerify(page, routes.monthly);
  104 |   });
  105 | });
  106 | 
```