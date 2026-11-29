import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("no serious or critical axe violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  const blocking = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  for (const v of blocking) {
    console.log(`${v.impact}: ${v.id} — ${v.help}\n  ${v.nodes.map((n) => n.target.join(" ")).join("\n  ")}`);
  }
  expect(blocking).toEqual([]);
});

test("keyboard reaches the primary CTA and the demo", async ({ page }, info) => {
  test.skip(info.project.name === "iphone", "no keyboard");
  await page.goto("/");
  const seen: string[] = [];
  // Safari only tabs to links with Option-Tab (or the "Press Tab to highlight each item" setting).
  const key = info.project.name === "webkit" ? "Alt+Tab" : "Tab";
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press(key);
    seen.push(await page.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 40) ?? ""));
  }
  expect(seen.some((t) => t.startsWith("Exploremos tu operación"))).toBe(true);
  expect(seen.some((t) => t.startsWith("Revisar catálogo"))).toBe(true);
});
