const { test, expect } = require("@playwright/test");
const { moBoLoc, dongBoLoc, kiemTraKhongLoi } = require("./helpers");

// Không bỏ qua assertion. Chỉ skip khi thiếu dữ liệu hoặc chức năng tiên quyết.
function can(dieuKien, lyDo) {
  test.skip(!dieuKien, "Thiếu tiền đề: " + lyDo);
}

async function hienThi(locator) {
  for (const item of await locator.all()) {
    if (await item.isVisible()) return item;
  }
  return null;
}

async function canNut(locator, lyDo) {
  const nut = await hienThi(locator);
  can(nut !== null, lyDo);
  return nut;
}

function chuanHoa(chuoi) {
  return chuoi.trim().replace(/\s+/g, " ").toLowerCase();
}

function tenKhop(giaTri, tuKhoa) {
  return chuanHoa(giaTri).includes(chuanHoa(tuKhoa));
}

// Hỗ trợ cả bảng HTML và bảng sticky của Horilla; lấy cột theo tiêu đề.
async function docBang(scope, cacCot, tatCaBang = false) {
  const tong = [];
  const bang = scope.locator("table:visible, [role=table]:visible, .oh-sticky-table__table:visible");
  for (const b of await bang.all()) {
    let tieuDe = b.getByRole("columnheader");
    if (!(await tieuDe.count())) tieuDe = b.locator(".oh-sticky-table__thead .oh-sticky-table__th");
    const ds = await tieuDe.allTextContents();
    const viTri = cacCot.map(c => ds.findIndex(t => c.test(t.trim())));
    if (viTri.some(i => i < 0)) continue;
    let dong = b.getByRole("row").filter({ has: b.page().getByRole("cell") });
    if (!(await dong.count())) dong = b.locator(".oh-sticky-table__tbody > .oh-sticky-table__tr");
    const ketQua = [];
    for (const d of await dong.all()) {
      if (!(await d.isVisible())) continue;
      let o = d.getByRole("cell");
      if (!(await o.count())) o = d.locator(":scope > .oh-sticky-table__td, :scope > .oh-sticky-table__sd");
      if (await o.count() <= Math.max(...viTri)) continue;
      const giaTri = [];
      for (const i of viTri) {
        const cell = o.nth(i);
        const daChon = cell.locator("select option:checked");
        if (await daChon.count() === 1) giaTri.push((await daChon.innerText()).trim());
        else giaTri.push((await cell.innerText()).trim());
      }
      ketQua.push({ dong: d, giaTri });
    }
    if (!tatCaBang) return ketQua;
    tong.push(...ketQua);
  }
  return tong;
}

async function giaTriBang(scope, cacCot, tatCaBang = false) {
  return (await docBang(scope, cacCot, tatCaBang)).map(d => d.giaTri);
}

// Chờ request đọc dữ liệu được phát sinh sau hành động. Kết quả vẫn phải được
// kiểm tra bằng assertion riêng, không coi HTTP 200 là nghiệp vụ đúng.
async function capNhat(page, thaoTac) {
  const phanHoi = page.waitForResponse(r => {
    const q = r.request();
    return q.method() === "GET" && ["xhr", "fetch", "document"].includes(q.resourceType())
      && new URL(r.url()).origin === new URL(page.url()).origin;
  }, { timeout: 6000 }).catch(() => null);
  await thaoTac();
  const r = await phanHoi;
  if (r) expect(r.status(), "Request đọc dữ liệu").toBeLessThan(400);
  await expect.poll(() => page.locator(".htmx-request:visible").count()).toBe(0);
  await kiemTraKhongLoi(page);
}

async function oTimKiem(page) {
  return canNut(page.locator('input[placeholder*="search" i]:visible, input[name="search"]:visible, input[type="search"]:visible'), "ô tìm kiếm");
}

async function tim(page, o, tuKhoa) {
  await capNhat(page, async () => {
    await o.fill(tuKhoa);
    await o.press("Enter");
  });
}

