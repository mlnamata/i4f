// Pět pracovních listů a řešení, A4 na výšku, musí jít vytisknout i černobíle.
import { CISLA } from "../app/content/cisla.ts";
import { agreementPay, netPay } from "../app/lib/mzda.ts";
import { rpsn } from "../app/lib/uver.ts";
import { kc } from "../../minihra/engine/format.ts";

const pay = netPay(28_000, { signed: true });
const unsigned = netPay(28_000, { signed: false });
const dpp = (g) => kc(agreementPay("dpp", g, true, false).net);
const pct = (v) => `${Math.round(v * 100).toLocaleString("cs-CZ")} %`;
const blank = (w = "38mm") =>
  `<span style="display:inline-block;width:${w};border-bottom:0.25mm solid">&nbsp;</span>`;
const lines = (n) => Array(n).fill('<div class="line"></div>').join("");
const head = (n, title, time) => `
  <header style="display:flex;align-items:center;gap:7mm;margin:-16mm -17mm 7mm;padding:9mm 17mm 8mm" class="ink">
    <b class="huge brand" style="font-size:54pt;padding:3mm 4mm 2mm;white-space:nowrap">${n}</b>
    <h1 style="font-size:40pt;flex:1">${title}</h1>
    <p class="right" style="white-space:nowrap">${time.replace(", ", "<br>")}</p>
  </header>`;
const foot = `<p class="foot"><span>Invest4Future, volně ke kopírování</span><span>Čísla pro rok ${CISLA.rok}</span></p>`;
const task = (n, html) => `<div style="margin-top:7mm"><h3>${n}</h3>${html}</div>`;

const MSG = [
  [
    "Dopravce",
    "Balík nelze doručit, chybí číslo domu. Upřesněte ho a uhraďte 19 Kč: dopravce-cz.dorucit-hned.com",
  ],
  ["Knihovna", "Kniha Farma zvířat je připravená k vyzvednutí do pátku. Najdete ji u pultu."],
  ["Kamarádka, Instagram", "Hele, přijde ti kód na mobil, pošleš mi ho? Omylem jsem zadala tvoje číslo."],
  [
    "Banka, telefonát",
    "Váš účet právě napadli. Peníze hned převeďte na zabezpečený účet, nikomu o tom neříkejte.",
  ],
  [
    "Banka, aplikace",
    "Kartou zaplaceno 214 Kč, Pekařství. Limit pro platby na internetu změníte v nastavení.",
  ],
  ["Reklama s herečkou", "Známá herečka vydělala 90 000 Kč za týden. Vložte 6 000 Kč, zisk je zaručený."],
];

