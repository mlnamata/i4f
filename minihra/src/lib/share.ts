import { colors } from "../../../web/design/tokens";
import type { GameResult } from "../../engine/index.ts";

/** Nakreslí obrázek s výsledkem. Žádné jméno, třída ani jiný osobní údaj. */
async function drawCard(result: GameResult, mode: "standard" | "junior"): Promise<Blob> {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d")!;
  const { ink, paper, brand, onbrand, accent, figure } = colors;
  const text = (value: string, x: number, y: number, px: number, bold = false, maxWidth?: number) => {
    c.font = `${bold ? "700 semi-condensed" : "400"} ${px}px Archivo, Arial, sans-serif`;
    c.fillText(value, x, y, maxWidth);
  };
  const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    c.fillStyle = fill;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  };

  c.fillStyle = brand;
  c.fillRect(0, 0, 1080, 1350);

  // Logo: čtyřka v bankovce
  c.fillStyle = onbrand;
  c.font = "900 extra-condensed 104px Archivo, Arial, sans-serif";
  c.fillText("I", 80, 160);
  c.fillText("F", 178, 160);
  box(112, 74, 58, 100, 8, accent);
  c.fillStyle = ink;
  c.textAlign = "center";
  c.fillText("4", 141, 160);
  c.textAlign = "left";

  c.fillStyle = onbrand;
  text(mode === "junior" ? "Prvních 10 let, režim Junior" : "Prvních 10 let", 80, 330, 52);
  c.fillStyle = figure;
  text(String(result.score), 66, 740, 500, true);
  c.fillStyle = onbrand;
  text("bodů finančního zdraví ze 100", 80, 830, 48);

  box(80, 910, 920, 150, 20, paper);
  c.fillStyle = ink;
  text(result.rating, 124, 1006, 66, true, 832);

  c.fillStyle = onbrand;
  text("Dáš víc?", 80, 1200, 76, true);
  text("Fiktivní hra, nejde o investiční doporučení.", 80, 1262, 32);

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
