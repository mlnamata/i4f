import { colors } from "../../../web/design/tokens";
import type { GameResult } from "../../engine/index.ts";

/** Nakreslí obrázek s výsledkem. Žádné jméno, třída ani jiný osobní údaj. */
async function drawCard(result: GameResult, mode: "standard" | "junior"): Promise<Blob> {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d")!;
  const { ink, green, yellow, paper } = colors;
  const font = (px: number, weight: 400 | 900) => {
    c.font = `${weight === 900 ? "900 extra-condensed" : "400"} ${px}px Archivo, Arial, sans-serif`;
  };

  c.fillStyle = green;
  c.fillRect(0, 0, 1080, 1350);

  // Logo: čtyřka v bankovce
  c.fillStyle = paper;
  font(104, 900);
  c.fillText("I", 72, 156);
  c.fillText("F", 166, 156);
  c.fillStyle = yellow;
  c.fillRect(104, 70, 56, 100);
  c.fillStyle = ink;
  c.textAlign = "center";
  c.fillText("4", 132, 156);
  c.textAlign = "left";

  // Účtenka se skóre
  c.fillStyle = paper;
  c.beginPath();
  c.moveTo(72, 230);
  c.lineTo(1008, 230);
  c.lineTo(1008, 1130);
  for (let x = 1008, up = true; x > 72; x -= 26, up = !up) c.lineTo(x - 26, up ? 1156 : 1130);
  c.closePath();
  c.fill();

  c.fillStyle = ink;
  font(44, 400);
  c.fillText(mode === "junior" ? "Prvních 10 let, režim Junior" : "Prvních 10 let", 128, 320);
  c.fillStyle = yellow;
  c.fillRect(112, 380, 856, 440);
  c.fillStyle = ink;
  font(560, 900);
  c.fillText(String(result.score), 128, 788);
  font(104, 900);
  c.fillText(result.rating.toLocaleUpperCase("cs"), 128, 950, 824);
  font(40, 400);
  c.fillText("bodů finančního zdraví ze 100", 128, 1030);

  c.fillStyle = paper;
  font(64, 900);
  c.fillText("DÁŠ VÍC?", 72, 1250);
  font(30, 400);
  c.fillText("Fiktivní hra, nejde o investiční doporučení.", 72, 1306);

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
