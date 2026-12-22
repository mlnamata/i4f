// Snímky hry pro úvodní stránku. Nejdřív spusť `npm run build -w minihra && npm run preview -w minihra`.
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const out = fileURLToPath(new URL("../public/img/", import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 360, height: 720 }, deviceScaleFactor: 2 });
const canvas = await browser.newPage();

/** PNG snímek převede na WebP přímo v prohlížeči. */
async function shot(name) {
  await page.waitForTimeout(300);
  const png = (await page.screenshot()).toString("base64");
  const webp = await canvas.evaluate(async (data) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL("image/webp", 0.85).split(",")[1];
  }, png);
  const { writeFile } = await import("node:fs/promises");
  await writeFile(`${out}${name}.webp`, Buffer.from(webp, "base64"));
}

// Pevný seed: první událost je Rozbitý mobil.
const SEED = Number(process.argv[2] ?? 13);
await page.addInitScript((seed) => {
  crypto.getRandomValues = (a) => a.fill(seed);
}, SEED);
await page.goto("http://localhost:4174");
await page.getByRole("button", { name: /Standard/ }).click();
await page.getByRole("button", { name: "Začít první rok" }).click();
await shot("hra-vyplata");
await page.getByRole("button", { name: "Rozdělit peníze" }).click();
await shot("hra-udalost");
await browser.close();
