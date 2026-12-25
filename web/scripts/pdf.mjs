// Vysází příručky, pracovní listy, plakát a šablony ve vzhledu I4F.
// Zdroje: dokumenty v docs/ a minihra/ (Markdown), stránky v web/tisk/.
// Použití: npm run pdf -w web [-- část názvu]
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { marked } from "marked";
import { colors } from "../design/tokens.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const only = process.argv[2];
const PUBLIC = "web/public/materialy/";

// lead = titulní strana s obrázkem `vec` a jeho barvou, onePage = natěsno na jednu A4
const DOCS = [
  { from: "minihra/02-metodika-pro-ucitele.md", to: `${PUBLIC}metodika-prvnich-10-let.pdf`, tone: "brand" },
  {
    from: "docs/08-prirucka-lektora.md",
    to: `${PUBLIC}prirucka-lektora.pdf`,
    tone: "ink",
    vec: "lavice",
    lead: "Jak vést devadesát minut o penězích, co dělat, když třída mlčí, a co nikdy neříkat.",
  },
  {
    from: "docs/09-prirucka-ambasadora.md",
    to: `${PUBLIC}prirucka-ambasadora.pdf`,
    tone: "brand",
    vec: "batoh",
    lead: "První čtyři týdny, zprávy k odeslání a osm věcí, které na škole fungují.",
  },
  { from: "docs/10-pruvodce-pro-hosty.md", to: `${PUBLIC}prirucka-mentora.pdf`, tone: "brand" },
  {
    from: "docs/06-eticky-kodex-partnera.md",
    to: `${PUBLIC}eticky-kodex.pdf`,
    tone: "ink",
    onePage: true,
    text: "14pt",
  },
  {
    from: "docs/02-partnersky-one-pager.md",
    to: "docs/pdf/partnersky-one-pager.pdf",
    tone: "brand",
    onePage: true,
  },
  { from: "docs/04-scenar-workshopu.md", to: "docs/pdf/scenar-workshopu.pdf", tone: "brand" },
  { from: "docs/05-test-znalosti.md", to: "docs/pdf/test-znalosti.pdf", tone: "brand" },
  { from: "docs/07-souhlasy.md", to: "docs/pdf/souhlasy.pdf", tone: "brand" },
  {
    from: "docs/11-provozni-prirucka-summitu.md",
    to: "docs/pdf/provozni-prirucka-summitu.pdf",
    tone: "brand",
    vec: "stul",
    lead: "Kdo, kdy a kde. Pro tým a dobrovolníky, vytisknout a mít v kapse.",
  },
];
const LAYOUTS = [
  { from: "pruvodce", to: `${PUBLIC}pruvodce-prvni-vyplatou.pdf`, title: "Průvodce první výplatou" },
  { from: "listy", to: `${PUBLIC}pracovni-listy.pdf`, title: "Pracovní listy s řešením" },
  { from: "prezentace", to: `${PUBLIC}prezentace-workshop.pdf`, title: "Prezentace k workshopu I4F" },
  { from: "plakat", to: `${PUBLIC}plakat-a3.pdf`, title: "Kam jde výplata" },
  { from: "manual", to: `${PUBLIC}design-manual.pdf`, title: "I4F design manuál" },
  { from: "jmenovky", to: "docs/pdf/jmenovky-summit.pdf", title: "Jmenovky na I4F Summit" },
];

