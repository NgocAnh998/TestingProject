const { test, expect } = require("@playwright/test");
const { moTrang, dongDuLieu, cotTheoTen, bangCoCot, kiemTraTieuDe, kiemTraDanhSach, taiLaiTrang, moBoLoc } = require("./helpers");

const tuKhoaKhongTonTai = "QA_NO_CANDIDATE_91744";

async function moDanhSach(page) {
  await moTrang(page, process.env.ONBOARDING_CANDIDATE_VIEW_ROUTE || "/onboarding/candidates-view/");
  const bang = (await bangCoCot(page, /candidate|^name$/i)).first();
  const cotTen = await cotTheoTen(bang, /^(candidate( name)?|name)$/i);
  const dong = dongDuLieu(bang).filter({ has: page.getByRole("cell").nth(1) });
  await expect(dong.first(), "Cần ít nhất một ứng viên làm dữ liệu đối chứng").toBeVisible();
  const ten = (await dong.first().getByRole("cell").nth(cotTen).innerText()).trim();
  expect(ten.length).toBeGreaterThan(0);
  const oTim = page.locator('input[placeholder*="search" i]:visible, input[name="search"]:visible, input[type="search"]:visible').first();
  await expect(oTim).toBeEditable();
  return { dong, cotTen, ten, oTim };
}

async function timDenKhiRong(page, danhSach) {
  await danhSach.oTim.fill(tuKhoaKhongTonTai);
  await danhSach.oTim.press("Enter");
  // Kiểm tra cả thông báo rỗng lẫn việc các dòng cũ đã biến mất sau khi tìm.
  await expect(page.getByText(/no (?:matching |onboarding )?(?:candidate|record|data|result)s?\b/i).first()).toBeVisible();
  await expect(danhSach.dong).toHaveCount(0);
}

test("ON-01 Tìm ứng viên không tồn tại", async ({ page }) => {
  const danhSach = await moDanhSach(page);
  await timDenKhiRong(page, danhSach);
});

test("ON-02 Khôi phục danh sách ứng viên", async ({ page }) => {
  const danhSach = await moDanhSach(page);
  await timDenKhiRong(page, danhSach);
  await danhSach.oTim.fill("");
  await danhSach.oTim.press("Enter");
  await expect(danhSach.dong.getByText(danhSach.ten, { exact: true }).first()).toBeVisible();
});

test("ON-03 Tìm ứng viên theo tên đầy đủ", async ({ page }) => {
  const danhSach = await moDanhSach(page);
  // Bắt đầu từ kết quả rỗng để tránh đọc nhầm bảng cũ khi AJAX chưa hoàn tất.
  await timDenKhiRong(page, danhSach);
  await danhSach.oTim.fill(danhSach.ten);
  await danhSach.oTim.press("Enter");
  await expect(danhSach.dong.getByText(danhSach.ten, { exact: true }).first()).toBeVisible();
  for (const dong of await danhSach.dong.all()) {
    const ten = await dong.getByRole("cell").nth(danhSach.cotTen).innerText();
    expect(ten.toLowerCase()).toContain(danhSach.ten.toLowerCase());
  }
});


const duongDanOnboarding = {
  quyTrinh: process.env.ONBOARDING_VIEW_ROUTE || "/onboarding/onboarding-view/",
  ungVien: process.env.ONBOARDING_CANDIDATE_VIEW_ROUTE || "/onboarding/candidates-view/"
};

test("UI-ON-01 Hiển thị quy trình Onboarding", async ({ page }) => {
  await moTrang(page, duongDanOnboarding.quyTrinh);
  await kiemTraTieuDe(page, /onboarding/i);
  await kiemTraDanhSach(page);
});

test("UI-ON-02 Hiển thị danh sách và thông tin ứng viên", async ({ page }) => {
  await moTrang(page, duongDanOnboarding.ungVien);
  await kiemTraDanhSach(page);
  const bang = (await bangCoCot(page, /candidate|^name$/i)).first();
  await expect(bang.getByRole("columnheader", { name: /^(candidate( name)?|name)$/i }).first()).toBeVisible();
});

