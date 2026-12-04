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