const asset = async (path, type) => `data:${type};base64,${(await readFile(root + path)).toString("base64")}`;
const svg = (name) => asset(`web/public/brand/i4f-${name}.svg`, "image/svg+xml");
const [base, czech, tmava, svetla, naBarve, jednobarevna, styl] = await Promise.all([
  asset("web/design/fonts/archivo-zaklad.woff2", "font/woff2"),
  asset("web/design/fonts/archivo-cestina.woff2", "font/woff2"),
  svg("tmava"),
  svg("svetla"),
  svg("na-barve"),
  svg("jednobarevna"),
  readFile(`${root}web/tisk/styl.css`, "utf8"),
]);
const logo = { tmava, svetla, naBarve, jednobarevna };
// Obrázky předmětů z web/design/veci. Barva plochy k nim patří podle design/veci.ts.
const veci = Object.fromEntries(
  await Promise.all(
    (await readdir(`${root}web/design/veci`))
      .filter((file) => file.endsWith("-1248.webp"))
      .map(async (file) => [
        file.replace("-1248.webp", ""),
        await asset(`web/design/veci/${file}`, "image/webp"),
      ]),
  ),
);
const foto = {
  hodina: await asset("web/public/img/hodina-1600.webp", "image/webp"),
  kulaty: await asset("web/public/img/kulaty-1600.webp", "image/webp"),
  parta: await asset("web/public/img/parta-1600.webp", "image/webp"),
  student: await asset("web/public/img/student-1100.webp", "image/webp"),
};
const vars = `:root { ${Object.entries(colors)
  .map(([name, value]) => `--${name}: ${value};`)
  .join(" ")} }`;
const fonts = [
  [base, ""],
  [czech, "unicode-range: U+0100-017F;"],
]
  .map(
    ([src, range]) =>
      `@font-face { font-family: Archivo; src: url(${src}); font-weight: 400 900; font-stretch: 62% 100%; ${range} }`,
  )
  .join("\n");

// Předložky a čísla s jednotkou nesmí zůstat na konci řádku. Značek HTML se to netýká.
const glue = (html) =>
  html.replace(/(<style>[\s\S]*?<\/style>|<[^>]+>)|([^<]+)/g, (_, tag, text) =>
    tag
      ? tag
      : text
          .replace(/(?<![\p{L}\p{N}])([kszvuoaiKSZVUOAI]) (?=[\p{L}\p{N}„])/gu, "$1\u00a0")
          .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
          .replace(/(\d) (?=(Kč|%|mm|px|let|dní|dnů)(?!\p{L}))/gu, "$1\u00a0"),
  );
const html = (title, css, body) =>
  `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>${title}</title><style>${fonts}\n${vars}\n${styl}\n${css}</style></head>${glue(body)}</html>`;

