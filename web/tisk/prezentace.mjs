// Prezentace k 90minutovému workshopu, 16 : 9. Pořadí odpovídá docs/04-scenar-workshopu.md.
import { rpsn } from "../app/lib/uver.ts";
import { eaten } from "../app/lib/rust.ts";
import { netPay } from "../app/lib/mzda.ts";
import { kc } from "../../minihra/engine/format.ts";

const pct = (v) => `${Math.round(v * 100).toLocaleString("cs-CZ")} %`;
const slide = (tone, html, note = "") =>
  `<section class="page ${tone}">${html}${note ? `<p class="note">${note}</p>` : ""}</section>`;
const net = netPay(32_000, { signed: true }).net;
const msg = (from, text) =>
  `<div class="box" style="border-radius:8mm 8mm 8mm 0;padding:7mm 8mm"><b style="font-size:21pt">${from}</b><p style="font-size:26pt;line-height:1.25;margin-top:2mm">${text}</p></div>`;

export const size = ["339mm", "190.7mm"];
export default ({ logo, foto, veci }) => {
  // Obrázek vpravo od kraje ke kraji, barva plochy patří k němu
  const topic = (tone, title, sub, vec, note = "") =>
    slide(
      `topic ${tone}`,
      `<img class="pic" src="${veci[vec]}" alt=""><h1>${title}</h1><p class="lead">${sub}</p>`,
      note,
    );
  return `
<style>
  .page { padding: 17mm 22mm; font-size: 26pt; line-height: 1.3; }
  .topic { display: flex; flex-direction: column; justify-content: center; }
  .topic h1 { position: relative; font-size: 112pt; line-height: .95; max-width: 140mm; }
  .topic .lead { position: relative; margin-top: 9mm; max-width: 118mm; }
  .topic .huge { position: relative; font-size: 116pt; margin-top: 6mm; white-space: nowrap; }
  .topic .pic { position: absolute; right: 0; top: 0; width: 200mm; height: 100%; object-fit: cover;
    -webkit-mask: linear-gradient(to right, #0000, #000 14%); mask: linear-gradient(to right, #0000, #000 14%); }
  .page h1 { font-size: 80pt; }
  .page .big { font-size: 112pt; line-height: .95; }
  .page h2 { font-size: 66pt; margin-bottom: 9mm; }
  .page h3 { font-size: 36pt; }
  .page .lead { font-size: 30pt; }
  .note { position: absolute; left: 22mm; right: 22mm; bottom: 9mm; font-size: 14pt; }
  .huge { font-size: 220pt; line-height: .9; }
  .bars > * { padding: 4mm 7mm; }
</style>
${slide("brand", `<img class="logo" style="height:22mm" src="${logo.naBarve}" alt="I4F"><h1 style="margin-top:14mm;max-width:190mm;font-size:118pt;line-height:.93">Kam zmizí tvoje výplata</h1><img src="${foto.student}" alt="" style="position:absolute;right:14mm;top:0;width:128mm">`)}
${topic("brand", "Kolik stojí měsíc po maturitě?", "Napiš jedno číslo na papír. Nikomu ho neukazuj.", "najem", "Dvě minuty. Tipy pak pište na tabuli od nejnižšího po nejvyšší a nechte je tam do konce.")}
${slide(
  "",
  `<h2>Spočítáme to spolu</h2><div class="box bars" style="font-size:25pt;line-height:1.12">
  ${["Pokoj a energie", "Jídlo", "Doprava a mobil", "Oblečení a věci do bytu", "Zábava"].map((l) => `<p><span>${l}</span><span>Kč</span></p>`).join("")}
  <p class="tight" style="font-size:34pt"><span>Dohromady</span><span>Kč</span></p></div>`,
  "Částky říká třída. Ceny nájmu ve vašem městě zkontrolujte den předem v inzerátech.",
)}
${slide(
  "",
  `<div class="grid two" style="align-items:center;gap:20mm;height:100%"><div><h2>Ve smlouvě a na účtu</h2><p class="lead">Rozdíl jde na zdravotní a sociální pojištění a na daň. Část daně ti vrátí sleva na poplatníka, když podepíšeš prohlášení.</p></div>
  <div class="box bars" style="font-size:27pt;"><p><span>Hrubá mzda</span><b>${kc(32_000)}</b></p><p><span>Strhne se</span><span>−${kc(32_000 - net)}</span></p><p class="tight" style="font-size:44pt;white-space:nowrap"><span>Na účet</span><mark>${kc(net)}</mark></p></div></div>`,
)}
${topic("ink", "První výplata", "Čtyři lidé ve skupině, jeden měsíc. Na účet přišlo 26 000 Kč.", "obalky")}
${slide(
  "",
  `<h2>Rozdělte 26 000 Kč</h2><div style="display:flex;height:48mm;color:var(--ink)">
  <div class="ink" style="flex:9;padding:5mm">Nájem<br><b class="huge" style="font-size:66pt">9 000</b></div><div class="mist" style="flex:17;padding:5mm;border:1mm dashed">Zbytek je na vás<br><b class="huge" style="font-size:66pt">17 000</b></div></div>
  <ol style="margin-top:9mm;display:grid;gap:2mm"><li>Jídlo, doprava a mobil</li><li>Zábava a oblečení</li><li>Rezerva</li><li>Něco většího</li></ol>`,
  "Deset minut. Kdo skončí dřív, spočítá, za jak dlouho bude mít rezervu na tři měsíce.",
)}
${slide("topic fun", `<img class="pic" src="${veci.mobil}" alt=""><h1>Rozbil se ti mobil</h1><p class="huge">6 000 Kč</p><p class="lead">Z čeho to zaplatíte?</p>`)}
${topic("reserve", "Rezerva a spoření", "Kolik peněz má ležet stranou a kde.", "prasatko")}
${slide("topic reserve", `<img class="pic" src="${veci.destnik}" alt=""><p class="huge" style="margin:0;font-size:190pt">3–6</p><h2 style="position:relative;margin:4mm 0 0;max-width:140mm;font-size:52pt">měsíců nutných výdajů</h2><p class="lead">Na spořicím účtu, odkud je máš hned. Rezerva nemusí vydělávat, má tam být.</p>`)}
${slide("", `<div class="grid two" style="gap:20mm;align-items:center;height:100%"><div><h2>Tisícovka v šuplíku</h2><p class="lead">Koncem roku 2020 za ni byl plný košík. O pět let později koupíš za stejnou bankovku necelé tři čtvrtiny.</p></div><p class="huge">${Math.round(eaten(1000))} Kč</p></div>`, "Počítáno z průměrné roční inflace 2021 až 2025 podle ČSÚ: 3,8 %, 15,1 %, 10,7 %, 2,4 % a 2,5 %.")}
${topic("brand", "Půjčky", "Tři nabídky na 20 000 Kč. Která je nejlevnější?", "hacek")}
${slide("", `<h2>Co si vezmete?</h2><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:9mm;height:92mm"><div class="box" style="padding:9mm"><h3>Rodiče</h3><p style="margin-top:6mm">Za rok vrátíš přesně to, co dostaneš.</p></div><div class="box" style="padding:9mm"><h3>Banka</h3><p style="margin-top:6mm">RPSN 12 %. Chce vidět výplatní pásku.</p></div><div class="red" style="border-radius:2mm;padding:9mm;"><h3>Inzerát</h3><p style="margin-top:6mm">Peníze dnes, bez dokladů. RPSN 60 %.</p></div></div>`, "Přeplatek po roce při vrácení najednou: 0 Kč, 2 400 Kč, 12 000 Kč.")}
${slide("red", `<p class="lead">Půjčíš si 5 000 Kč. Za 30 dní vrátíš 6 250 Kč.</p><p class="huge" style="margin-top:14mm">${pct(rpsn(5_000, 1_250, 30))}</p><h2 style="margin-top:8mm">RPSN</h2>`, "RPSN přepočítá všechny poplatky na rok, aby šly nabídky porovnat.")}
${topic("ink", "Investice", "Všechny příklady jsou vymyšlené. Neradíme, co koupit.", "schody")}
${slide("mist", `<h2>Rozdělte 10 000 Kč</h2><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:9mm">${["Jedna firma", "Fond se stovkami firem", "Spořicí účet"].map((l) => `<div class="box" style="height:86mm;padding:8mm;display:flex;flex-direction:column;justify-content:space-between"><h3>${l}</h3><p class="right">Kč</p></div>`).join("")}</div>`, "Lektor losuje tři roky: růst, propad o pětinu, zotavení. Po každém roce se skupiny rozhodnou znovu.")}
${slide("", `<h2>Než dáš první korunu</h2><ul class="check" style="font-size:31pt;display:grid;gap:6mm"><li style="padding-left:16mm">Mám rezervu aspoň na tři měsíce.</li><li style="padding-left:16mm">Nemám drahý dluh.</li><li style="padding-left:16mm">Pět až deset let ty peníze nebudu potřebovat.</li><li style="padding-left:16mm">Vím, co udělám, až to spadne o třetinu.</li></ul><style>.check li[style]::before{width:9mm;height:9mm;border-width:1mm;top:1mm}</style>`)}
${topic("reserve", "Podvody", "Podvod, v pořádku, nebo ověřím? Hlasujte rukou.", "balik")}
${slide("mist", `<div class="grid two" style="gap:9mm">${msg("Dopravce", "Balík čeká. Doplaťte 19 Kč: dopravce-cz.dorucit-hned.com")}${msg("Knihovna", "Kniha je připravená k vyzvednutí do pátku.")}${msg("Kamarádka", "Přijde ti kód, pošleš mi ho? Zadala jsem omylem tvoje číslo.")}${msg("Reklama", "Vložte 6 000 Kč, zisk je zaručený. Zbývají 3 místa.")}</div>`)}
${slide(
  "mist",
  `<h2>Tři znaky podvodu</h2><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:10mm;margin-top:12mm">${[
    ["Spěch", "Hned, dneska, za pět minut."],
    ["Tajení", "Nikomu to neříkej."],
    ["Jistý zisk", "Bez rizika a rychle."],
  ]
    .map(
      ([t, d]) =>
        `<div class="box" style="padding:9mm;height:70mm"><h2 style="font-size:50pt;white-space:nowrap">${t}</h2><p>${d}</p></div>`,
    )
    .join("")}</div>`,
)}
${topic("fun", "Brigáda a daně", "Kdo podepíše prohlášení a komu stát vrátí peníze?", "tac")}
${slide(
  "",
  `<h2>Tři brigádníci</h2><div class="grid" style="grid-template-columns:repeat(3,1fr);gap:9mm">${[
    ["Tereza", "Jedna brigáda na DPP, 9 000 Kč měsíčně celé prázdniny."],
    ["Adam", "Dvě brigády najednou. V kině 6 000 Kč, ve skladu 11 000 Kč."],
    ["Nela", "Brigáda bez prohlášení, strhli jí 15 %. Za rok vydělala 40 000 Kč."],
  ]
    .map(
      ([t, d]) =>
        `<div class="box" style="height:92mm;padding:8mm"><h3>${t}</h3><p style="margin-top:5mm">${d}</p></div>`,
    )
    .join("")}</div>`,
  "Tereza podepíše. Adam podepíše jen u jedné firmy, líp ve skladu. Nele se strhnutá záloha vrátí přes daňové přiznání.",
)}
${slide("brand", `<div class="grid two" style="gap:20mm;align-items:center;height:100%"><div><h1 class="big">Prvních<br>10 let</h1><p class="lead" style="margin-top:9mm">Dostaneš výplatu. Deset let rozhoduješ, co s ní.</p></div><div class="box" style="padding:10mm"><p>Adresa hry</p><div class="line" style="height:18mm"></div><p style="margin-top:7mm">Kód třídy</p><div class="line" style="height:18mm"></div></div></div>`, "Adresu a kód napište na tabuli. Jméno nezadávejte, stačí přezdívka.")}
${slide("", `<h2>Co se vám stalo?</h2><ul style="font-size:34pt;display:grid;gap:7mm"><li>Kdo měl v pátém roce rezervu? Kdy pomohla?</li><li>Trh spadl. Kdo prodal a proč?</li><li>Kdo si půjčil bez dokladů?</li><li>Co bys v prvním roce udělal nebo udělala jinak?</li></ul>`, "Neptejte se na body, ptejte se na rozhodnutí.")}
${slide("mist", `<h2 style="font-size:80pt">Tohle si vyfoť</h2><ol style="font-size:31pt;display:grid;gap:4.5mm"><li><b>Rezerva</b> má přednost před investicí.</li><li>U půjčky se dívej na <b>RPSN</b> a kolik zaplatíš celkem.</li><li>Prohlášení podepiš <b>u jedné firmy</b>, kopii smlouvy si nech.</li><li>Jistý vysoký výnos <b>neexistuje</b>.</li><li>Podvod: nejdřív <b>banka</b>, pak <b>158</b>, nic nemazat.</li></ol>`)}
${topic("reserve", "Test podruhé", "Pět stejných otázek jako na začátku, beze jména. Pak se vrátíme k vašim tipům na tabuli.", "lupa")}`;
};
