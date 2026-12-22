import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const heading = (page: Page) => page.getByRole("heading", { level: 1 });
const noOverflow = async (page: Page) =>
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

async function playStandardYear(page: Page, last: boolean) {
  await page.getByRole("button", { name: /Rozdělit peníze|Pokračovat/ }).click();
  await page.locator("main li button:enabled").first().click();
  await page.getByRole("button", { name: "Uzavřít rok" }).click();
  await expect(heading(page)).toHaveText(/Konec \d+\. roku/);
  await page.getByRole("button", { name: last ? "Ukázat výsledek" : "Další rok" }).click();
}

test("Standard: celá hra od výběru cesty po výsledek", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Standard/ }).click();
  await page.getByRole("button", { name: "Začít první rok" }).click();
  await expect(heading(page)).toContainText("312");
  for (let year = 1; year <= 10; year++) {
    await noOverflow(page);
    await playStandardYear(page, year === 10);
  }
  await expect(page.getByText("ze 100 bodů finančního zdraví")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tři největší rozhodnutí" })).toBeVisible();
  await noOverflow(page);
  const download = page.waitForEvent("download");
  await page.evaluate(() => Object.defineProperty(navigator, "canShare", { value: () => false }));
  await page.getByRole("button", { name: "Sdílet výsledek" }).click();
  expect((await download).suggestedFilename()).toBe("prvnich-10-let.png");
  await page.getByRole("button", { name: "Hrát znovu" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("Junior: celý školní rok", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Junior/ }).click();
  await page.getByRole("button", { name: "Začít v září" }).click();
  for (let month = 1; month <= 12; month++) {
    await noOverflow(page);
    await page.getByRole("button", { name: /Rozdělit peníze|Další měsíc/ }).click();
    if (month % 2 === 0) {
      await page.locator("main li button").first().click();
      await page.getByRole("button", { name: /Další měsíc|Ukázat výsledek/ }).click();
    }
  }
  await expect(page.getByRole("heading", { name: "Co si z toho vzít" })).toBeVisible();
});

test("rozehraná hra přežije obnovení stránky", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Standard/ }).click();
  await page.getByRole("button", { name: "Začít první rok" }).click();
  await playStandardYear(page, false);
  const stats = await page.locator("dl").first().innerText();
  await page.reload();
  await page.getByRole("button", { name: "Pokračovat v rozehrané hře" }).click();
  await expect(page.getByText("Rok 2 z 10")).toBeVisible();
  expect(await page.locator("dl").first().innerText()).toBe(stats);
});

test("hra jde ovládat jen klávesnicí", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Standard/ }).press("Enter");
  await page.getByRole("button", { name: "Začít první rok" }).press("Enter");
  await expect(heading(page)).toBeFocused();
  await page.getByRole("slider", { name: "Zábava" }).press("ArrowRight");
  await expect(page.getByRole("slider", { name: "Rezerva" })).toHaveValue("35");
});

test("obrazovky hry nemají chyby přístupnosti", async ({ page }) => {
  const check = async (name: string) => {
    // Animace příchodu obrazovky by jinak zkreslila měření kontrastu.
    await page.waitForTimeout(400);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${name}, ${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  };
  await page.goto("/");
  await check("úvod");
  await page.getByRole("button", { name: /Standard/ }).click();
  await check("výběr");
  await page.getByRole("button", { name: "Začít první rok" }).click();
  await check("rozdělení");
  await page.getByRole("button", { name: "Rozdělit peníze" }).click();
  await check("událost");
  await page.locator("main li button:enabled").first().click();
  await check("výsledek události");
  await page.getByRole("button", { name: "Uzavřít rok" }).click();
  await check("konec roku");
});
