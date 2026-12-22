// Zkopíruje herní engine k funkci submit-game, aby server počítal skóre stejně jako hra.
// S --check jen ověří, že je kopie aktuální.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const from = fileURLToPath(new URL("../../minihra/engine/", import.meta.url));
const to = fileURLToPath(new URL("../supabase/functions/_shared/engine/", import.meta.url));
const NOTE = "// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.\n";

const files = await readdir(from);
if (process.argv.includes("--check")) {
  const copied = await readdir(to).catch(() => []);
  const same =
    copied.length === files.length &&
    (
      await Promise.all(
        files.map(
          async (f) =>
            NOTE + (await readFile(from + f, "utf8")) === (await readFile(to + f, "utf8").catch(() => "")),
        ),
      )
    ).every(Boolean);
  if (!same) {
    console.error("Kopie enginu pro server je stará. Spusť npm run sync:engine.");
    process.exit(1);
  }
} else {
  await rm(to, { recursive: true, force: true });
  await mkdir(to, { recursive: true });
  for (const f of files) await writeFile(to + f, NOTE + (await readFile(from + f, "utf8")));
  console.log(`Hotovo: ${files.length} souborů.`);
}
