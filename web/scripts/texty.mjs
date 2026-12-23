// Vypíše texty hotového webu do 02-texty-webu.md, aby šly číst a připomínkovat bez kódu.
// Použití: npm run build -w web && npm run texty -w web
import { readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { PAGES as INFO } from "../app/content/pages.ts";

const root = new URL("../", import.meta.url).pathname;
const PAGES = Object.values(INFO).map((p) => (p.path === "/" ? "index" : p.path.slice(1)));

const browser = await chromium.launch();
const page = await browser.newPage({ javaScriptEnabled: false });
let out = `# Web I4F – texty stránek

Soubor generuje \`npm run texty -w web\` z hotového webu. **Needituj ho ručně**, texty se mění v \`web/app/routes/\` a \`web/app/content/\`.

Pravidla psaní: studentům tykáme, učitelům a partnerům vykáme. Píšeme konkrétně, kdo, co, kdy a za kolik. Žádné „revoluční“ ani „zbohatni“, žádná hesla typu „X, ne Y“. Celý seznam zakázaných obratů je v [design briefu](03-design-brief.md#7-co-nesmíme-aby-web-nevypadal-jako-vygenerovaný).
`;

for (const name of PAGES) {
  const file = name === "index" || name === "404" ? `${name}.html` : `${name}/index.html`;
  await page.setContent(await readFile(`${root}build/client/${file}`, "utf8"));
  const lines = await page.evaluate(() => {
    const clean = (s) =>
      s
        .replace(/\s+/g, " ")
        .replace(/ ([,.])/g, "$1")
        .trim();
    const PREFIX = {
      H1: "## ",
      H2: "### ",
      H3: "#### ",
      DT: "**",
      LI: "- ",
      LABEL: "- Pole: ",
      LEGEND: "- Pole: ",
    };
    const seen = [];
    for (const el of document.querySelectorAll("main :is(h1,h2,h3,p,li,dt,dd,label,legend,button,a.btn)")) {
      if (el.closest("[aria-hidden=true]") || el.closest("p,button,a")?.contains(el) === false) continue;
      if (el.tagName === "LI" && el.querySelector("h2,h3,p,button")) continue;
      if (el.parentElement.closest("li,label") && !["H2", "H3", "P", "BUTTON"].includes(el.tagName)) continue;
      const copy = el.cloneNode(true);
      copy.querySelectorAll("option,select,[aria-hidden=true]").forEach((n) => n.remove());
      copy.querySelectorAll("br").forEach((n) => n.replaceWith(" "));
      copy.querySelectorAll("strong,span,a").forEach((n) => n.append(" "));
      const text = clean(copy.textContent);
      if (!text) continue;
      const tag = el.matches("a.btn,button") ? "BTN" : el.tagName;
      seen.push(tag === "BTN" ? `[${text}]` : tag === "DT" ? `**${text}**` : `${PREFIX[tag] ?? ""}${text}`);
    }
    const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content ?? "";
    return { title: document.title, description: meta("description"), seen };
  });
  const [h1, ...rest] = lines.seen;
  out += `\n---\n\n${h1}\n\n*Adresa: /${name === "index" ? "" : name}*\\\n*Titulek: ${lines.title}*\\\n*Popis: ${lines.description}*\n`;
  let list = false;
  for (const line of rest) {
    const item = line.startsWith("- ");
    out += item && list ? `${line}\n` : `\n${line}\n`;
    list = item;
  }
}
await browser.close();
await writeFile(`${root}02-texty-webu.md`, out.replaceAll("\u00a0", " "));
console.log("Hotovo: web/02-texty-webu.md");
