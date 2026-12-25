import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MATERIALS } from "../app/content/materialy";
import { colors } from "../design/tokens";
import { C } from "../supabase/functions/_shared/barvy";

const dir = new URL("../public/materialy/", import.meta.url);

describe("soubory ke stažení", () => {
  it.each(MATERIALS.flatMap((g) => g.items))("$file existuje a má slíbený počet stran", ({ file, pages }) => {
    const pdf = readFileSync(new URL(file, dir), "latin1");
    expect(pdf.match(/\/Type\s*\/Page(?!s)/g)).toHaveLength(pages);
    expect(existsSync(new URL(file.replace(".pdf", ".webp"), dir))).toBe(true);
  });

  it("logo a e-maily mají barvy aktivní varianty", () => {
    const logo = readFileSync(new URL("../public/brand/i4f-tmava.svg", import.meta.url), "utf8");
    expect(logo).toContain(colors.spark);
    expect(colors).toMatchObject(C);
  });
});