async function thongBaoRong(scope) {
  await expect(scope.getByText(/no (?:matching |onboarding )?(?:search result|candidate|record|data|result|employee)s?(?: found| available)?[.!]?$/i).first()).toBeVisible();
}

async function moAccordion(panel, ten) {
  const header = await hienThi(panel.locator(".oh-accordion-header").filter({ hasText: ten }));
  if (header) {
    const parent = header.locator("..");
    const body = parent.locator(".oh-accordion-body");
    if (await body.count() && !(await body.isVisible())) await header.click();
  }
}

async function truongLoc(panel, selector, ten) {
  const field = panel.locator(selector);
  can(await field.count() === 1, "trường lọc " + ten);
  return field;
}

async function apDungLoc(page, panel) {
  const nut = await canNut(panel.locator("#ms-apply-filter, #filterSubmit, .filterButton, button[type=submit]").or(panel.getByRole("button", { name: /^(filter|apply|apply filters?)$/i })), "nút áp dụng bộ lọc");
  await capNhat(page, () => nut.click());
}

async function chonLoc(page, field, nhan) {
  const ds = await field.locator("option").all();
  let giaTri = null;
  for (const opt of ds) {
    if (chuanHoa(await opt.innerText()) === chuanHoa(nhan)) giaTri = await opt.getAttribute("value");
  }
  can(giaTri !== null && giaTri !== "", "tùy chọn lọc " + nhan);
  // Horilla dùng Select2 cho một số bộ lọc. Chỉ thao tác trên select có UI tương ứng.
  if (await field.isVisible()) await field.selectOption(giaTri);
  else {
    const wrapper = await canNut(field.locator("xpath=following-sibling::span[contains(@class,'select2')]"), "Select2 của " + nhan);
    await wrapper.click();
    const opt = await canNut(page.getByRole("option", { name: nhan, exact: true }).or(page.locator(".select2-results__option").filter({ hasText: nhan })), "tùy chọn Select2 " + nhan);
    await opt.click();
  }
  const daChon = await field.locator("option:checked").allTextContents();
  expect(daChon.map(chuanHoa)).toContain(chuanHoa(nhan));
}

async function boLoc(page, selector, accordion, nhan) {
  const panel = await moBoLoc(page);
  await moAccordion(panel, accordion);
  const field = await truongLoc(panel, selector, nhan);
  await chonLoc(page, field, nhan);
  return { panel, field };
}

async function huyLoc(page, panel) {
  await dongBoLoc(page, panel);
}

// Chỉ sử dụng các nút đọc dữ liệu / mở form; tuyệt đối không lưu, xóa,
// gửi email, đổi stage hoặc trạng thái nhân viên trên demo dùng chung.
async function moChiTiet(page, dong, selector) {
  const nut = await hienThi(dong.locator(selector));
  const trenDong = await dong.evaluate((el, sel) => el.matches(sel), selector);
  can(nut || trenDong, "control xem chi tiết đúng dòng");
  const ten = trenDong ? await hienThi(dong.locator(".oh-profile__name")) : null;
  can(nut || ten, "control chi tiết hoặc tên nhân viên trong dòng");
  await (nut || ten).click();
  const modal = page.locator('[role=dialog]:visible, .oh-modal--show:visible, .oh-modal.show:visible, .oh-modal[aria-hidden=false]:visible').last();
  await expect(modal).toBeVisible();
  return modal;
}

async function moForm(page, scope, selector, tenTruong) {
  const nut = await canNut(scope.locator(selector), "nút mở form " + tenTruong);
  await nut.click();
  const modal = page.locator('[role=dialog]:visible, .oh-modal--show:visible, .oh-modal.show:visible, .oh-modal[aria-hidden=false]:visible').last();
  await expect(modal).toBeVisible();
  const field = modal.locator(tenTruong);
  await expect(field).toHaveCount(1);
  await expect(field).toBeEditable();
  return { modal, field };
}

async function dongForm(modal) {
  const nut = await canNut(modal.getByRole("button", { name: /^(cancel|close)$/i }).or(modal.locator("button.oh-modal__close, .oh-modal__dialog-close, button[data-dismiss=modal]")), "nút Cancel/Close");
  await nut.click();
  await expect(modal).toBeHidden();
}

