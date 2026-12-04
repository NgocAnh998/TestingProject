const { test, expect } = require("@playwright/test");
const { moTrang, dongDuLieu, cotTheoTen, bangCoCot, kiemTraNgayISO, canDuLieu, kiemTraTieuDe, kiemTraDanhSach, taiLaiTrang, moBoLoc, dongBoLoc } = require("./helpers");

async function docCotLichSu(page, tenCot) {
  await moTrang(page, "/attendance/view-my-attendance/");
  const bang = (await bangCoCot(page, /check-in/i)).first();
  const cot = await cotTheoTen(bang, tenCot);
  const ketQua = [];
  for (const dong of await dongDuLieu(bang).all()) {
    const cacO = dong.getByRole("cell");
    if (await cacO.count() > 1) ketQua.push((await cacO.nth(cot).innerText()).trim());
  }
  canDuLieu(ketQua.length, "lịch sử chấm công cá nhân");
  return ketQua;
}

test("AT-01 Phạm vi lịch sử cá nhân", async ({ page }) => {
  const danhSach = await docCotLichSu(page, /employee/i);
  // Lấy tên từ hồ sơ của phiên hiện tại để so với từng dòng lịch sử.
  const hoSo = page.getByRole("heading", { name: /^Adam Admin$/i });
  await expect(hoSo).toBeAttached();
  const tenAdmin = (await hoSo.innerText()).trim();
  for (const ten of danhSach) expect(ten).toBe(tenAdmin);
});

test("AT-02 Ngày chấm công hợp lệ", async ({ page }) => {
  for (const ngay of await docCotLichSu(page, /date/i)) kiemTraNgayISO(ngay);
});

test("AT-03 Thời lượng làm việc hợp lệ", async ({ page }) => {
  const thoiLuong = await docCotLichSu(page, /at work/i);
  const daTinh = thoiLuong.filter(giaTri => !["", "-", "None", "—"].includes(giaTri));
  canDuLieu(daTinh.length, "dòng đã tính thời lượng");
  for (const giaTri of daTinh) expect(giaTri).toMatch(/^\d+:[0-5]\d$/);
});

test("AT-13 Tuyến Daily Work Status", async ({ page }) => {
  await page.goto("/attendance/work-status/");
  await expect.poll(() => new URL(page.url()).pathname).toBe("/attendance/monthly-summary/");
  // Kiểm tra chế độ theo ngày trên giao diện thay vì phụ thuộc query string.
  await expect(page.getByRole("heading", { name: "Monthly Attendance Summary", exact: true })).toBeVisible();
  const bang = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: /^1\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/i }) });
  await expect(bang).toBeVisible();
  const cotNgay = bang.getByRole("columnheader", { name: /^\d{1,2}\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/i });
  await expect.poll(() => cotNgay.count()).toBeGreaterThanOrEqual(28);
  expect(await cotNgay.count()).toBeLessThanOrEqual(31);
});

test("AT-14 Các ngày trong lịch liên tiếp", async ({ page }) => {
  await page.goto("/attendance/monthly-summary/?view=daily");
  const cotNgay = page.getByRole("columnheader", { name: /^\d{1,2}\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)/i });
  await expect(cotNgay.first()).toBeVisible();
  const cacNgay = (await cotNgay.allTextContents()).map(ten => Number.parseInt(ten.trim(), 10));
  expect(cacNgay.length).toBeGreaterThanOrEqual(28);
  expect(cacNgay.length).toBeLessThanOrEqual(31);
  // Cột đầu là ngày 1. Mỗi cột kế tiếp phải tăng đúng một ngày.
  cacNgay.forEach((ngay, viTri) => expect(ngay).toBe(viTri + 1));
});


// Kiểm tra giao diện bổ sung từ ZIP. Mã UI không trùng mã nghiệp vụ trong Excel.
const duongDanChamCong = {
  dashboard: "/attendance/dashboard/",
  caNhan: "/attendance/view-my-attendance/",
  tongHop: "/attendance/monthly-summary/"
};

