const { expect, test } = require("@playwright/test");

async function moTrang(page, duongDan) {
  await page.goto(duongDan);
  // Phiên Admin hết hạn sẽ dẫn tới trang đăng nhập. Báo ngay tại bước này.
  await expect.poll(() => new URL(page.url()).pathname).toBe(duongDan);
}

function dongDuLieu(bang) {
  // Ô tiêu đề cũng nằm trong một hàng. Chỉ lấy hàng có ô dữ liệu.
  return bang.getByRole("row").filter({ has: bang.page().getByRole("cell") });
}

async function cotTheoTen(bang, tenCot) {
  // Người dùng có thể đổi thứ tự cột. Tra vị trí bằng tiêu đề đang hiển thị.
  const tieuDe = await bang.getByRole("columnheader").allTextContents();
  const viTri = tieuDe.findIndex(ten => tenCot.test(ten.trim()));
  expect(viTri, "Không tìm thấy cột " + tenCot).toBeGreaterThanOrEqual(0);
  return viTri;
}

async function bangCoCot(page, tenCot) {
  const bang = page.getByRole("table").filter({ has: page.getByRole("columnheader", { name: tenCot }) });
  await expect(bang.first()).toBeVisible();
  return bang;
}

function kiemTraNgayISO(giaTri) {
  expect(giaTri).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  const ngay = new Date(giaTri + "T00:00:00Z");
  expect(Number.isNaN(ngay.getTime()), "Ngày không hợp lệ: " + giaTri).toBe(false);
  expect(ngay.toISOString().slice(0, 10)).toBe(giaTri);
}

function canDuLieu(soLuong, moTa) {
  test.skip(soLuong === 0, "Thiếu dữ liệu tiên quyết: " + moTa);
}

module.exports = { moTrang, dongDuLieu, cotTheoTen, bangCoCot, kiemTraNgayISO, canDuLieu };
