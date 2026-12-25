import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { LEKCE } from "../app/content/lekce";
import { PAGES } from "../app/content/pages";

// Stránku 404 hlídá samostatný test, má jiný stav odpovědi.
const pages = Object.values(PAGES).filter((p) => p.path !== "/404");

async function check(page: Page) {
  await page.waitForLoadState("networkidle");
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(extra, "stránka přetéká do strany").toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
}

for (const { path, title } of pages) {
  test(`stránka ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
    page.on("pageerror", (e) => problems.push(e.message));
    const response = await page.goto(path);
    expect(response!.status()).toBe(200);
    await expect(page).toHaveTitle(title);
    await expect(page.locator("body")).not.toContainText("[DOPLNIT");
    await expect(page.locator("h1")).toHaveCount(1);
    await check(page);
    expect(problems).toEqual([]);
    // Úzký telefon
    await page.setViewportSize({ width: 320, height: 640 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      0,
    );
  });
}

test("neznámá adresa vrátí účtenku se stavem 404", async ({ page }) => {
  const response = await page.goto("/neco/co/neexistuje");
  expect(response!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/nenamarkovali/);
  await check(page);
  await page.getByRole("link", { name: "Zpátky na úvod" }).click();
  await expect(page).toHaveURL("/");
});

test("odkazy uvnitř webu nikam nespadnou", async ({ page, request }) => {
  const seen = new Set<string>();
  const anchors: string[] = [];
  for (const { path } of pages) {
    await page.goto(path);
    const found = await page
      .locator("a[href^='/'], a[href^='#'], img[src^='/']")
      .evaluateAll((a) => a.map((x) => x.getAttribute("href") ?? x.getAttribute("src")!));
    for (const href of found) {
      seen.add(href.split("#")[0] || path);
      if (/#[a-z]/.test(href)) anchors.push(href.startsWith("#") ? path + href : href);
    }
  }
  for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
  for (const href of new Set(anchors.filter((a) => !a.startsWith("/hrat")))) {
    const [path, id] = href.split("#");
    expect(await (await request.get(path)).text(), href).toContain(`id="${id}"`);
  }
});

test("menu na mobilu se otevře, zavře klávesou Escape a po kliknutí na odkaz", async ({ page, isMobile }) => {
  test.skip(!isMobile, "na počítači je nabídka vidět pořád");
  await page.goto("/");
  const open = page.locator("header details");
  await page.locator("header summary").click();
  await expect(open).toHaveAttribute("open", "");
  await check(page);
  await page.keyboard.press("Escape");
  await expect(open).not.toHaveAttribute("open", "");
  await page.locator("header summary").click();
  await open.getByRole("link", { name: "Pro školy" }).click();
  await expect(page).toHaveURL("/skoly");
  await expect(open).not.toHaveAttribute("open", "");
});

test("výplata jde rozdělit klávesnicí", async ({ page }) => {
  await page.goto("/");
  const handle = page.getByRole("slider").first();
  const before = await handle.getAttribute("aria-valuetext");
  await handle.focus();
  await handle.press("ArrowRight");
  await expect(handle).not.toHaveAttribute("aria-valuetext", before!);
});

for (const { slug, title } of LEKCE) {
  test(`lekce ${title}: otázky, razítko a uložený postup`, async ({ page }) => {
    await page.goto(`/nauc-se/${slug}`);
    const questions = page.locator("section", { hasText: "Zkus si to bez nápovědy" }).locator("fieldset");
    await expect(questions).toHaveCount(3);
    for (let i = 0; i < 3; i++) await questions.nth(i).getByRole("button").first().click();
    const result = page.locator("[role=status]", { hasText: "Hotovo" });
    await expect(result).toBeVisible();
    await check(page);
    // Druhá odpověď na stejnou otázku už nic nezmění.
    const text = await result.innerText();
    await questions.first().getByRole("button").last().click({ force: true });
    await expect(result).toHaveText(text, { useInnerText: true });
    await page.goto("/nauc-se");
    await expect(page.getByText("Máš 1 lekci ze 7.")).toBeVisible();
  });
}

test("posuvníky v lekcích počítají", async ({ page }) => {
  for (const slug of ["vyplatni-paska", "brigada", "pujcka", "sporeni", "investovani"]) {
    await page.goto(`/nauc-se/${slug}`);
    const lab = page.locator("section", { has: page.getByRole("slider") }).first();
    const before = await lab.innerText();
    await lab.getByRole("slider").first().focus();
    await page.keyboard.press("End");
    expect(await lab.innerText(), slug).not.toBe(before);
    expect(await lab.innerText(), slug).not.toMatch(/NaN|Infinity|undefined/);
  }
});

test("poškozený uložený postup stránku nerozbije", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("i4f-lekce", "{rozbité"));
  await page.goto("/nauc-se");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("ukázka hry odpoví na volbu", async ({ page }) => {
  await page.goto("/hra");
  await page.getByRole("button", { name: /^Podepsat/ }).click();
  await page.getByRole("button", { name: "Další událost" }).click();
  await expect(page.getByRole("button", { name: /^Podepsat/ })).toHaveCount(0);
});

test("hra běží na stejné adrese a jde do ní z hlavičky", async ({ page, isMobile }) => {
  const problems: string[] = [];
  page.on("console", (m) => m.type() === "error" && problems.push(m.text()));
  await page.goto("/");
  if (isMobile) await page.locator("header summary").click();
  await page.locator("header").getByRole("link", { name: "Zahrát si hru" }).locator("visible=true").click();
  await expect(page).toHaveURL(/\/hrat\//);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(problems).toEqual([]);
});

test("bez klíčů web místo formuláře řekne, co dál", async ({ page }) => {
  await page.goto("/skoly");
  await expect(page.getByRole("button", { name: "Odeslat objednávku" })).toHaveCount(0);
  await check(page);
});
