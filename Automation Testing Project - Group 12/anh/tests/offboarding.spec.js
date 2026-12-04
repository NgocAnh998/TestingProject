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


// 12 ca bổ sung từ Excel 60TC.
const bs = require("./helpers-bo-sung");

test("OF-05 Khoảng báo trước còn hiệu lực", async ({ page }) => {
  const homNay = await page.evaluate(() => new Date().toLocaleDateString("sv-SE"));
  const ds = await docCacCapGiaTri(page, /^End Date$/i, /^Notice Period$/i);
  const conHan = ds.filter(([d]) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d > homNay);
  canDuLieu(conHan.length, "hồ sơ có ngày kết thúc tương lai");
  for (const [, trangThai] of conHan) expect(trangThai).not.toMatch(/notice period ended/i);
});

async function docDongOF(page, cacCot) {
  const ds = [];
  for (const bang of await cacBangNhanVien(page)) {
    if (!(await bang.isVisible())) continue;
    const viTri = [];
    for (const c of cacCot) viTri.push(await cotTheoTen(bang, c));
    for (const dong of await dongDuLieu(bang).all()) {
      const o = dong.getByRole("cell");
      if (await o.count() <= Math.max(...viTri)) continue;
      const giaTri = [];
      for (const i of viTri) giaTri.push((await o.nth(i).innerText()).trim());
      ds.push({ dong, giaTri });
    }
  }
  return ds;
}

async function chiTietOF(page, dong) {
  return bs.moChiTiet(page, dong, '[hx-get*="offboarding-individual-view"], [title="View Details"], [aria-label="View Details"]');
}

test("OF-06 Ngày bắt đầu bằng ngày kết thúc", async ({ page }) => {
  const ds = await docDongOF(page, [/^Employee$/i, /^Start Date$/i, /^End Date$/i]);
  const mau = ds.find(d => /^\d{4}-\d{2}-\d{2}$/.test(d.giaTri[1]) && d.giaTri[1] === d.giaTri[2]);
  bs.can(mau, "hồ sơ kỳ báo trước một ngày");
  const [ten, ngay] = mau.giaTri;
  const modal = await chiTietOF(page, mau.dong);
  await expect(modal.getByText(ten, { exact: true }).first()).toBeVisible();
  const start = modal.getByText(/^(notice period )?(start date|starts|start)$/i).first();
  const end = modal.getByText(/^(notice period )?(end date|ends|end)$/i).first();
  await expect(start).toBeVisible();
  await expect(end).toBeVisible();
  for (const label of [start, end]) {
    const giaTri = label.locator("..").locator(".oh-timeoff-modal__stat-count");
    await expect(giaTri).toBeVisible();
    expect(bs.ngayISO(await giaTri.innerText())).toBe(ngay);
  }
});

async function tienDoChiTietOF(page, dieuKien) {
  const ds = await docDongOF(page, [/^Employee$/i, /^Task Status$/i]);
  const mau = ds.find(d => {
    if (!/^\d+\s*\/\s*\d+$/.test(d.giaTri[1])) return false;
    return dieuKien(...d.giaTri[1].split("/").map(Number));
  });
  bs.can(mau, "hồ sơ có mức tiến độ yêu cầu");
  const [x, y] = mau.giaTri[1].split("/").map(Number);
  const modal = await chiTietOF(page, mau.dong);
  await expect(modal.getByText(mau.giaTri[0], { exact: true }).first()).toBeVisible();
  const task = modal.locator('select[name="task_status"], select[name="task"]');
  bs.can(await task.count() > 0, "danh sách trạng thái task trong chi tiết");
  const nhan = await task.locator("option:checked").allTextContents();
  expect(nhan.length).toBe(y);
  // Dựa vào nhãn trạng thái hoàn thành của từng task, không thay đổi select.
  const hoanTat = nhan.filter(s => /^(completed|complete|done|finished)$/i.test(s.trim())).length;
  expect(hoanTat).toBe(x);
  expect(nhan.length - hoanTat).toBe(y - x);
}

test("OF-08 Task hoàn tất đủ", async ({ page }) => {
  await tienDoChiTietOF(page, (x, y) => x === y && y > 0);
});

test("OF-09 Task hoàn tất một phần", async ({ page }) => {
  await tienDoChiTietOF(page, (x, y) => x > 0 && x < y);
});

async function tenQuyTrinhOF(page) {
  const tabs = page.locator('.oh-tabs__tab[data-target^="#Offboarding"]:visible');
  const ds = [];
  for (const t of await tabs.all()) {
    const ten = await t.evaluate(el => Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent).join(" ").trim());
    if (ten) ds.push(ten);
  }
  return ds;
}

async function moQuyTrinhOF(page) {
  await moTrang(page, duongDanNghiViec);
  await kiemTraDanhSach(page);
  const ds = await tenQuyTrinhOF(page);
  bs.can(ds.length > 0, "quy trình có tên phân biệt");
  return ds[0];
}