test("UI-ON-03 Mở bộ lọc ứng viên", async ({ page }) => {
  await moTrang(page, duongDanOnboarding.ungVien);
  const bangLoc = await moBoLoc(page);
  await expect(bangLoc.locator("input:visible, select:visible, textarea:visible").first()).toBeEnabled();
});

test("UI-ON-04 Tải lại hai trang Onboarding", async ({ page }) => {
  // Kiểm tra cả Candidate View và Onboarding View.
  for (const duongDan of [duongDanOnboarding.ungVien, duongDanOnboarding.quyTrinh]) {
    await moTrang(page, duongDan);
    await kiemTraDanhSach(page);
    await taiLaiTrang(page, duongDan);
    await kiemTraDanhSach(page);
  }
});


// 13 ca bổ sung từ Excel 60TC.
const bs = require("./helpers-bo-sung");
const cotTenON = /^(candidate( name)?|name)$/i;
const cotDotON = /^recruitment$/i;

async function moUngVienON(page) {
  await moTrang(page, duongDanOnboarding.ungVien);
  await kiemTraDanhSach(page);
  return bs.oTimKiem(page);
}

async function tenUngVienON(page) {
  return (await bs.giaTriBang(page, [cotTenON])).map(d => d[0]).filter(Boolean);
}

async function kiemTraTenON(page, tuKhoa, tenDoiChung) {
  await expect.poll(async () => {
    const ds = await tenUngVienON(page);
    return ds.includes(tenDoiChung) && ds.every(v => bs.tenKhop(v, tuKhoa));
  }).toBe(true);
}

test("ON-04 Tìm hai ứng viên liên tiếp", async ({ page }) => {
  const o = await moUngVienON(page);
  const ds = await tenUngVienON(page);
  const a = ds[0];
  const b = ds.find(v => a && !bs.tenKhop(v, a) && !bs.tenKhop(a, v));
  bs.can(a && b, "hai tên không chứa nhau");
  await bs.tim(page, o, a);
  await kiemTraTenON(page, a, a);
  await bs.tim(page, o, b);
  await kiemTraTenON(page, b, b);
  expect(await tenUngVienON(page)).not.toContain(a);
});

test("ON-07 Tìm theo một phần tên", async ({ page }) => {
  const o = await moUngVienON(page);
  const ds = await tenUngVienON(page);
  const a = ds.find(v => v.length >= 5);
  bs.can(a, "tên ứng viên đủ dài");
  const tuKhoa = a.slice(0, Math.max(3, Math.floor(a.length / 2))).trim();
  await bs.tim(page, o, tuKhoaKhongTonTai);
  await expect.poll(async () => (await tenUngVienON(page)).length).toBe(0);
  await bs.tim(page, o, tuKhoa);
  await kiemTraTenON(page, tuKhoa, a);
});

async function haiDotON(page) {
  const ds = await bs.giaTriBang(page, [cotTenON, cotDotON]);
  const a = ds.find(d => d.every(Boolean));
  const b = a && ds.find(d => d.every(Boolean) && bs.chuanHoa(d[1]) !== bs.chuanHoa(a[1]) && !bs.tenKhop(d[0], a[0]) && !bs.tenKhop(a[0], d[0]));
  bs.can(a && b, "hai ứng viên có tên phân biệt thuộc hai đợt tuyển dụng");
  return { a, b };
}

async function locDotON(page, dot) {
  return bs.boLoc(page, 'select[name="recruitment_id"]', /candidate filter/i, dot);
}

async function kiemTraDotON(page, dot) {
  await expect.poll(async () => {
    const ds = await bs.giaTriBang(page, [cotTenON, cotDotON]);
    return ds.length > 0 && ds.every(d => bs.chuanHoa(d[1]) === bs.chuanHoa(dot));
  }).toBe(true);
}

