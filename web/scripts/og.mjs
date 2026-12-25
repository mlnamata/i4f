// Vykreslí náhledové obrázky pro sdílení odkazů (1200 × 630). Použití: npm run og -w web
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { PAGES } from "../app/content/pages.ts";
import { colors } from "../design/tokens.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
// Obrázek předmětu a barva jeho pozadí, stejná jako na stránce (design/veci.ts)
const LOOK = {
  domu: ["student", "brand"],
  "nauc-se": ["uctenka", "brand"],
  "vyplatni-paska": ["nuzky", "reserve"],
  brigada: ["tac", "fun"],
  rozpocet: ["obalky", "ink"],
  pujcka: ["hacek", "brand"],
  sporeni: ["ucet", "fun"],
  investovani: ["schody", "ink"],
  podvody: ["balik", "reserve"],
  slovnicek: ["lupa", "reserve"],
  hra: ["mobil", "fun"],
  skoly: ["lavice", "ink"],
  summit: ["stul", "brand"],
  partneri: ["stul", "brand"],
  "zapoj-se": ["mikina", "fun"],
};
const data = async (path, type) => `data:${type};base64,${(await readFile(root + path)).toString("base64")}`;
const [base, czech, naBarve, svetla, tmava] = await Promise.all([
  data("design/fonts/archivo-zaklad.woff2", "font/woff2"),
  data("design/fonts/archivo-cestina.woff2", "font/woff2"),
  data("public/brand/i4f-na-barve.svg", "image/svg+xml"),
  data("public/brand/i4f-svetla.svg", "image/svg+xml"),
  data("public/brand/i4f-tmava.svg", "image/svg+xml"),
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
    const [vec, tone] = LOOK[og] ?? ["lupa", "reserve"];
    const student = vec === "student";
    const pic = await data(
      student ? "public/img/student-1100.webp" : `design/veci/${vec}-1248.webp`,
      "image/webp",
    );
    const dark = tone === "ink" || tone === "reserve";
    const logo = tone === "brand" ? naBarve : dark ? svetla : tmava;
    const longest = Math.max(...title.split(/[ -]/).map((w) => w.length));
    await page.setContent(`<!doctype html><style>
    @font-face { font-family: Archivo; src: url(${base}); font-weight: 400 900; font-stretch: 62% 100%; }
    @font-face { font-family: Archivo; src: url(${czech}); font-weight: 400 900; font-stretch: 62% 100%; unicode-range: U+0100-017F; }
    body { margin: 0; height: 630px; box-sizing: border-box; padding: 58px 68px; overflow: hidden; position: relative;
      background: ${colors[tone]}; color: ${dark ? colors.paper : colors.ink}; font-family: Archivo; }
    h1 { position: relative; margin: 0; width: 600px; font-weight: 900; font-stretch: 62%; text-transform: uppercase; letter-spacing: -0.005em; word-spacing: 0.07em;
      line-height: 0.97; text-wrap: balance; font-size: ${Math.min(title.length > 32 ? 96 : title.length > 22 ? 112 : 134, Math.round(1250 / longest))}px; }
    .logo { position: absolute; left: 68px; bottom: 50px; height: 84px; }
    .pic { position: absolute; right: 0; top: 0; width: 640px; height: 630px; object-fit: cover;
      -webkit-mask: linear-gradient(to right, #0000, #000 14%); }
    .student { position: absolute; right: 24px; top: 0; width: 500px; }
  </style><img class="${student ? "student" : "pic"}" src="${pic}"><h1>${title}</h1><img class="logo" src="${logo}">`);
    await page.evaluate(() => document.fonts.ready);
    const hit = await page.evaluate(() => {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("h1"));
      const low = Math.max(...[...range.getClientRects()].map((r) => r.bottom));
      return low > 630 - 50 - 84;
    });
    if (hit) console.error(`Nadpis se dotýká loga: ${og}`);
    await page.screenshot({ path: `${root}public/og/${og}.png` });
    await page.close();
  }),
);
await browser.close();
console.log(`Hotovo: web/public/og/, obrázků: ${images.size}`);
