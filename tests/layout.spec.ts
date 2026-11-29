import { expect, test } from "@playwright/test";

const widths = [320, 390, 768, 1024, 1440];

test.describe("layout", () => {
  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }, info) => {
      test.skip(info.project.name === "iphone", "device viewport is fixed");
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("hero headline and CTA are visible on first paint", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#hero-title")).toBeVisible();
    await expect(page.getByRole("link", { name: "Exploremos tu operación" }).first()).toBeVisible();
  });

  test("review capture", async ({ page }, info) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await page.screenshot({ path: `review/playwright/${info.project.name}.png`, fullPage: true });
  });
});