test("UI-AT-01 Dashboard chấm công hiển thị", async ({ page }) => {
  await moTrang(page, duongDanChamCong.dashboard);
  await kiemTraTieuDe(page, /attendance|dashboard/i);
});

test("UI-AT-02 Danh sách và cột lịch sử chấm công", async ({ page }) => {
  await moTrang(page, duongDanChamCong.caNhan);
  await kiemTraDanhSach(page);
  const bang = (await bangCoCot(page, /check.in/i)).first();
  await expect(bang.getByRole("columnheader", { name: /date/i }).first()).toBeVisible();
  await expect(bang.getByRole("columnheader", { name: /check.in/i }).first()).toBeVisible();
  await expect(bang.getByRole("columnheader", { name: /check.out/i }).first()).toBeVisible();
});

test("UI-AT-03 Mở bộ lọc và kiểm tra trường lọc", async ({ page }) => {
  await moTrang(page, duongDanChamCong.caNhan);
  const bangLoc = await moBoLoc(page);
  await expect(bangLoc).toContainText(/attendance date/i);
  await expect(bangLoc).toContainText(/min hour|validated|ot approved/i);
  await expect(bangLoc.locator("input:visible, select:visible, textarea:visible").first()).toBeEnabled();
});

test("UI-AT-04 Đóng bộ lọc chấm công", async ({ page }) => {
  await moTrang(page, duongDanChamCong.caNhan);
  const bangLoc = await moBoLoc(page);
  await dongBoLoc(page, bangLoc);
});

test("UI-AT-05 Tải lại lịch sử chấm công", async ({ page }) => {
  await moTrang(page, duongDanChamCong.caNhan);
  await kiemTraDanhSach(page);
  await taiLaiTrang(page, duongDanChamCong.caNhan);
  await kiemTraDanhSach(page);
});

test("UI-AT-06 Monthly Summary hiển thị và tải lại được", async ({ page }) => {
  await moTrang(page, duongDanChamCong.tongHop);
  await kiemTraTieuDe(page, /^Monthly Attendance Summary$/i);
  await kiemTraDanhSach(page);
  await taiLaiTrang(page, duongDanChamCong.tongHop);
  await kiemTraTieuDe(page, /^Monthly Attendance Summary$/i);
  await kiemTraDanhSach(page);
});


// 9 ca bổ sung từ Excel 60TC (Admin, chỉ đọc dữ liệu).
const bs = require("./helpers-bo-sung");
const cotNgayAT = /^date$|^attendance date$/i;
const cotNhanVienAT = /^employee( name)?$/i;

async function moLichSuAT(page) {
  await moTrang(page, duongDanChamCong.caNhan);
  await kiemTraDanhSach(page);
}

test("AT-04 Đối chiếu giờ vào trong chi tiết", async ({ page }) => {
  await moLichSuAT(page);
  const ds = await bs.docBang(page, [cotNhanVienAT, cotNgayAT, /^check.in$/i]);
  const mau = ds.find(d => d.giaTri.every(v => v && !["-", "None", "—"].includes(v)));
  bs.can(mau, "dòng có nhân viên, ngày và giờ vào");
  const [ten, ngay, gio] = mau.giaTri;
  const modal = await bs.moChiTiet(page, mau.dong, '[hx-get*="user-request-one-view"], [title="View Details"], [aria-label="View Details"]');
  await expect(modal.getByText(ten, { exact: true }).first()).toBeVisible();
  await expect(modal.getByText(ngay, { exact: true }).first()).toBeVisible();
  await expect(modal.getByText(gio, { exact: true }).first()).toBeVisible();
});

