// Plakát A3 „Kam jde výplata“. Výšky pruhů odpovídají částkám.
import { CISLA } from "../app/content/cisla.ts";
import { netPay } from "../app/lib/mzda.ts";
import { kc } from "../../minihra/engine/format.ts";

const pay = netPay(32_000, { signed: true });
// [barva, popisek, částka, obrázek z design/veci]
const PARTS = [
  ["ink", "Nájem a energie", 9_000, "spolubydleni"],
  ["mist", "Jídlo, doprava, mobil", 8_000],
  ["fun", "Zábava a oblečení", 3_500, "mikina"],
  ["reserve", "Rezerva", 4_000, "prasatko"],
  ["invest", "Něco většího", pay.net - 24_500],
  ["muted-band", "Pojištění a daň", pay.gross - pay.net],
];
export const size = ["297mm", "420mm"];
export default ({ logo, veci }) => `
<style>.page{padding:17mm 18mm;display:flex;flex-direction:column}.muted-band{background:var(--border)}</style>
<section class="page">
  <h1 style="font-size:107pt;line-height:.95;white-space:nowrap">Kam jde výplata</h1>
  <p style="font-size:23pt;line-height:1.3;margin-top:5mm">První práce, ${kc(pay.gross)} hrubého. Každý pruh je přesně tak vysoký, kolik peněz spolkne.</p>
  <div style="flex:1;display:grid;grid-template-columns:1fr 68mm;gap:9mm;margin-top:9mm;min-height:0">
    <div style="display:flex;flex-direction:column;overflow:hidden">
      ${PARTS.map(([tone, label, value, vec]) => `<div class="${tone}" style="position:relative;overflow:hidden;flex:${value} 0 0;min-height:0;display:flex;justify-content:space-between;align-items:center;padding:0 7mm">${vec ? `<img src="${veci[vec]}" alt="" style="position:absolute;right:${value > 5_000 ? "55mm" : "56mm"};top:50%;transform:translateY(-50%);width:${value > 5_000 ? "84mm" : "46mm"};-webkit-mask:radial-gradient(closest-side,#000 80%,#0000)">` : ""}<span class="tight" style="position:relative;max-width:${vec ? 56 : 120}mm;line-height:1;font-size:${value > 3_000 ? 34 : 22}pt">${label}</span><span class="huge" style="position:relative;font-size:${value > 3_000 ? 50 : 30}pt">${kc(value)}</span></div>`).join("")}
    </div>
    <div style="display:flex;flex-direction:column;font-size:18pt;line-height:1.35">
      <div style="flex:${pay.net} 0 0;border-left:1mm solid var(--brand);padding-left:6mm;display:flex;flex-direction:column;justify-content:center"><p>Na účet přijde</p><p class="huge" style="font-size:52pt;white-space:nowrap">${kc(pay.net)}</p><p style="margin-top:6mm">Rezerva má pokrýt tři měsíce nájmu a jídla. Se 4 000 Kč měsíčně ji máš za 13 měsíců.</p></div>
      <div style="flex:${pay.gross - pay.net} 0 0;border-left:1mm dashed var(--muted);padding-left:6mm;display:flex;flex-direction:column;justify-content:center"><p>Tohle na účtu nikdy neuvidíš. Jde na zdravotní, důchod, nemocenskou a daň.</p></div>
    </div>
  </div>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:9mm;gap:12mm">
    <p style="font-size:17pt;line-height:1.35;max-width:200mm">Bydlíš u rodičů? Černý pruh máš skoro nulový. Pošli ho do rezervy, za rok je to přes sto tisíc.<br><span style="font-size:12pt">Rozdělení je příklad, ne příkaz. Mzda spočítaná podle pravidel pro rok ${CISLA.rok}, s podepsaným prohlášením a bez dalších slev.</span></p>
    <img src="${logo.tmava}" alt="I4F" style="height:23mm">
  </div>
</section>`;
