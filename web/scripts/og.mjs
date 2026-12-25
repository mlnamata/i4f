// Vykreslí náhledové obrázky pro sdílení odkazů (1200 × 630). Použití: npm run og -w web
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { PAGES } from "../app/content/pages.ts";
import { colors } from "../design/tokens.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
// Údaj v pravém dolním rohu: [popisek, částka]
const LOOK = {
  domu: ["Na účet", "26 058 Kč"],
  "nauc-se": ["Sedm lekcí", "zdarma"],
  "vyplatni-paska": ["Hrubá mzda", "32 000 Kč"],
  brigada: ["Limit na DPP", "12 500 Kč"],
  rozpocet: ["Nájem", "9 000 Kč"],
  pujcka: ["RPSN", "1 410 %"],
  sporeni: ["Úrok", "5 %*"],
  investovani: ["Dnes", "−33 %"],
  podvody: ["Zpráva", "Doplaťte 29 Kč"],
  slovnicek: ["Co je to", "RPSN?"],
  hra: ["Rok 1 z 10", "Zbývá 9 000 Kč"],
  skoly: ["Cena pro školu", "0 Kč"],
  summit: ["Podzim 2027", "300 studentů"],
  partneri: ["Na našich akcích", "bez prodeje"],
  "zapoj-se": ["Měsíčně", "2 hodiny"],
};
const data = async (path, type) => `data:${type};base64,${(await readFile(root + path)).toString("base64")}`;
const [base, czech, naBarve] = await Promise.all([
  data("design/fonts/archivo-zaklad.woff2", "font/woff2"),
  data("design/fonts/archivo-cestina.woff2", "font/woff2"),
  data("public/brand/i4f-na-barve.svg", "image/svg+xml"),
]);
await mkdir(`${root}public/og`, { recursive: true });

const browser = await chromium.launch();
// Víc stránek sdílí jeden obrázek, platí nadpis té první.
const images = new Map(
  Object.values(PAGES)
    .reverse()
    .map((p) => [p.og, p.headline]),
);
await Promise.all(
  [...images].map(async ([og, headline]) => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const title = headline
      .replace(/(?<=^| )([kszvuoai]) /gi, "$1\u00a0")
      .replace(/(\d) (?=\d|tisíc)/g, "$1\u00a0");
    const [label, value] = LOOK[og] ?? [];
    await page.setContent(`<!doctype html><style>
    @font-face { font-family: Archivo; src: url(${base}); font-weight: 400 900; font-stretch: 62% 100%; }
    @font-face { font-family: Archivo; src: url(${czech}); font-weight: 400 900; font-stretch: 62% 100%; unicode-range: U+0100-017F; }
    body { margin: 0; height: 630px; box-sizing: border-box; padding: 58px 68px; overflow: hidden; position: relative;
      background: ${colors.brand}; color: ${colors.onbrand}; font-family: Archivo; }
    h1 { margin: 0; font-weight: 700; font-stretch: 88%; letter-spacing: -0.02em; line-height: 1.08; text-wrap: balance; max-width: 1060px;
      font-size: ${title.length > 34 ? 88 : title.length > 22 ? 100 : 116}px; }
    img { position: absolute; left: 68px; bottom: 58px; height: 92px; }
    .slip { position: absolute; right: 68px; bottom: 54px; background: ${colors.paper}; color: ${colors.ink};
      border-radius: 14px; padding: 18px 28px 16px; font-size: 25px; }
    .slip b { display: block; font-weight: 700; font-stretch: 86%; letter-spacing: -0.015em; font-size: 54px; line-height: 1.05; }
  </style><h1>${title}</h1><img src="${naBarve}">${label ? `<div class="slip">${label}<b>${value}</b></div>` : ""}`);
    await page.evaluate(() => document.fonts.ready);
    const hit = await page.evaluate(() => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("h1"));
      const low = Math.max(...[...range.getClientRects()].map((r) => r.bottom));
      return low > 630 - 58 - 92;
    });
    if (hit) console.error(`Nadpis se dotýká loga: ${og}`);
    await page.screenshot({ path: `${root}public/og/${og}.png` });
    await page.close();
  }),
);
await browser.close();
console.log(`Hotovo: web/public/og/, obrázků: ${images.size}`);
