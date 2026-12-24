// Po sestavení webu: 404.html, sitemap, robots a Content-Security-Policy s otisky vložených skriptů.
import { createHash } from "node:crypto";
import { cp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { PAGES } from "../app/content/pages.ts";
import { site as facts } from "../app/content/site.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const out = `${root}${process.env.I4F_BUILD || "build"}/client/`;
const env = loadEnv("production", root, "VITE_");
const site = env.VITE_SITE_URL ?? "";
const supabase = env.VITE_SUPABASE_URL ?? "";
const TURNSTILE = "https://challenges.cloudflare.com";

// Sbírat údaje smíme, až když lidé vědí komu je dávají. Zkušební sestavení (I4F_BUILD) nikam nejde.
if (env.VITE_OTEVRENO === "1" && !process.env.I4F_BUILD) {
  const missing = [
    [facts.association, "název, IČO a sídlo spolku (app/content/site.ts)"],
    [facts.email, "hlavní e-mail (app/content/site.ts)"],
    [env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY, "VITE_SUPABASE_URL a VITE_SUPABASE_ANON_KEY"],
    [env.VITE_TURNSTILE_SITE_KEY, "VITE_TURNSTILE_SITE_KEY"],
  ].flatMap(([value, label]) => (value ? [] : [label]));
  if (missing.length) throw new Error(`Formuláře nejde otevřít, chybí: ${missing.join("; ")}.`);
}

function withCsp(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*(?:\ssrc=|ld\+json))[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, body]) => `'sha256-${createHash("sha256").update(body).digest("base64")}'`,
  );
  const csp = [
    "default-src 'self'",
    `script-src 'self' ${TURNSTILE} ${[...new Set(hashes)].join(" ")}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    `connect-src 'self' ${supabase}`.trim(),
    `frame-src ${TURNSTILE}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
  return html.replace("__CSP__", csp);
}

// Vercel vrací 404.html se stavem 404 pro libovolnou adresu, proto je bez hydratace.
const notFound = await readFile(`${out}404/index.html`, "utf8");
await writeFile(
  `${out}404.html`,
  notFound.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>|<link rel="modulepreload"[^>]*>/g, ""),
);
await rm(`${out}404`, { recursive: true });

// Hra se staví zvlášť a běží na stejné doméně, takže stačí jedno nasazení.
await cp(fileURLToPath(new URL("../../minihra/dist", import.meta.url)), `${out}hrat`, { recursive: true });

const files = (await readdir(out, { recursive: true })).filter((f) => f.endsWith(".html"));
for (const file of files) {
  const html = await readFile(out + file, "utf8");
  if (!html.includes("__CSP__")) throw new Error(`V ${file} chybí místo pro CSP.`);
  await writeFile(out + file, withCsp(html));
}

const urls = Object.values(PAGES).filter((p) => !("noindex" in p));
if (site) {
  await writeFile(
    `${out}sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((p) => `  <url><loc>${site}${p.path}</loc></url>`)
      .join("\n")}\n</urlset>\n`,
  );
}
await writeFile(
  `${out}robots.txt`,
  site ? `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n",
);
console.log(`Hotovo: ${files.length} stránek${site ? "" : ", bez VITE_SITE_URL se web neindexuje"}.`);