test("ON-08 Hủy điều kiện lọc", async ({ page }) => {
  await moUngVienON(page);
  const { a, b } = await haiDotON(page);
  const truoc = await bs.giaTriBang(page, [cotTenON, cotDotON]);
  const loc = await locDotON(page, b[1]);
  await bs.huyLoc(page, loc.panel);
  const sau = await bs.giaTriBang(page, [cotTenON, cotDotON]);
  expect(sau).toEqual(truoc);
  expect(sau).toContainEqual(a);
});

test("ON-09 Lọc theo đợt tuyển dụng", async ({ page }) => {
  await moUngVienON(page);
  const { a } = await haiDotON(page);
  const loc = await locDotON(page, a[1]);
  await bs.apDungLoc(page, loc.panel);
  await kiemTraDotON(page, a[1]);
});

async function locVaTimON(page) {
  const o = await moUngVienON(page);
  const { a, b } = await haiDotON(page);
  const loc = await locDotON(page, b[1]);
  await bs.apDungLoc(page, loc.panel);
  await kiemTraDotON(page, b[1]);
  await bs.tim(page, o, a[0]);
  await expect.poll(async () => (await tenUngVienON(page)).length).toBe(0);
  await bs.thongBaoRong(page);
  return { a, o };
}

test("ON-10 Kết hợp lọc và tìm", async ({ page }) => {
  const { a } = await locVaTimON(page);
  expect(await tenUngVienON(page)).not.toContain(a[0]);
});

test("ON-11 Bỏ lọc sau kết quả rỗng", async ({ page }) => {
  const { a, o } = await locVaTimON(page);
  const panel = await moBoLoc(page);
  await bs.moAccordion(panel, /candidate filter/i);
  const field = await bs.truongLoc(panel, 'select[name="recruitment_id"]', "Recruitment");
  if (await field.isVisible()) {
    const multiple = await field.evaluate(el => el.multiple);
    if (multiple) await field.selectOption([]);
    else {
      const rong = await field.locator('option[value=""]').count();
      bs.can(rong > 0, "tùy chọn bỏ lọc Recruitment");
      await field.selectOption("");
    }
  } else {
    const wrapper = field.locator("xpath=following-sibling::span[contains(@class,'select2')]");
    const x = await bs.canNut(wrapper.locator(".select2-selection__clear, .select2-selection__choice__remove"), "control xóa lựa chọn Recruitment");
    await x.click();
  }
  await bs.apDungLoc(page, panel);
  await bs.tim(page, o, a[0]);
  await kiemTraTenON(page, a[0], a[0]);
});

test("ON-13 Đối chiếu ứng viên với pipeline", async ({ page }) => {
  await moUngVienON(page);
  const ds = await bs.giaTriBang(page, [cotTenON, cotDotON, /^(onboarding )?stage$/i]);
  const a = ds.find(d => d.every(Boolean));
  bs.can(a, "Candidate View có tên, Recruitment và Stage để đối chiếu độc lập");
  await moTrang(page, duongDanOnboarding.quyTrinh);
  const dot = await bs.tabTheoTen(page, "#tab_", a[1]);
  const stage = dot.locator('[id^="onboarding_stage"]').filter({ has: page.locator(".oh-accordion-meta__title").getByText(a[2], { exact: true }) });
  await expect(stage).toHaveCount(1);
  await expect(stage.locator(".oh-profile__name").getByText(a[0], { exact: true }).first()).toBeVisible();
});

async function cacStageON(page) {
  await moTrang(page, duongDanOnboarding.quyTrinh);
  const dot = await bs.tabDau(page, "#tab_");
  const ds = [];
  for (const stage of await dot.content.locator('[id^="onboarding_stage"]').all()) {
    const dem = stage.locator(".stage_count");
    if (await dem.count() !== 1) continue;
    const n = Number((await dem.innerText()).trim());
    if (Number.isInteger(n) && n >= 0) ds.push({ stage, dem, n, dot });
  }
  return ds;
}

