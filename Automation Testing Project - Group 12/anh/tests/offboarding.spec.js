const { test, expect } = require("@playwright/test");
const { moTrang, dongDuLieu, cotTheoTen, bangCoCot, kiemTraNgayISO, canDuLieu, kiemTraTieuDe, kiemTraDanhSach, kiemTraKhongLoi, taiLaiTrang, moBoLoc, timOChucNang } = require("./helpers");

async function cacBangNhanVien(page) {
  await moTrang(page, process.env.OFFBOARDING_EXIT_PROCESS_ROUTE || "/offboarding/offboarding-pipeline/");
  // Mỗi stage có thể có một bảng nhân viên riêng.
  return (await bangCoCot(page, /^Notice Period$/i)).all();
}

async function docCacCapGiaTri(page, tenCotA, tenCotB) {
  const ketQua = [];
  for (const bang of await cacBangNhanVien(page)) {
    const a = await cotTheoTen(bang, tenCotA);
    const b = await cotTheoTen(bang, tenCotB);
    for (const dong of await dongDuLieu(bang).all()) {
      const o = dong.getByRole("cell");
      if (await o.count() <= 1) continue;
      ketQua.push([(await o.nth(a).innerText()).trim(), (await o.nth(b).innerText()).trim()]);
    }
  }
  return ketQua;
}

test("OF-01 Thứ tự ngày báo trước", async ({ page }) => {
  const duLieu = await docCacCapGiaTri(page, /^Start Date$/i, /^End Date$/i);
  const coNgay = duLieu.filter(cap => cap.every(x => !["", "-", "None", "—"].includes(x)));
  canDuLieu(coNgay.length, "hồ sơ có đủ hai ngày");
  for (const [batDau, ketThuc] of coNgay) {
    kiemTraNgayISO(batDau);
    kiemTraNgayISO(ketThuc);
    // Ngày ở dạng YYYY-MM-DD nên thứ tự chuỗi cũng là thứ tự thời gian.
    expect(ketThuc >= batDau, batDau + " đến " + ketThuc).toBe(true);
  }
});

test("OF-02 Tiến độ nhiệm vụ trong giới hạn", async ({ page }) => {
  let soDong = 0;
  for (const bang of await cacBangNhanVien(page)) {
    const cot = await cotTheoTen(bang, /^Task Status$/i);
    for (const dong of await dongDuLieu(bang).all()) {
      const o = dong.getByRole("cell");
      if (await o.count() <= 1) continue;
      const tienDo = (await o.nth(cot).innerText()).trim();
      expect(tienDo).toMatch(/^\d+\s*\/\s*\d+$/);
      const [daXong, tong] = tienDo.split("/").map(Number);
      expect(daXong).toBeLessThanOrEqual(tong);
      soDong++;
    }
  }
  canDuLieu(soDong, "hồ sơ có tiến độ nhiệm vụ");
});

test("OF-03 Chọn đúng một nhân viên", async ({ page }) => {
  for (const bang of await cacBangNhanVien(page)) {
    const nut = bang.getByRole("checkbox", { name: /^Select Row$/i, checked: false });
    if (await nut.count() < 2) continue;
    // Định vị lại bằng hàng để việc tích chọn không làm đổi chỉ số checkbox.
    const dong = dongDuLieu(bang).filter({ has: page.getByRole("checkbox", { name: /^Select Row$/i }) });
    const dau = dong.nth(0).getByRole("checkbox");
    const sau = dong.nth(1).getByRole("checkbox");
    await expect(dau).not.toBeChecked();
    await expect(sau).not.toBeChecked();
    await dau.check();
    await expect(dau).toBeChecked();
    await expect(sau).not.toBeChecked();
    await dau.uncheck();
    await expect(dau).not.toBeChecked();
    return;
  }
  test.skip(true, "Cần hai dòng nhân viên trong cùng một stage");
});

test("OF-04 Khoảng báo trước đã kết thúc", async ({ page }) => {
  const homNay = await page.evaluate(() => new Date().toLocaleDateString("sv-SE"));
  const duLieu = await docCacCapGiaTri(page, /^End Date$/i, /^Notice Period$/i);
  const daHet = duLieu.filter(([ngay]) => /^\d{4}-\d{2}-\d{2}$/.test(ngay) && ngay < homNay);
  canDuLieu(daHet.length, "hồ sơ có ngày kết thúc trong quá khứ");
  for (const [, trangThai] of daHet) expect(trangThai).toMatch(/notice period ended/i);
});


const duongDanNghiViec = process.env.OFFBOARDING_EXIT_PROCESS_ROUTE || "/offboarding/offboarding-pipeline/";

test("UI-OF-01 Exit Process hiển thị và tải lại được", async ({ page }) => {
  await moTrang(page, duongDanNghiViec);
  await kiemTraTieuDe(page, /exit process|offboarding/i);
  await kiemTraDanhSach(page);
  await taiLaiTrang(page, duongDanNghiViec);
  await kiemTraDanhSach(page);
});

test("UI-OF-02 Nhập và xóa từ khóa tìm kiếm", async ({ page }) => {
  await moTrang(page, duongDanNghiViec);
  const oTim = page.locator('input[placeholder*="search" i]:visible, input[name="search"]:visible, input[type="search"]:visible').first();
  await expect(oTim).toBeEditable();
  // Chỉ kiểm tra thao tác nhập/xóa và không lỗi, không khẳng định tính đúng của kết quả lọc.
  await oTim.fill("QA_NO_EMPLOYEE_91744");
  await oTim.press("Enter");
  await expect(oTim).toHaveValue("QA_NO_EMPLOYEE_91744");
  await kiemTraKhongLoi(page);
  await oTim.fill("");
  await oTim.press("Enter");
  await expect(oTim).toHaveValue("");
  await kiemTraDanhSach(page);
});

test("UI-OF-03 Thao tác chuyển List và Card", async ({ page }) => {
  await moTrang(page, duongDanNghiViec);
  await kiemTraDanhSach(page);
  const nutCard = await timOChucNang(page, "Card");
  const nutList = await timOChucNang(page, "List");
  test.skip(!nutCard || !nutList, "Demo không cung cấp đủ hai nút List và Card");
  await nutCard.click();
  await kiemTraDanhSach(page);
  await nutList.click();
  await kiemTraDanhSach(page);
});

test("UI-OF-04 Mở bộ lọc Exit Process", async ({ page }) => {
  await moTrang(page, duongDanNghiViec);
  const bangLoc = await moBoLoc(page);
  await expect(bangLoc.locator("input:visible, select:visible, textarea:visible").first()).toBeEnabled();
});
