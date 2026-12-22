import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGES } from "../app/content/pages";

// Stránku 404 hlídá samostatný test, má jiný stav odpovědi.
const pages = Object.values(PAGES).filter((p) => p.path !== "/404");

for (const { path, title } of pages) {
  test(`stránka ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    const response = await page.goto(path);
    expect(response!.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      0,
    );
    expect(problems).toEqual([]);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  });
}

test("neznámá adresa vrátí 404", async ({ page }) => {
  const response = await page.goto("/neexistuje");
  expect(response!.status()).toBe(404);
  await expect(page.locator("h1")).toBeVisible();
});

test("odkazy uvnitř webu nikam nespadnou", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    for (const href of await page
      .locator("a[href^='/']")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href")!)))
      seen.add(href.split("#")[0]);
  }
  for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
});

test("výplata jde rozdělit klávesnicí", async ({ page }) => {
  await page.goto("/");
  const handle = page.getByRole("slider", { name: "Investice" });
  const result = page.getByText(/Po deseti letech máš/);
  const before = await result.innerText();
  await handle.focus();
  await handle.press("ArrowRight");
  await expect(result).not.toHaveText(before);
});

test("ukázka hry odpoví na volbu", async ({ page }) => {
  await page.goto("/hra");
  await page.getByRole("button", { name: /^Podepsat/ }).click();
  await page.getByRole("button", { name: "Další událost" }).click();
  await expect(page.getByRole("button", { name: /^Podepsat/ })).toHaveCount(0);
});

test("objednávka workshopu ukáže chyby u polí", async ({ page }) => {
  await page.goto("/skoly");
  await page.getByRole("button", { name: "Odeslat objednávku" }).click();
  await expect(page.getByLabel("Název školy")).toBeFocused();
  await expect(page.getByLabel("Název školy")).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByText("Tohle pole potřebujeme vyplnit.").first()).toBeVisible();
});