test("AT-06 Lọc đúng ca làm", async ({ page }) => {
  await moLichSuAT(page);
  const cot = [/^shift$/i];
  const ds = await bs.giaTriBang(page, cot);
  const ca = [...new Set(ds.map(d => d[0]).filter(Boolean))];
  bs.can(ca.length >= 2, "hai ca làm khác nhau trong lịch sử");
  const loc = await bs.boLoc(page, 'select[name="shift_id"], select[name="employee_id__employee_work_info__shift_id"]', /work info|attendance/i, ca[0]);
  await bs.apDungLoc(page, loc.panel);
  await expect.poll(async () => (await bs.giaTriBang(page, cot)).map(d => d[0]).every(v => bs.chuanHoa(v) === bs.chuanHoa(ca[0]))).toBe(true);
  const sau = await bs.giaTriBang(page, cot);
  expect(sau.length).toBeGreaterThan(0);
  for (const [v] of sau) expect(bs.chuanHoa(v)).toBe(bs.chuanHoa(ca[0]));
});

async function ngayLichSu(page) {
  return (await bs.giaTriBang(page, [cotNgayAT])).map(d => d[0]);
}

async function locKhoangNgay(page, tu, den) {
  const panel = await moBoLoc(page);
  await bs.moAccordion(panel, /^advanced$/i);
  const from = await bs.truongLoc(panel, 'input[name="attendance_date__gte"], input[name="attendance_date_from"]', "Attendance From");
  const to = await bs.truongLoc(panel, 'input[name="attendance_date__lte"], input[name="attendance_date_to"]', "Attendance Till");
  await expect(from).toBeEditable();
  await expect(to).toBeEditable();
  await from.fill(tu);
  await to.fill(den);
  return { panel, from, to };
}

async function kiemTraLocNgay(page, ngay) {
  await expect.poll(async () => {
    const ds = await ngayLichSu(page);
    return ds.length > 0 && ds.every(v => v === ngay);
  }).toBe(true);
  const ds = await ngayLichSu(page);
  expect(ds.length).toBeGreaterThan(0);
  for (const v of ds) expect(v).toBe(ngay);
}

test("AT-08 Lọc đúng một ngày", async ({ page }) => {
  await moLichSuAT(page);
  const ds = (await ngayLichSu(page)).filter(v => /^\d{4}-\d{2}-\d{2}$/.test(v));
  bs.can(ds.length > 0, "ngày đối chứng dạng ISO");
  const loc = await locKhoangNgay(page, ds[0], ds[0]);
  await bs.apDungLoc(page, loc.panel);
  await kiemTraLocNgay(page, ds[0]);
});

test("AT-09 Loại ngày ngoài khoảng", async ({ page }) => {
  await moLichSuAT(page);
  const ds = [...new Set((await ngayLichSu(page)).filter(v => /^\d{4}-\d{2}-\d{2}$/.test(v)))].sort();
  const i = ds.findIndex((d, i) => i + 1 < ds.length && Date.parse(ds[i+1]) - Date.parse(d) === 86400000);
  bs.can(i >= 0, "hai ngày liền kề có dữ liệu");
  const loc = await locKhoangNgay(page, ds[i+1], ds[i+1]);
  await bs.apDungLoc(page, loc.panel);
  await kiemTraLocNgay(page, ds[i+1]);
  expect(await ngayLichSu(page)).not.toContain(ds[i]);
});

