import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const widths = [360, 390, 430, 768, 1024, 1280, 1440, 1920];
const publicPages = ["/", "/fitur", "/harga", "/tentang", "/faq", "/kontak", "/privasi", "/syarat", "/masuk", "/daftar", "/lupa-sandi"];
const pages = [...publicPages, "/dev/komponen", "/dev/kerangka/dashboard"];

for (const theme of ["dark", "light"]) for (const path of pages) {
  test(`${path} ${theme}: 8 lebar layar dan aksesibilitas`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript((value) => localStorage.setItem("studymate-theme", value), theme);
    await page.goto(path);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const report = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        small: [...document.querySelectorAll<HTMLElement>("button, summary, input:not([type=file], [type=radio], [type=checkbox]), label:has([type=radio], [type=checkbox]), nav a")]
          .filter((el) => el.offsetParent && el.offsetHeight > 0 && (el.offsetHeight < 44 || el.offsetWidth < 44))
          .map((el) => el.outerHTML.slice(0, 120)),
      }));
      expect(report, `lebar ${width}`).toEqual({ overflow: 0, small: [] });
      if ([390, 768, 1280].includes(width)) {
        const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" ")}`), `lebar ${width}`).toEqual([]);
        await page.screenshot({ path: info.outputPath(`${width}.png`), fullPage: true });
      }
    }
    expect(errors).toEqual([]);
  });
}

test("menu bawah dan laci Lainnya bekerja di ponsel", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/dev/kerangka/dashboard");
  await page.getByRole("link", { name: "Tutor", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1, name: "AI Tutor" })).toBeVisible();
  await page.getByRole("button", { name: "Lainnya" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Flashcard" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Flashcard" })).toBeVisible();
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("semua menu samping membuka halamannya", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/dev/kerangka/dashboard");
  const links = page.getByRole("navigation", { name: "Menu utama" }).getByRole("link");
  await expect(links).toHaveCount(11);
  for (let i = 0; i < 11; i++) {
    const name = await links.nth(i).innerText();
    await links.nth(i).click();
    await expect(page.getByRole("heading", { level: 1, name, exact: true })).toBeVisible();
    await expect(links.nth(i)).toHaveAttribute("aria-current", "page");
  }
});

test("tema bisa diganti dan bertahan setelah dimuat ulang", async ({ page }) => {
  await page.goto("/dev/kerangka/dashboard");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: /Menu akun/ }).click();
  await page.getByRole("menuitemradio", { name: "Terang" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("dialog: Escape menutup dan fokus kembali", async ({ page }) => {
  await page.goto("/dev/komponen");
  const trigger = page.getByRole("button", { name: "Buka modal" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.getByRole("button", { name: "Hapus deck" }).click();
  await page.getByRole("alertdialog").getByRole("button", { name: "Hapus deck" }).click();
  await expect(page.getByText("Deck dihapus", { exact: true })).toBeVisible();
});

test("unggah berkas membaca PDF dan menolak yang palsu", async ({ page }) => {
  await page.goto("/dev/komponen");
  const input = page.locator("input[type=file]");
  await input.setInputFiles({ name: "palsu.pdf", mimeType: "application/pdf", buffer: Buffer.from("bukan") });
  await expect(page.getByText("Berkas ini bukan PDF yang valid.")).toBeVisible();
  await input.setInputFiles({ name: "bab1.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.7") });
  await expect(page.getByText("Berhasil diunggah")).toBeVisible();
});

test("semua tautan internal situs publik hidup dan judul halaman unik", async ({ page, request }) => {
  const found = new Set<string>();
  const titles = new Set<string>();
  for (const path of publicPages) {
    await page.goto(path);
    titles.add(await page.title());
    await expect(page.locator("h1")).toHaveCount(1);
    for (const href of await page.locator("a").evaluateAll((links) => links.map((a) => a.getAttribute("href") ?? "KOSONG"))) {
      if (href.startsWith("#")) await expect(page.locator(href), `${path} ${href}`).toHaveCount(1);
      else found.add(href);
    }
  }
  expect(titles.size).toBe(publicPages.length);
  for (const href of found) expect((await request.get(href)).status(), href).toBe(200);
  for (const file of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/opengraph-image"]) expect((await request.get(file)).status(), file).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
});

test("contoh interaktif di landing page bekerja", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Kuliah", { exact: true }).click();
  await expect(page.getByText("sebanding dengan 1/λ⁴")).toBeVisible();
  await page.getByRole("button", { name: "Ribosom" }).click();
  await expect(page.getByText(/^Belum tepat/)).toBeVisible();
  await page.getByRole("button", { name: /Balik kartu/ }).click();
  await expect(page.getByText(/^Mitosis menghasilkan/)).toBeVisible();
});

test("menu ponsel situs publik", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Buka menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Harga" }).click();
  await expect(page).toHaveURL("/harga");
  await expect(page.getByRole("dialog")).toBeHidden();
});
