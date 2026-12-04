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
