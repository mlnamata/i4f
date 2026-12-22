// Vykreslí náhledové obrázky pro sdílení odkazů (1200 × 630). Použití: npm run og -w web
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { PAGES } from "../app/content/pages.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const TONES = {
  "/hra": ["#0F7364", "#FFFFFF", "svetla"],
  "/skoly": ["#F2A9B8", "#26174A", "tmava"],
  "/summit": ["#26174A", "#FFFFFF", "svetla"],
};
const data = async (path, type) => `data:${type};base64,${(await readFile(root + path)).toString("base64")}`;
const base = await data("design/fonts/archivo-zaklad.woff2", "font/woff2");
const czech = await data("design/fonts/archivo-cestina.woff2", "font/woff2");
await mkdir(`${root}public/og`, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const { path, og, headline } of Object.values(PAGES)) {
  const title = headline.replace(/(?<=^| )([kszvuoai]) /gi, "$1\u00a0");
  const [bg, ink, logo] = TONES[path] ?? ["#F79321", "#26174A", "jednobarevna"];
  await page.setContent(`<!doctype html><style>
    @font-face { font-family: Archivo; src: url(${base}); font-weight: 400 800; font-stretch: 70% 100%; }
    @font-face { font-family: Archivo; src: url(${czech}); font-weight: 400 800; font-stretch: 70% 100%; unicode-range: U+0100-017F; }
    body { margin: 0; height: 630px; box-sizing: border-box; padding: 64px 72px; background: ${bg}; color: ${ink};
      display: flex; flex-direction: column; justify-content: space-between; font-family: Archivo; }
    h1 { margin: 0; font-weight: 800; font-stretch: 78%; font-size: ${title.length > 34 ? 112 : 144}px; line-height: .98; text-wrap: balance; }
    img { height: 104px; align-self: flex-start; }
  </style><img src="${await data(`public/brand/i4f-${logo}.svg`, "image/svg+xml")}"><h1>${title}</h1>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/og/${og}.png` });
}
await browser.close();
console.log("Hotovo: web/public/og/");
