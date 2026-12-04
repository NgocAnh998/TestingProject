const { test, expect } = require("@playwright/test");
const { moTrang, dongDuLieu, cotTheoTen, bangCoCot } = require("./helpers");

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
