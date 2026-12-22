// Vysází dokumenty z repozitáře do PDF ve vzhledu I4F.
// Použití: npm run pdf -w web
import { mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { marked } from "marked";

const root = fileURLToPath(new URL("../../", import.meta.url));
const ORANGE = "#F79321";
const DOCS = [
  {
    from: "minihra/02-metodika-pro-ucitele.md",
    to: "web/public/materialy/metodika-prvnich-10-let.pdf",
    color: "#F2A9B8",
  },
  {
    from: "docs/02-partnersky-one-pager.md",
    to: "docs/pdf/partnersky-one-pager.pdf",
    color: ORANGE,
    onePage: true,
  },
  { from: "docs/04-scenar-workshopu.md", to: "docs/pdf/scenar-workshopu.pdf", color: "#F2A9B8" },
  { from: "docs/05-test-znalosti.md", to: "docs/pdf/test-znalosti.pdf", color: "#F2A9B8" },
  { from: "docs/06-eticky-kodex-partnera.md", to: "docs/pdf/eticky-kodex-partnera.pdf", color: ORANGE },
  { from: "docs/07-souhlasy.md", to: "docs/pdf/souhlasy.pdf", color: ORANGE },
];

const asset = async (path, type) => `data:${type};base64,${(await readFile(root + path)).toString("base64")}`;
const [base, czech, dark, mono] = await Promise.all([
  asset("web/design/fonts/archivo-zaklad.woff2", "font/woff2"),
  asset("web/design/fonts/archivo-cestina.woff2", "font/woff2"),
  asset("web/public/brand/i4f-tmava.svg", "image/svg+xml"),
  asset("web/public/brand/i4f-jednobarevna.svg", "image/svg+xml"),
]);

const css = ({ color, onePage }) => `
@font-face { font-family: Archivo; src: url(${base}); font-weight: 400 800; font-stretch: 70% 100%; }
@font-face { font-family: Archivo; src: url(${czech}); font-weight: 400 800; font-stretch: 70% 100%; unicode-range: U+0100-017F; }
* { box-sizing: border-box; }
@page { size: A4; margin: ${onePage ? "0 0 6mm" : "14mm 0"}; }
@page :first { margin-top: 0; }
body { margin: 0; color: #26174A; font: ${onePage ? "10pt/1.42" : "10.2pt/1.42"} Archivo, "DejaVu Sans", sans-serif; }
header { background: ${color}; padding: ${onePage ? "9mm 16mm 7mm" : "14mm 16mm 10mm"}; display: flex; justify-content: space-between; align-items: flex-start; gap: 12mm; }
header img { height: ${onePage ? "11mm" : "13mm"}; }
h1, h2, h3 { font-weight: 800; font-stretch: 78%; line-height: 1.05; margin: 0; break-after: avoid; text-wrap: balance; }
h1 { font-size: ${onePage ? "26pt" : "32pt"}; }
main { padding: ${onePage ? "5mm" : "8mm"} 16mm 0; }
h2 { font-size: 18pt; margin: 6.5mm 0 2.5mm; }
h3 { font-size: ${onePage ? "13pt" : "13pt"}; margin: ${onePage ? "4mm 0 1.5mm" : "5mm 0 2mm"}; }
main > :first-child { margin-top: 0; }
p, ul, ol { margin: 0 0 ${onePage ? "2mm" : "2.5mm"}; }
ul, ol { padding-left: 5mm; }
li { margin-bottom: 1mm; }
li, tr, blockquote { break-inside: avoid; }
table { width: 100%; border-collapse: collapse; margin: 2mm 0 4mm; }
th { text-align: left; border-bottom: 0.6mm solid; padding: 1mm 2mm 1mm 0; }
td { border-bottom: 0.25mm solid #26174A; padding: ${onePage ? "0.9mm" : "1.8mm"} 2mm ${onePage ? "0.9mm" : "1.8mm"} 0; vertical-align: top; }
thead:not(:has(th:not(:empty))) { display: none; }
.check { list-style: none; margin-left: -5mm; }
td:first-child, th:first-child { padding-right: 4mm; }
tr:has(td:nth-child(3)) td:first-child { white-space: nowrap; }
td:empty { height: 9mm; width: 60%; }
a { color: inherit; }
code { font: inherit; background: ${color}; padding: 0 1mm; }
hr { border: 0; break-after: page; }
`;

const browser = await chromium.launch();
await Promise.all(
  DOCS.map(async (doc) => {
    const markdown = (await readFile(root + doc.from, "utf8"))
      // Jednopísmenné předložky nesmí zůstat na konci řádku
      .replace(/(?<![\p{L}\p{N}])([kszvuoaiKSZVUOAI]) (?=[\p{L}\p{N}])/gu, "$1\u00a0")
      // Odkazy na soubory v repozitáři nemají na papíře smysl
      .replace(/\[([^\]]+)\]\((?!https?:)[^)]+\)/g, "$1");
    const [, title, rest] = markdown.match(/^# (.+)\n([\s\S]*)$/);
    const page = await browser.newPage();
    await page.setContent(
      `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>${title}</title><style>${css(doc)}</style></head>
      <body><header><h1>${title}</h1><img src="${doc.color === ORANGE ? mono : dark}" alt="I4F"></header><main>${marked.parse(rest).replaceAll("<li>☐", '<li class="check">☐')}</main></body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    await mkdir(dirname(root + doc.to), { recursive: true });
    await page.pdf({ path: root + doc.to, preferCSSPageSize: true, printBackground: true, tagged: true });
    const missing = markdown.match(/\[DOPLNIT/g)?.length ?? 0;
    console.log(`${doc.to}${missing ? `, chybí doplnit: ${missing}` : ""}`);
  }),
);
await browser.close();