async function moStageON(stage) {
  const body = stage.locator(".oh-accordion-meta__body");
  if (!(await body.isVisible())) await stage.locator(".oh-accordion-meta__header").click();
  return body;
}

test("ON-15 Số lượng ứng viên trong stage", async ({ page }) => {
  const ds = await cacStageON(page);
  const mau = ds.find(s => s.n > 0);
  bs.can(mau, "stage có bộ đếm và ứng viên");
  await moStageON(mau.stage);
  // Không so một trang với tổng toàn stage khi có phân trang.
  const phanTrang = await mau.stage.locator(".oh-pagination__page").allTextContents();
  bs.can(!phanTrang.some(s => /of\s+(?:[2-9]|\d{2,})/i.test(s)), "stage có nhiều trang, cần đối chiếu đầy đủ");
  await expect(mau.stage.locator(".candidate-container .oh-profile__name")).toHaveCount(mau.n);
});

test("ON-16 Stage chưa có ứng viên", async ({ page }) => {
  const ds = await cacStageON(page);
  const co = ds.find(s => s.n > 0), rong = ds.find(s => s.n === 0);
  bs.can(co && rong, "stage có dữ liệu và stage rỗng trong cùng đợt");
  await moStageON(co.stage);
  await expect(co.stage.locator(".candidate-container .oh-profile__name").first()).toBeVisible();
  await moStageON(rong.stage);
  await expect(rong.dem).toHaveText("0");
  await expect(rong.stage.locator(".candidate-container .oh-profile__name")).toHaveCount(0);
});

async function formStageON(page) {
  await moTrang(page, duongDanOnboarding.quyTrinh);
  const dot = await bs.tabDau(page, "#tab_");
  const form = await bs.moForm(page, dot.content, '[hx-get*="stage-creation"], [hx-get*="stage-form"]', 'input[name="stage_title"]');
  return { ...form, dot };
}

async function formTaskON(page) {
  const ds = await cacStageON(page);
  for (const s of ds) {
    await moStageON(s.stage);
    const nut = await bs.hienThi(s.stage.locator('[hx-get*="task-creation"], [hx-get*="task-form"]'));
    if (!nut) continue;
    const id = await s.stage.getAttribute("id");
    const form = await bs.moForm(page, s.stage, '[hx-get*="task-creation"], [hx-get*="task-form"]', 'input[name="task_title"]');
    return { ...form, dot: s.dot, id };
  }
  bs.can(false, "form tạo Task trong stage");
}

test("ON-21 Thiếu tên stage", async ({ page }) => {
  await bs.tenRong(await formStageON(page));
});

test("ON-22 Hủy stage trong đúng đợt", async ({ page }) => {
  const form = await formStageON(page);
  const ten = "QA_STAGE_ON_" + Date.now();
  await form.field.fill(ten);
  await expect(form.field).toHaveValue(ten);
  await bs.dongForm(form.modal);
  await taiLaiTrang(page, duongDanOnboarding.quyTrinh);
  const dot = await bs.tabTheoTen(page, "#tab_", form.dot.ten);
  await expect(dot.getByText(ten, { exact: true })).toHaveCount(0);
});

test("ON-28 Thiếu tên nhiệm vụ", async ({ page }) => {
  await bs.tenRong(await formTaskON(page));
});

test("ON-29 Hủy nhiệm vụ mới", async ({ page }) => {
  const form = await formTaskON(page);
  const ten = "QA_TASK_ON_" + Date.now();
  await form.field.fill(ten);
  await expect(form.field).toHaveValue(ten);
  await bs.dongForm(form.modal);
  await taiLaiTrang(page, duongDanOnboarding.quyTrinh);
  const dot = await bs.tabTheoTen(page, "#tab_", form.dot.ten);
  const stage = dot.locator('[id="' + form.id + '"]');
  await expect(stage).toHaveCount(1);
  await moStageON(stage);
  await expect(stage.getByText(ten, { exact: true })).toHaveCount(0);
});