export const size = ["210mm", "297mm"];
export default () => `
<style>.page { font-size: 12.5pt; } .page .lead { font-size: 15pt; } .line { height: 11.5mm; } .sol { font-size: 11.5pt; } .page p + p { margin-top: 2mm; } .page h3 { font-size: 14.5pt; margin-bottom: 2.5mm; } .bars p + p { margin-top: 0; } .sol h3 { margin: 6mm 0 2mm; } .sol h3:first-of-type { margin-top: 0; }</style>

<section class="page">
  ${head(1, "Přečti výplatní pásku", "10 minut, dvojice")}
  <p class="lead">Klára nastoupila do první práce za ${kc(28_000)} hrubého. Dostala tuhle pásku a tři řádky na ní chybí.</p>
  <div class="box bars" style="margin:5mm 0;font-size:14pt">
    <p><span>Hrubá mzda</span><b>${kc(pay.gross)}</b></p>
    <p><span>Sociální pojištění, 7,1 % z hrubé</span><span>− ${blank()}</span></p>
    <p><span>Zdravotní pojištění, 4,5 % z hrubé</span><span>− ${blank()}</span></p>
    <p><span>Daň, 15 % z hrubé</span><span>− ${kc(pay.taxBase)}</span></p>
    <p><span>Sleva na poplatníka</span><span>+ ${kc(pay.credit)}</span></p>
    <p style="font-size:16pt"><b>Na účet</b><span>= ${blank()}</span></p>
  </div>
  ${task("1. Doplňte pásku", "<p>Pojištění se zaokrouhluje na celé koruny nahoru.</p>")}
  ${task("2. Klára zapomněla podepsat prohlášení poplatníka", `<p>Který řádek z pásky zmizí? O kolik míň jí přijde na účet?</p>${lines(2)}`)}
  ${task("3. Kamarád tvrdí, že mu stát „ukradl pět tisíc“", `<p>Napište dvě věci, na které peníze z pojištění jdou a které mu jednou můžou být k něčemu.</p>${lines(2)}`)}
  ${foot}
</section>

<section class="page">
  ${head(2, "Podepsal bys to?", "15 minut, skupiny")}
  <div class="box" style="padding:7mm 8mm;font-size:13pt;line-height:1.5">
    <p class="tight" style="font-size:19pt">Dohoda o provedení práce</p>
    <ol style="margin-top:3mm;display:grid;gap:1.5mm">
      <li>Zaměstnanec bude doplňovat zboží v prodejně v Hradci Králové, Gočárova 40.</li>
      <li>Odměna činí 135 Kč za hodinu.</li>
      <li>Rozsah práce je nejvýše 300 hodin v kalendářním roce.</li>
      <li>První směna slouží k zaškolení a neproplácí se.</li>
      <li>Za pozdní příchod se z odměny strhává 300 Kč.</li>
      <li>Dohodu může vypovědět kterákoli strana písemně, výpovědní doba je 15 dní.</li>
      <li>Zaměstnanec bere na vědomí, že kopii dohody nedostane.</li>
    </ol>
  </div>
  ${task("1. Projděte sedm bodů", "<p>K bodům v pořádku napište ANO, k ostatním NE. Čtyři z nich zákon nedovoluje.</p>")}
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3mm">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<div class="box" style="height:16mm;padding:1.5mm 2.5mm"><b>${n}</b></div>`).join("")}</div>
  ${task("2. Přepište jeden zakázaný bod tak, aby platil", lines(2))}
  ${task(
    "3. Kolik přijde na ruku?",
    `<p>DPP, podepsané prohlášení. Od ${kc(CISLA.limitDpp)} měsíčně se platí pojištění 7,1 % + 4,5 %.</p>
  <p style="margin-top:4mm">Odměna 12 000 Kč: ${blank("30mm")} &nbsp; Odměna 13 000 Kč: ${blank("30mm")}</p>`,
  )}
  ${foot}
</section>

<section class="page">
  ${head(3, "Pět obálek", "15 minut, čtveřice")}
  <p class="lead">Máte 26 000 Kč čistého a bydlíte se spolubydlícími. Rozdělte je na celý měsíc. Nájem s energiemi stojí 9 000 Kč.</p>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;margin-top:5mm">
    ${["Nájem a energie", "Jídlo, doprava, mobil", "Zábava a oblečení", "Rezerva", "Něco většího"]
      .map(
        (l, i) =>
          `<div class="box" style="height:52mm;position:relative;padding:21mm 2.5mm 0"><svg viewBox="0 0 100 45" preserveAspectRatio="none" style="position:absolute;inset:0 0 auto;width:100%;height:18mm"><path d="M0 0L50 43L100 0" fill="var(--mist)" stroke="var(--muted)" stroke-width="1" vector-effect="non-scaling-stroke"/></svg><b>${l}</b><p style="position:absolute;left:2.5mm;right:2.5mm;bottom:3mm;border-top:0.25mm solid;text-align:right">${i ? "" : "9 000 "}Kč</p></div>`,
      )
      .join("")}
  </div>
  ${task("1. Přišel osmnáctý den", `<p>Rozbila se pračka, váš podíl na nové je 4 000 Kč. Z které obálky je vezmete a co kvůli tomu nebude?</p>${lines(2)}`)}
  ${task(
    "2. Za jak dlouho budete mít rezervu?",
    `<p>Rezerva znamená aspoň tři měsíce nájmu, jídla, dopravy a mobilu.</p>
  <p style="margin-top:4mm">Potřebujeme ${blank("34mm")} Kč. Při dnešní obálce to bude trvat ${blank("22mm")} měsíců.</p>`,
  )}
  ${task("3. Obhajte to", `<p>Druhá čtveřice vám smí položit jednu otázku. Co se bude ptát? Připravte si odpověď.</p>${lines(2)}`)}
  ${foot}