test("OF-11 Hiển thị qua List và Card", async ({ page }) => {
  const a = await moQuyTrinhOF(page);
  const list = await timOChucNang(page, "List"), card = await timOChucNang(page, "Card");
  bs.can(list && card, "hai chế độ List/Card");
  await list.click();
  await card.click();
  // Kiểm tra dấu hiệu mode thực sự hoạt động, không chỉ thấy nút Card.
  const vungCard = page.locator('[data-view="card"]:visible, .oh-kanban:visible, .oh-card-list:visible, .oh-card-container:visible');
  const active = card.locator("xpath=self::*[@aria-pressed='true' or @aria-selected='true' or contains(@class,'active')]");
  await expect.poll(async () => (await vungCard.count()) > 0 || (await active.count()) > 0).toBe(true);
  const quyTrinh = page.getByText(a, { exact: true }).first();
  await expect(quyTrinh).toBeVisible();
  const control = quyTrinh.locator("xpath=ancestor-or-self::*[@data-target or @hx-get][1]");
  bs.can(await control.count() === 1, "control mở chi tiết quy trình");
  const target = await control.getAttribute("data-target");
  const hx = await control.getAttribute("hx-get");
  bs.can((target && target.startsWith("#Offboarding")) || (hx && /individual-view|detail|view-offboarding/.test(hx)), "control chỉ đọc chi tiết quy trình");
  await control.click();
  if (target && target.startsWith("#Offboarding")) await expect(page.locator(target)).toBeVisible();
  else await expect(page.locator('[role=dialog]:visible, .oh-modal--show:visible').getByText(a, { exact: true }).first()).toBeVisible();
});

test("OF-12 Tìm quy trình theo tên", async ({ page }) => {
  const a = await moQuyTrinhOF(page);
  const o = await bs.oTimKiem(page);
  await bs.tim(page, o, "QA_NO_PROCESS_91744");
  await expect.poll(() => tenQuyTrinhOF(page)).toEqual([]);
  await bs.tim(page, o, a);
  await expect.poll(async () => {
    const ds = await tenQuyTrinhOF(page);
    return ds.includes(a) && ds.every(v => bs.tenKhop(v, a));
  }).toBe(true);
});

async function timRongOF(page) {
  const a = await moQuyTrinhOF(page);
  const o = await bs.oTimKiem(page);
  await bs.tim(page, o, "QA_NO_PROCESS_91744");
  await expect.poll(() => tenQuyTrinhOF(page)).toEqual([]);
  await bs.thongBaoRong(page);
  return { a, o };
}

test("OF-13 Không tìm thấy quy trình", async ({ page }) => {
  const { a } = await timRongOF(page);
  expect(await tenQuyTrinhOF(page)).not.toContain(a);
});

test("OF-14 Xóa tìm kiếm để khôi phục", async ({ page }) => {
  const { a, o } = await timRongOF(page);
  await bs.tim(page, o, "");
  await expect.poll(() => tenQuyTrinhOF(page)).toContain(a);
});

test("OF-15 Lọc theo stage", async ({ page }) => {
  await moQuyTrinhOF(page);
  const cot = [/^Stage$/i];
  const ds = await bs.giaTriBang(page, cot, true);
  const stages = [...new Set(ds.map(d => d[0]).filter(Boolean))];
  bs.can(stages.length >= 2, "hai stage có dữ liệu và cột Stage đọc được");
  const loc = await bs.boLoc(page, 'select[name="stage_id"], select[name="stage"]', /stage/i, stages[0]);
  await bs.apDungLoc(page, loc.panel);
  await expect.poll(async () => {
    const sau = await bs.giaTriBang(page, cot, true);
    return sau.length > 0 && sau.every(d => bs.chuanHoa(d[0]) === bs.chuanHoa(stages[0]));
  }).toBe(true);
});

async function moFormQuyTrinhOF(page) {
  await moTrang(page, duongDanNghiViec);
  return bs.moForm(page, page, '[hx-get*="create-offboarding"]:not([hx-get*="instance_id"]):not([hx-get*="stage"])', 'input[name="title"]');
}

async function moFormStageOF(page) {
  await moTrang(page, duongDanNghiViec);
  const dot = await bs.tabDau(page, "#Offboarding");
  return bs.moForm(page, dot.content, '[hx-get*="create-offboarding-stage"]:not([hx-get*="instance_id"])', 'input[name="title"]');
}

async function moFormTaskOF(page) {
  await moTrang(page, duongDanNghiViec);
  const dot = await bs.tabDau(page, "#Offboarding");
  for (const stage of await dot.content.locator(".oh-accordion-meta__item").all()) {
    const body = stage.locator(".oh-accordion-meta__body");
    if (await body.count() && !(await body.isVisible())) {
      const head = await bs.hienThi(stage.locator(".oh-accordion-meta__header"));
      if (head) await head.click();
    }
    const selector = '[hx-get*="offboarding-add-task"]:not([hx-get*="instance_id"])';
    if (await bs.hienThi(stage.locator(selector))) return bs.moForm(page, stage, selector, 'input[name="title"]');
  }
  bs.can(false, "nút tạo task trong stage");
}

test("OF-17 Thiếu tên quy trình", async ({ page }) => {
  await bs.tenRong(await moFormQuyTrinhOF(page));
});

test("OF-19 Thiếu tên giai đoạn", async ({ page }) => {
  await bs.tenRong(await moFormStageOF(page));
});

test("OF-23 Thiếu tên nhiệm vụ", async ({ page }) => {
  await bs.tenRong(await moFormTaskOF(page));
});
