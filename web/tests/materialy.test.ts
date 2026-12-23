import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MATERIALS } from "../app/content/materialy";
import { colors } from "../design/tokens";

const dir = new URL("../public/materialy/", import.meta.url);

describe("soubory ke stažení", () => {
  it.each(MATERIALS.flatMap((g) => g.items))("$file existuje a má slíbený počet stran", ({ file, pages }) => {
    const pdf = readFileSync(new URL(file, dir), "latin1");
    expect(pdf.match(/\/Type\s*\/Page(?!s)/g)).toHaveLength(pages);
    expect(existsSync(new URL(file.replace(".pdf", ".webp"), dir))).toBe(true);
  });

  it("tisk používá stejné barvy jako web", () => {
    const css = readFileSync(new URL("../tisk/styl.css", import.meta.url), "utf8");
    for (const [name, value] of Object.entries(colors))
      expect(css.toUpperCase()).toContain(`--${name}: ${value};`.toUpperCase());
  });
});