</section>

<section class="page">
  ${head(4, "Tři půjčky na 20 000 Kč", "10 minut, skupiny")}
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4mm">
    <div class="box" style="padding:4mm"><h3>Od rodičů</h3><p>Vrátíš 20 000 Kč za rok, až si našetříš.</p></div>
    <div class="box" style="padding:4mm"><h3>Z banky</h3><p>Za rok vrátíš najednou 22 400 Kč. Banka chce doklad o příjmu.</p></div>
    <div class="box" style="padding:4mm;border-width:0.6mm"><h3>Z inzerátu</h3><p>„Bez dokladů, peníze dnes.“ Za rok vrátíš 32 000 Kč.</p></div>
  </div>
  ${task(
    "1. Kolik zaplatíš navíc a jaké je RPSN?",
    `<p>U půjčky, kterou vracíš najednou po roce, je RPSN přeplatek dělený půjčenou částkou.</p>
  <div class="box bars" style="margin-top:3mm">${["Od rodičů", "Z banky", "Z inzerátu"].map((l) => `<p style="padding:3mm 4mm"><b>${l}</b><span>navíc ${blank("26mm")} Kč &nbsp;&nbsp; RPSN ${blank("20mm")} %</span></p>`).join("")}</div>`,
  )}
  ${task("2. Půjčka na 30 dní", `<p>Půjčíš si 5 000 Kč a za 30 dní vrátíš 6 000 Kč. Reklama hlásí „jen 20 %“. Proč je to horší než 60 % z inzerátu?</p>${lines(3)}`)}
  ${task("3. Nestíháš splátku", `<p>Seřaď od jedničky: <b>půjčit si jinde / zavolat věřiteli / neotvírat dopisy / zajít do bezplatné poradny</b>. Dvě z možností do pořadí vůbec nepatří. Které a proč?</p>${lines(2)}`)}
  ${foot}
</section>

<section class="page">
  ${head(5, "Šest zpráv", "10 minut, dvojice")}
  <p class="lead">U každé zakroužkujte, co s ní uděláte, a podtrhněte slovo, podle kterého jste to poznali.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:5mm">
    ${MSG.map(([from, text]) => `<div class="box" style="padding:4mm;border-radius:5mm 5mm 5mm 0;min-height:42mm;display:flex;flex-direction:column"><b>${from}</b><p style="margin:1.5mm 0 3mm">${text}</p><p style="margin-top:auto" class="tight">podvod &nbsp;/&nbsp; v pořádku &nbsp;/&nbsp; ověřím</p></div>`).join("")}
  </div>
  ${task("Babička volá, že právě poslala peníze", `<p>Napište jí tři věci, které má udělat hned, ve správném pořadí.</p>${lines(3)}`)}
  ${foot}
</section>

<section class="page sol">
  ${head("1–3", "Řešení", "pro učitele")}
  <h3>1. Výplatní páska</h3>
  <p>Sociální ${kc(pay.social)}, zdravotní ${kc(pay.health)}, na účet <b>${kc(pay.net)}</b>.</p>
  <p>Bez prohlášení zmizí sleva na poplatníka, na účet přijde ${kc(unsigned.net)}, tedy o ${kc(pay.net - unsigned.net)} míň. Peníze nejsou pryč, vrátí se po podání daňového přiznání.</p>
  <p>Příklady: důchod, nemocenská, rodičovská, podpora v nezaměstnanosti, lékař, operace, záchranka.</p>
  <h3>2. Dohoda</h3>
  <p><b>ANO: 1, 3 a 6.</b> Je jasné místo a druh práce, 300 hodin je zákonný strop, výpověď 15 dní říká zákoník práce.</p>
  <p><b>NE: 2, 4, 5 a 7.</b></p>
  <ul>
    <li>Bod 2: minimální hodinová mzda je v roce ${CISLA.rok} 148,30 Kč.</li>
    <li>Bod 4: zaškolení je práce a platí se.</li>
    <li>Bod 5: pokuty strhávané z odměny si zaměstnavatel takhle určit nesmí.</li>
    <li>Bod 7: jedno vyhotovení dohody musí zaměstnanec dostat.</li>
  </ul>
  <p>Na ruku: z 12 000 Kč zůstane <b>${dpp(12_000)}</b>, z 13 000 Kč <b>${dpp(13_000)}</b>. O tisícovku víc v dohodě, o ${kc(agreementPay("dpp", 12_000, true, false).net - agreementPay("dpp", 13_000, true, false).net)} míň na účtu.</p>
  <h3>3. Obálky</h3>
  <p>Jedno správné rozdělení neexistuje. Ptejte se na tři věci: Je na jídlo a dopravu aspoň 6 000 až 8 000 Kč? Zůstalo něco na zábavu? Pokryje rezerva pračku?</p>
  <p>Příklad rezervy: nájem 9 000 + jídlo a doprava 8 000 = 17 000 Kč měsíčně, za tři měsíce <b>51 000 Kč</b>. Se 4 000 Kč měsíčně to trvá 13 měsíců.</p>
  <p>Nechte skupiny srovnat, kdo by na pračku musel půjčovat. Prázdná obálka na zábavu není hrdinství, takový rozpočet většinou nevydrží.</p>
  ${foot}
