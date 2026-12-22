import type { GameResult } from "../../engine/index.ts";

/** Nakreslí obrázek s výsledkem. Žádné jméno, třída ani jiný osobní údaj. */
async function drawCard(result: GameResult, mode: "standard" | "junior"): Promise<Blob> {
  await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d")!;
  const display = (px: number) => `800 ${px}px "Manrope Variable", sans-serif`;
  const text = (px: number) => `500 ${px}px "Inter Variable", sans-serif`;

  c.fillStyle = "#0B1F1A";
  c.fillRect(0, 0, 1080, 1350);

  c.font = display(72);
  let x = 80;
  for (const [ch, color] of [
    ["I", "#F6F8F5"],
    ["4", "#C6F432"],
    ["F", "#F6F8F5"],
  ]) {
    c.fillStyle = color;
    c.fillText(ch, x, 140);
    x += c.measureText(ch).width;
  }

  c.fillStyle = "#F6F8F5";
  c.font = text(40);
  c.fillText(mode === "junior" ? "Můj první rozpočet, Junior" : "Mých prvních 10 let", 80, 400);
  c.font = display(420);
  c.fillText(String(result.score), 60, 770);
  c.font = display(76);
  c.fillText(result.rating, 80, 890, 920);

  // Pásek: z čeho se skóre skládá
  const fills = ["#127A5A", "#C6F432", "#F6F8F5", "#D9E0DC", "#4A5A55"];
  const total = result.parts.reduce((s, p) => s + p.points, 0) || 1;
  let left = 80;
  result.parts.forEach((p, i) => {
    const width = (p.points / total) * 920 * (result.score / 100);
    c.fillStyle = fills[i];
    c.fillRect(left, 980, Math.max(0, width - 6), 80);
    left += width;
  });

  c.fillStyle = "#F6F8F5";
  c.font = text(36);
  c.fillText("Finanční zdraví ze 100 bodů. Zkus mě překonat.", 80, 1140);
  c.font = text(28);
  c.fillStyle = "#D9E0DC";
  c.fillText("Fiktivní hra, nejde o investiční doporučení.", 80, 1270);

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
