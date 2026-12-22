import { colors } from "../../../web/design/tokens";
import type { GameResult } from "../../engine/index.ts";

/** Nakreslí obrázek s výsledkem. Žádné jméno, třída ani jiný osobní údaj. */
async function drawCard(result: GameResult, mode: "standard" | "junior"): Promise<Blob> {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d")!;
  const { ink, orange, paper } = colors;
  const font = (px: number, weight: 400 | 800) => {
    c.font = `${weight === 800 ? "800 condensed" : "400"} ${px}px Archivo, Arial, sans-serif`;
  };

  c.fillStyle = orange;
  c.fillRect(0, 0, 1080, 1350);

  // Logo: čtyřka v bankovce
  c.fillStyle = ink;
  font(92, 800);
  c.fillText("I", 72, 150);
  c.fillRect(106, 74, 62, 92);
  c.fillText("F", 176, 150);
  c.fillStyle = orange;
  c.textAlign = "center";
  c.fillText("4", 137, 150);
  c.textAlign = "left";

  c.fillStyle = ink;
  font(44, 400);
  c.fillText(mode === "junior" ? "Prvních 10 let, režim Junior" : "Prvních 10 let", 72, 290);
  font(640, 800);
  c.fillText(String(result.score), 52, 790);
  font(92, 800);
  c.fillText(result.rating, 72, 930, 936);

  // Pásek dlouhý 100 bodů
  c.fillStyle = paper;
  c.fillRect(72, 1000, 936, 90);
  c.fillStyle = ink;
  c.fillRect(72, 1000, result.score * 9.36, 90);

  c.fillStyle = ink;
  font(44, 400);
  c.fillText("bodů finančního zdraví ze 100. Dáš víc?", 72, 1190);
  font(30, 400);
  c.fillText("Fiktivní hra, nejde o investiční doporučení.", 72, 1280);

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
