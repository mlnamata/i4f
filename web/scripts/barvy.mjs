// Přepne barvy webu, hry, tisku, loga a e-mailů na jednu variantu z design/barvy.json.
// Použití: npm run barvy -- pomeranc          (vypíše varianty, když název chybí)
//          npm run barvy -- pomeranc --logo   (jen logo a e-maily, bez PDF a náhledů)
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const web = fileURLToPath(new URL("..", import.meta.url));
const file = `${web}design/barvy.json`;
const text = await readFile(file, "utf8");
const { aktivni, varianty } = JSON.parse(text);
const [name, mode] = process.argv.slice(2);

if (!name || !Object.hasOwn(varianty, name)) {
  for (const [key, v] of Object.entries(varianty))
    console.log(`${key === aktivni ? "*" : " "} ${key.padEnd(10)} ${v.nazev}: ${v.popis}`);
  process.exit(name ? 1 : 0);
}

await writeFile(file, text.replace(/("aktivni": ")[^"]+/, `$1${name}`));
const { ink, paper, mist, muted, border, spark, button, onbutton } = varianty[name];
await writeFile(
  `${web}supabase/functions/_shared/barvy.ts`,
  `// Vyrábí npm run barvy z design/barvy.json, needitovat.\nexport const C = {\n${Object.entries({
    ink,
    paper,
    mist,
    muted,
    border,
    spark,
    button,
    onbutton,
  })
    .map(([key, value]) => `  ${key}: "${value}",`)
    .join("\n")}\n};\n`,
);

const run = (cmd, ...args) => execFileSync(cmd, args, { cwd: web, stdio: "inherit" });
run("python3", "tools/contrast.py");
run("python3", "tools/logo.py");
if (mode !== "--logo") for (const script of ["icons", "og", "pdf"]) run("node", `scripts/${script}.mjs`);
console.log(`Hotovo: ${varianty[name].nazev}. Zbývá npm run check, uložit a nahrát funkce do Supabase.`);
