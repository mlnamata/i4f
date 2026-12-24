// Vypíše, co se před spuštěním musí doplnit. Použití: npm run chybi -w web
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { site } from "../app/content/site.ts";

const root = fileURLToPath(new URL("../../", import.meta.url));
const LABELS = {
  email: "hlavní e-mail",
  schoolsEmail: "e-mail pro školy",
  partnersEmail: "e-mail pro partnery",
  phone: "telefon pro média",
  instagram: "Instagram",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
  summitDate: "datum Summitu",
  summitVenue: "místo Summitu",
  association: "spolek: název, IČO, sídlo, účet",
  guarantor: "odborný garant",
  founderStory: "příběh zakladatele",
  team: "členové týmu",
  patrons: "patroni",
  onePager: "PDF nabídka pro partnery s potvrzenými cenami",
};
const empty = (v) => v === null || (Array.isArray(v) && v.length === 0);

console.log("Na webu (web/app/content/site.ts):");
for (const [key, label] of Object.entries(LABELS)) if (empty(site[key])) console.log(`  - ${label}`);

const env = loadEnv("production", `${root}web`, "VITE_");
console.log("\nNastavení (web/.env.production nebo Vercel):");
for (const name of ["SITE_URL", "SUPABASE_URL", "SUPABASE_ANON_KEY", "TURNSTILE_SITE_KEY", "OTEVRENO"])
  if (!env[`VITE_${name}`]) console.log(`  - VITE_${name}`);

console.log("\nV dokumentech ([DOPLNIT]):");
for (const dir of ["docs", "web", "minihra"])
  for (const file of (await readdir(root + dir)).filter((f) => f.endsWith(".md"))) {
    const count = (await readFile(`${root}${dir}/${file}`, "utf8")).match(/\[DOPLNIT[^\]]*\]/g)?.length;
    if (count) console.log(`  - ${dir}/${file}: ${count}×`);
  }
