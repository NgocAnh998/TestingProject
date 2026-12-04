const { expect } = require("@playwright/test");

// Snapshot Admin trong ALL-ERROR-CONTEXT.md: nút có tên "Filter Filter"
// vì ảnh Filter cũng góp vào accessible name. Không tìm exact "Filter".
async function moLocUI(page) {
  const main = page.locator("#ohMainContent");
  const nut = main.getByRole("button", { name: /^(Filter\s*)+$/i }).first();
  await expect(nut).toBeVisible();
  await nut.click();
  const tieuDe = main.getByRole("heading", { name: /^Filter\b/i }).first();
  await expect(tieuDe).toBeVisible();
  // Lấy container chứa cả tiêu đề và nút Apply, không lấy riêng heading.
  const panel = tieuDe.locator("xpath=ancestor::*[.//button[normalize-space(.)='Apply' or normalize-space(.)='Apply Filters']][1]");
  await expect(panel).toBeVisible();
  await expect(tieuDe).toBeInViewport();
  await expect(panel.getByRole("button", { name: /^Apply( Filters?)?$/i }).first()).toBeEnabled();
  return { panel, tieuDe };
}

async function dongLocUI(page, loc) {
  await loc.panel.getByRole("button", { name: /^Close$/i }).first().click();
  // Drawer có thể vẫn attached nhưng trượt ra ngoài viewport.
  await expect(loc.tieuDe).not.toBeInViewport();
  await expect(page.locator("#ohMainContent").getByRole("button", { name: /^(Filter\s*)+$/i }).first()).toBeVisible();
}

async function kiemTraTruongLocUI(panel) {
  const truong = panel.locator('input:visible:not([type=hidden]):not([type=submit]):not([type=button]), select:visible, textarea:visible, [role=combobox]:visible');
  await expect.poll(async () => {
    for (const o of await truong.all()) {
      if (await o.isEnabled()) return true;
    }
    return false;
  }, { message: "Bộ lọc phải có ít nhất một trường thao tác được" }).toBe(true);
}

async function kiemTraUngVienUI(page) {
  const main = page.locator("#ohMainContent");
  const cot = main.getByRole("columnheader", { name: /^(candidate( name)?|name)$/i })
    .or(main.locator(".oh-sticky-table__th").filter({ hasText: /^(candidate( name)?|name)$/i }));
  const rong = main.getByText(/^(no (?:matching )?(?:search results?|records?|candidates?|data|results?)(?: found| available)?)[.!]?$/i);
  await expect.poll(async () => {
    for (const o of await cot.all()) if (await o.isVisible()) return true;
    for (const o of await rong.all()) if (await o.isVisible()) return true;
    return false;
  }, { message: "Candidate View phải có cột tên ứng viên hoặc thông báo danh sách rỗng" }).toBe(true);
  await expect(main).not.toContainText(/500 server error|traceback|application error|internal server error/i);
}

module.exports = { moLocUI, dongLocUI, kiemTraTruongLocUI, kiemTraUngVienUI };