async function dienTruongBatBuocKhac(form) {
  // Chỉ điền các trường bắt buộc trong form tạo mới, không gửi biểu mẫu.
  const truong = form.modal.locator("form input[required], form select[required], form textarea[required]");
  const name = await form.field.getAttribute("name");
  for (const o of await truong.all()) {
    if (await o.getAttribute("name") === name) continue;
    if (await o.evaluate(el => !el.willValidate || el.validity.valid)) continue;
    const tag = await o.evaluate(el => el.tagName.toLowerCase());
    const type = await o.getAttribute("type");
    // Không kích hoạt control có request riêng hay chức năng tự lưu.
    can(!(await o.getAttribute("hx-post")) && !(await o.getAttribute("hx-put")) && !(await o.getAttribute("hx-get")), "trường bắt buộc có request riêng");
    if (tag === "select") {
      const option = o.locator('option:not([disabled]):not([value=""])').first();
      can(await option.count() > 0, "có tùy chọn cho trường bắt buộc");
      const nhan = (await option.innerText()).trim();
      await chonLoc(o.page(), o, nhan);
    } else if (await o.isVisible() && ["text", "search", null].includes(type)) {
      await o.fill("QA validation only");
    } else {
      can(false, "không thể điền an toàn trường bắt buộc " + (await o.getAttribute("name")));
    }
    expect(await o.evaluate(el => el.validity.valid)).toBe(true);
  }
}

async function tenRong(form) {
  // checkValidity() là kiểm tra HTML5, không gửi POST. Nếu form chỉ validate
  // phía server thì không thể xác minh an toàn trên demo chung.
  await dienTruongBatBuocKhac(form);
  await form.field.fill("");
  const required = await form.field.evaluate(el => el.required && el.willValidate);
  can(required, "form không có validation HTML5 cho trường tên; không thử POST");
  const ketQua = await form.field.evaluate(el => ({
    hopLe: el.checkValidity(),
    thieu: el.validity.valueMissing,
    thongBao: el.validationMessage
  }));
  expect(ketQua.hopLe).toBe(false);
  expect(ketQua.thieu).toBe(true);
  expect(ketQua.thongBao.length).toBeGreaterThan(0);
  await dongForm(form.modal);
}

function ngayISO(giaTri) {
  const s = giaTri.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  // Chỉ chuyển định dạng có tên tháng tiếng Anh (không đoán DD/MM hay MM/DD).
  if (/[a-z]{3,}/i.test(s) && /\d{4}/.test(s)) {
    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) return [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
  }
  return null;
}

async function tabTheoTen(page, prefix, ten) {
  const tabs = page.locator('.oh-tabs__tab[data-target^="' + prefix + '"]:visible');
  for (const tab of await tabs.all()) {
    // Text đầu tiên là tên đợt/quy trình; badge và nút action là phần con.
    const nhan = await tab.evaluate(el => Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join(" ").trim());
    if (chuanHoa(nhan) !== chuanHoa(ten)) continue;
    const target = await tab.getAttribute("data-target");
    await tab.click();
    const content = page.locator(target);
    await expect(content).toBeVisible();
    return content;
  }
  can(false, "tab " + ten);
}

async function tabDau(page, prefix) {
  const tab = await canNut(page.locator('.oh-tabs__tab[data-target^="' + prefix + '"]:visible'), "tab quy trình");
  const ten = await tab.evaluate(el => Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join(" ").trim());
  can(ten.length > 0, "tên quy trình");
  return { ten, content: await tabTheoTen(page, prefix, ten) };
}

module.exports = { can, hienThi, canNut, chuanHoa, tenKhop, docBang, giaTriBang, capNhat, oTimKiem, tim, thongBaoRong, moAccordion, truongLoc, apDungLoc, chonLoc, boLoc, huyLoc, moChiTiet, moForm, dongForm, tenRong, ngayISO, tabTheoTen, tabDau };