async function markdown(doc) {
  const source = await readFile(root + doc.from, "utf8");
  // Odkazy na soubory v repozitáři nemají na papíře smysl
  const [, title, rest] = source
    .replace(/\[([^\]]+)\]\((?!https?:)[^)]+\)/g, "$1")
    .match(/^# (.+)\n([\s\S]*)$/);
  const content = marked
    .parse(rest)
    .replace(/<ul>(?=\s*<li>(<input|☐))/g, '<ul class="check">')
    .replace(/<input[^>]*>\s*|☐\s*/g, "");
  const mark = doc.tone === "ink" ? svetla : naBarve;
  const head = doc.lead
    ? `<section class="cover ${doc.tone}"><img class="logo" style="height:18mm;align-self:flex-start" src="${mark}" alt="I4F"><h1>${title}</h1><p class="lead">${doc.lead}</p><img class="pic" src="${veci[doc.vec]}" alt=""></section>`
    : `<header class="band ${doc.tone}"><h1>${title}</h1><img class="logo" src="${mark}" alt="I4F"></header>`;
  const css = `@page { size: A4; margin: ${doc.onePage ? "0 0 5mm" : "15mm 0 14mm"}; } @page :first { margin-top: 0; ${doc.lead ? "margin-bottom: 0;" : ""} }`;
  const missing = source.match(/\[DOPLNIT/g)?.length ?? 0;
  return {
    ...doc,
    missing,
    html: html(
      title,
      css,
      `<body class="${doc.onePage ? "dense" : ""}"${doc.text ? ` style="--text:${doc.text}"` : ""}>${head}<main class="md">${content}</main></body>`,
    ),
  };
}

async function layout(doc) {
  const { default: render, size } = await import(`../tisk/${doc.from}.mjs`);
  const css = `@page { size: ${size.join(" ")}; margin: 0; } :root { --w: ${size[0]}; --h: ${size[1]}; }`;
  return { ...doc, fixed: true, html: html(doc.title, css, `<body>${render({ logo, foto, veci })}</body>`) };
}

const wanted = (list) => list.filter((d) => !only || d.to.includes(only));
const jobs = await Promise.all([...wanted(DOCS).map(markdown), ...wanted(LAYOUTS).map(layout)]);
const browser = await chromium.launch();
let bad = 0;
await Promise.all(
  jobs.map(async (doc) => {
    const page = await browser.newPage();
    await page.setContent(doc.html);
    await page.evaluate(() => document.fonts.ready);
    if (doc.fixed) {
      // Text, který přetekl přes patičku nebo přes okraj stránky, by v PDF tiše zmizel.
      const over = await page.$$eval(".page", (pages) =>
        pages.flatMap((p, i) => {
          const box = p.getBoundingClientRect();
          const foot = p.querySelector(".foot, .note")?.getBoundingClientRect().top ?? box.bottom - 8;
          const low = [...p.querySelectorAll("p,li,h1,h2,h3,div,span,img")].filter(
            (e) =>
              !e.closest(".foot, .note") &&
              // Obrázky a barevné plochy mají končit na okraji, hlídá se text
              (e.tagName === "IMG"
                ? getComputedStyle(e).position !== "absolute" && getComputedStyle(e).objectFit !== "cover"
                : [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())) &&
              e.getBoundingClientRect().bottom > foot + 1,
          );
          return low.length ? [`strana ${i + 1}: ${low.at(-1).textContent.trim().slice(0, 40)}`] : [];
        }),
      );
      if (over.length) {
        bad++;
        console.error(`PŘETÉKÁ ${doc.to}: ${over.join(" | ")}`);
      }
    }
    await mkdir(dirname(root + doc.to), { recursive: true });
    const pdf = await page.pdf({
      path: root + doc.to,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    const pages = pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g).length;
    if (doc.onePage && pages > 1) {
      bad++;
      console.error(`PŘETÉKÁ ${doc.to}: má ${pages} strany`);
    }
    if (doc.to.startsWith(PUBLIC)) await preview(page, doc);
    console.log(`${doc.to}, stran: ${pages}${doc.missing ? `, chybí doplnit: ${doc.missing}` : ""}`);
    await page.close();
  }),
);

/** Náhled první strany pro stránku Ke stažení. */
async function preview(page, doc) {
  const [w, h] = doc.fixed ? await page.$eval(".page", (p) => [p.offsetWidth, p.offsetHeight]) : [794, 1123];
  await page.setViewportSize({ width: w, height: h });
  const shot = await page.screenshot({ clip: { x: 0, y: 0, width: w, height: h } });
  const small = await browser.newPage();
  const webp = await small.evaluate(
    async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = 480;
      c.height = Math.round((480 * img.height) / img.width);
      const g = c.getContext("2d");
      g.imageSmoothingQuality = "high";
      g.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/webp", 0.86);
    },
    `data:image/png;base64,${shot.toString("base64")}`,
  );
  await small.close();
  await writeFile((root + doc.to).replace(".pdf", ".webp"), Buffer.from(webp.split(",")[1], "base64"));
}

if (!only || "sablony".includes(only)) {
  const { default: posts } = await import("../tisk/site.mjs");
  await mkdir(`${root}docs/sablony`, { recursive: true });
  await Promise.all(
    posts({ logo, veci }).map(async (p) => {
      const page = await browser.newPage({ viewport: { width: p.width, height: p.height } });
      await page.setContent(html(p.file, "", `<body>${p.html}</body>`));
      await page.evaluate(() => document.fonts.ready);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      if (wide) {
        bad++;
        console.error(`PŘETÉKÁ docs/sablony/${p.file}`);
      }
      await page.screenshot({ path: `${root}docs/sablony/${p.file}` });
      await page.close();
    }),
  );
  console.log("docs/sablony/");
}
await browser.close();
if (bad) process.exit(1);