</section>

<section class="page sol">
  ${head("4–5", "Řešení", "pro učitele")}
  <h3>4. Půjčky</h3>
  <p>Od rodičů 0 Kč a 0 %. Z banky 2 400 Kč a 12 %. Z inzerátu 12 000 Kč a 60 %.</p>
  <p>Půjčka na 30 dní: 20 % je cena za jediný měsíc. Kdo by si takhle půjčoval celý rok dokola, zaplatí na poplatcích asi 12 000 Kč za půjčených 5 000 Kč. RPSN proto vychází přibližně <b>${pct(rpsn(5_000, 1_000, 30))}</b>.</p>
  <p>Pořadí: zavolat věřiteli, pak zajít do bezplatné poradny. Půjčit si jinde znamená dva dluhy místo jednoho. Neotevřený dopis dluh nezastaví, jen přidá poplatky.</p>
  <h3>5. Zprávy</h3>
  <ul>
    <li><b>Dopravce: podvod.</b> Skutečná adresa je dorucit-hned.com, slovo dopravce je jen ozdoba před tečkou. Malá částka má získat číslo karty.</li>
    <li><b>Knihovna: v pořádku.</b> Nic nechce, neposílá odkaz.</li>
    <li><b>Kamarádka: podvod.</b> Kód z mobilu otevírá váš účet. Ozvěte se jí jinou cestou, někdo jí nejspíš ukradl profil.</li>
    <li><b>Banka po telefonu: podvod.</b> Banka nikdy nechce převod na „zabezpečený účet“ ani mlčení. Zavěsit a zavolat číslo na kartě.</li>
    <li><b>Banka v aplikaci: v pořádku.</b> Oznámení o platbě, kterou znáte. Když ji neznáte, volejte banku.</li>
    <li><b>Reklama s herečkou: podvod.</b> Zaručený zisk neexistuje. Tváře známých lidí se zneužívají a videa jdou vyrobit.</li>
  </ul>
  <p>Odpověď „ověřím“ je správně vždycky, pokud žák umí říct jak: jinou cestou, než kterou zpráva přišla.</p>
  <p><b>Babička:</b> 1. zavolat do banky na číslo na kartě, 2. zavolat policii 158, 3. nic nemazat a vyfotit zprávy i potvrzení o platbě. Přidejte čtvrtou věc: nenadávat jí.</p>
  <h3>Když se někdo ozve s vlastním příběhem</h3>
  <p>Nerozebírejte ho před třídou. Nabídněte rozhovor po hodině a předejte ho výchovnému poradci. S dluhy pomáhají zdarma Člověk v tísni, Poradna při finanční tísni a občanské poradny. Linka bezpečí má číslo 116 111.</p>
  <h3>Zdroje</h3>
  <p class="muted">Peníze.cz (čistá mzda ${CISLA.rok}), Měšec.cz a Podnikatel.cz (dohody ${CISLA.rok}), MPSV (minimální mzda), ČNB (spotřebitelský úvěr), Policie ČR (kyberkriminalita). Ověřeno ${CISLA.overeno}. Osoby, firmy a zprávy jsou vymyšlené.</p>
  ${foot}
</section>`;
