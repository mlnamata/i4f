import { colors } from "../../../web/design/tokens";
import { obrazek, VECI } from "../../../web/design/veci";
import type { GameResult } from "../../engine/index.ts";
import { vysledek } from "./obrazky";

/** Nakreslí obrázek s výsledkem. Žádné jméno, třída ani jiný osobní údaj. */
async function drawCard(result: GameResult, mode: "standard" | "junior"): Promise<Blob> {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d")!;
  // Plocha má barvu pozadí snímku, který k výsledku patří.
  const vec = vysledek(result.score);
  const { ink, paper, spark, accent } = colors;
  const { fill, text, note } = {
    oranzova: { fill: colors.brand, text: colors.onbrand, note: accent },
    ruzova: { fill: colors.fun, text: ink, note: spark },
    zelena: { fill: colors.reserve, text: paper, note: spark },
    modra: { fill: ink, text: paper, note: spark },
  }[VECI[vec]];
  const write = (value: string, x: number, y: number, px: number, font: string, maxWidth?: number) => {
    c.font = `${font} ${px}px Archivo, Arial, sans-serif`;
    c.fillText(value, x, y, maxWidth);
  };
  const HEAVY = "900 extra-condensed";

  c.fillStyle = fill;
  c.fillRect(0, 0, 1080, 1350);

  const photo = new Image();
  photo.srcset = obrazek(vec).srcSet;
  photo.sizes = "1248px";
  await photo.decode();
  c.drawImage(photo, 0, 0, 1080, 720);

  // Logo: čtyřka v bankovce
  c.fillStyle = text;
  write("I", 60, 146, 104, HEAVY);
  write("F", 158, 146, 104, HEAVY);
  c.fillStyle = note;
  c.beginPath();
  c.roundRect(92, 60, 58, 100, 8);
  c.fill();
  c.fillStyle = ink;
  c.textAlign = "center";
  write("4", 121, 146, 104, HEAVY);

  c.fillStyle = text;
  c.textAlign = "left";
  write(result.rating.toUpperCase(), 56, 836, 132, HEAVY, 968);
  write(String(result.score), 46, 1236, 460, HEAVY);
  c.textAlign = "right";
  write("ze 100 bodů", 1020, 1130, 72, "800 condensed");
  write("Dáš víc?", 1020, 1230, 104, HEAVY);
  c.textAlign = "left";
  write("Fiktivní hra, nejde o investiční doporučení.", 60, 1310, 30, "400");
  c.textAlign = "right";
  write(mode === "junior" ? "Hra Prvních 10 let, Junior" : "Hra Prvních 10 let", 1020, 1310, 30, "700");
  c.textAlign = "left";

  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Obrázek se nevytvořil"))), "image/png"),
  );
}

/** V mobilu otevře sdílení, na počítači obrázek stáhne. */
export async function shareResult(result: GameResult, mode: "standard" | "junior") {
  const file = new File([await drawCard(result, mode)], "prvnich-10-let.png", { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
    } catch (e) {
      if ((e as Error).name !== "AbortError") throw e;
    }
    return;
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
