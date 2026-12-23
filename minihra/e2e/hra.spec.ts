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
  await page.goto("./");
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
  await page.goto("./");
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
  await page.goto("./");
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
  await page.goto("./");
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
  await page.goto("./");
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

/** Hraje nahodile, ale pokaždé stejně: chyba se dá zopakovat podle čísla semínka. */
function dice(seed: number) {
  return (max: number) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return Math.floor((seed / 2147483648) * max);
  };
}

const GAMES = Number(process.env.HER ?? 3);
for (let seed = 1; seed <= GAMES; seed++)
  for (const mode of ["Standard", "Junior"])
    test(`náhodná hra ${mode} ${seed} dojde na konec beze zbytku`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      const roll = dice(seed * 7919 + mode.length);
      await page.goto("./");
      await page.getByRole("button", { name: new RegExp(mode) }).click();
      for (const group of await page.getByRole("group").all()) {
        const radios = group.getByRole("radio");
        await radios.nth(roll(await radios.count())).check();
      }
      await page.getByRole("button", { name: /Začít/ }).click();

      const end = page.getByRole("button", { name: "Hrát znovu" });
      for (let step = 0; step < 60 && !(await end.isVisible()); step++) {
        const text = await page.locator("body").innerText();
        expect(text, `krok ${step}`).not.toMatch(/NaN|undefined|null|Infinity|--/);
        await noOverflow(page);
        for (const slider of await page.getByRole("slider").all()) await slider.fill(String(roll(21) * 5));
        const choices = page.locator("main li button:enabled");
        const count = await choices.count();
        if (count) await choices.nth(roll(count)).click();
        else await page.locator("main .btn-main").click();
      }
      await expect(end).toBeVisible();
      expect(await page.locator("body").innerText()).not.toMatch(/NaN|undefined|Infinity/);
      const score = Number(await page.locator("main section p span").first().innerText());
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
      await noOverflow(page);
      expect(errors).toEqual([]);
    });

test("poškozená uložená hra hru neshodí", async ({ page }) => {
  await page.goto("./");
  for (const broken of ['{"mode":"standard"}', '{"mode":"standard","setup":{},"decisions":[{}]}', "{", "5"]) {
    await page.evaluate((v) => localStorage.setItem("i4f-hra", v), broken);
    await page.reload();
    await expect(page.getByRole("button", { name: /Standard/ })).toBeVisible();
    await expect(page.getByRole("button", { name: /Pokračovat v rozehrané/ })).toHaveCount(0);
  }
});

test("ze hry jde odejít a vrátit se do ní", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: /Standard/ }).click();
  await page.getByRole("button", { name: "Začít první rok" }).click();
  await page.getByRole("button", { name: "Odejít" }).click();
  await page.getByRole("button", { name: "Pokračovat v rozehrané hře" }).click();
  await expect(page.getByText("Rok 1 z 10")).toBeVisible();
});

test("liga a učitelský panel bez serveru řeknou, že ještě neběží", async ({ page }) => {
  for (const hash of ["#/liga", "#/ucitel"]) {
    await page.goto(`./${hash}`);
    await expect(heading(page)).toHaveText("Ligu teprve otevřeme");
    await page.getByRole("link", { name: "Zahrát si hru" }).click();
    await expect(page.getByRole("button", { name: /Standard/ })).toBeVisible();
  }
});