test("AT-10 Khoảng ngày đảo ngược", async ({ page }) => {
  await moLichSuAT(page);
  const ds = [...new Set((await ngayLichSu(page)).filter(v => /^\d{4}-\d{2}-\d{2}$/.test(v)))].sort();
  bs.can(ds.length > 1, "hai ngày khác nhau");
  const loc = await locKhoangNgay(page, ds.at(-1), ds[0]);
  const invalid = await loc.from.evaluate(e => !e.checkValidity()) || await loc.to.evaluate(e => !e.checkValidity());
  if (invalid) {
    expect(invalid).toBe(true);
    return;
  }
  const nut = await bs.canNut(loc.panel.locator("#filterSubmit, .filterButton, button[type=submit]").or(loc.panel.getByRole("button", { name: /^(filter|apply)$/i })), "nút Apply");
  if (!(await nut.isEnabled())) {
    await expect(nut).toBeDisabled();
    return;
  }
  await bs.apDungLoc(page, loc.panel);
  const loi = page.getByText(/invalid date range|start date.*(?:before|after|greater)|from.*(?:before|after|greater).*to|end date.*(?:before|after)/i);
  await expect.poll(async () => (await bs.hienThi(loi)) !== null || (await ngayLichSu(page)).length === 0).toBe(true);
  if (!(await bs.hienThi(loi))) await bs.thongBaoRong(page);
});

async function kiemTraThangAT(page, thang, soNgay) {
  await page.goto(duongDanChamCong.tongHop + "?view=daily");
  await expect(page.getByRole("heading", { name: /monthly attendance summary/i })).toBeVisible();
  const input = await bs.hienThi(page.locator('input[type="month"]'));
  if (input) {
    await bs.capNhat(page, async () => {
      await input.fill(thang);
      await input.press("Enter");
    });
    await expect(input).toHaveValue(thang);
  } else {
    // Horilla v2 dùng Date Range trong Filter thay vì input month.
    const panel = await moBoLoc(page);
    const tu = await bs.truongLoc(panel, '#ms-from-date, input[name="from_date"]', "From Date");
    const den = await bs.truongLoc(panel, '#ms-to-date, input[name="to_date"]', "To Date");
    await expect(tu).toBeEditable();
    await expect(den).toBeEditable();
    await tu.fill(thang + "-01");
    await den.fill(thang + "-" + soNgay);
    await expect(tu).toHaveValue(thang + "-01");
    await expect(den).toHaveValue(thang + "-" + soNgay);
    await bs.apDungLoc(page, panel);
  }
  const cot = page.getByRole("columnheader", { name: /^\d{1,2}\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/i });
  await expect(cot).toHaveCount(soNgay);
  const labels = await cot.allTextContents();
  // Đối chiếu cả thứ trong tuần để tránh đọc nhầm lịch tháng khác cùng số ngày.
  const [y, m] = thang.split("-").map(Number);
  const thu = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  labels.forEach((label, i) => {
    const [ngay, t] = label.trim().split(/\s+/);
    expect(Number(ngay)).toBe(i + 1);
    expect(t).toBe(thu[new Date(Date.UTC(y, m-1, i+1)).getUTCDay()]);
  });
}

test("AT-15 Ngày cuối tháng 30 ngày", async ({ page }) => {
  await kiemTraThangAT(page, "2026-11", 30);
});

test("AT-16 Ngày cuối tháng nhuận", async ({ page }) => {
  await kiemTraThangAT(page, "2024-02", 29);
});

test("AT-17 Ngày cuối tháng thường", async ({ page }) => {
  await kiemTraThangAT(page, "2025-02", 28);
});

test("AT-22 Tìm người đang có trong bảng", async ({ page }) => {
  await moTrang(page, duongDanChamCong.tongHop);
  const cot = [cotNhanVienAT];
  const ds = await bs.giaTriBang(page, cot);
  const ten = ds.find(d => d[0])?.[0];
  bs.can(ten, "tên nhân viên đối chứng");
  const o = await bs.oTimKiem(page);
  await bs.tim(page, o, "QA_NO_EMPLOYEE_91744");
  await expect.poll(async () => (await bs.giaTriBang(page, cot)).length).toBe(0);
  await bs.tim(page, o, ten);
  await expect.poll(async () => {
    const sau = await bs.giaTriBang(page, cot);
    return sau.some(d => bs.chuanHoa(d[0]) === bs.chuanHoa(ten)) && sau.every(d => bs.tenKhop(d[0], ten));
  }).toBe(true);
});
