// Průvodce první výplatou: osm stran A5 na výšku, dá se vytisknout jako sešitek.
import { CISLA } from "../app/content/cisla.ts";
import { agreementPay, employerCost, netPay } from "../app/lib/mzda.ts";
import { payment, rpsn } from "../app/lib/uver.ts";
import { realValue } from "../app/lib/rust.ts";
import { kc } from "../../minihra/engine/format.ts";

const pay = netPay(32_000, { signed: true });
const under = agreementPay("dpp", 12_499, true, false);
const over = agreementPay("dpp", 12_500, true, false);
const pct = (v) => `${Math.round(v * 100).toLocaleString("cs-CZ")} %`;
const row = (a, b) => `<p><span>${a}</span><span>${b}</span></p>`;
const foot = (n) => `<p class="foot"><span>Průvodce první výplatou ${CISLA.rok}</span><span>${n}</span></p>`;

export const size = ["148mm", "210mm"];
export default ({ logo, veci }) => {
  // Záhlaví strany: nadpis na barvě obrázku, od kraje ke kraji
  const top = (tone, title, vec) =>
    `<header class="pas ${tone}"><h2>${title}</h2><img src="${veci[vec]}" alt=""></header>`;
  return `
<style>
  .page { padding: 11mm 12mm 14mm; font-size: 10.3pt; line-height: 1.43; }
  .page h1 { font-size: 62pt; line-height: .95; }
  .pas { margin: -11mm -12mm 5mm; height: 34mm; padding-left: 12mm; justify-content: space-between; }
  .page .pas h2 { font-size: 34pt; margin: 0; max-width: 84mm; }
  .pas img { width: 58mm; }
  .page h2 { font-size: 26pt; margin-bottom: 4mm; }
  .page h3 { font-size: 12pt; margin: 4.5mm 0 1.2mm; }
  .page .lead { font-size: 12.5pt; }
  .page p + p { margin-top: 2mm; }
  .bars p + p { margin-top: 0; }
  .foot { left: 12mm; right: 12mm; bottom: 6mm; }
  .slip { font-size: 10pt; margin: 4mm 0; }
  .slip .sum { font-size: 17pt; align-items: baseline; }
</style>
<section class="page brand">
  <img class="logo" src="${logo.naBarve}" alt="I4F">
  <h1 style="margin-top:12mm">Průvodce první výplatou</h1>
  <p class="lead" style="margin-top:7mm;font-size:14pt;max-width:120mm">Sedm papírů, které brzy dostaneš do ruky, a na co se v nich podívat dřív, než je podepíšeš.</p>
  <img src="${veci.uctenka}" alt="" style="position:absolute;left:0;bottom:0;width:100%;height:92mm;object-fit:cover;-webkit-mask:linear-gradient(to bottom,#0000,#000 16%)">
  <p class="foot" style="position:absolute"><span>Čísla pro rok ${CISLA.rok}, ověřeno ${CISLA.overeno}<br>Zdarma, kopíruj</span></p>
</section>

<section class="page">
  ${top("reserve", "Výplatní páska", "nuzky")}
  <p class="lead">Ve smlouvě máš hrubou mzdu. Na účet přijde čistá. Rozdíl nikdo neukradl.</p>
  <div class="box bars slip">
    ${row("Hrubá mzda", kc(pay.gross))}
    ${row("Sociální pojištění 7,1 %", `−${kc(pay.social)}`)}
    ${row("Zdravotní pojištění 4,5 %", `−${kc(pay.health)}`)}
    ${row("Daň 15 % před slevou", `−${kc(pay.taxBase)}`)}
    ${row("Sleva na poplatníka", `+${kc(pay.credit)}`)}
    <p class="sum tight"><span>Na účet</span><mark>${kc(pay.net)}</mark></p>
  </div>
  <h3>Prohlášení poplatníka</h3>
  <p>Papír, který dostaneš první den v personálním. Díky němu ti každý měsíc odečtou slevu ${kc(CISLA.slevaPoplatnik)}. Podepisuje se vždycky <b>jen u jednoho</b> zaměstnavatele.</p>
  <h3>Studuješ?</h3>
  <p>Dones potvrzení o studiu. Do 26 let ti sníží daň o dalších ${kc(CISLA.slevaStudent)} měsíčně.</p>
  <h3>Kolik stojíš firmu</h3>
  <p>Při ${kc(32_000)} hrubého zaplatí zaměstnavatel celkem ${kc(employerCost(32_000))}. Pojištění za tebe platí i on.</p>
  <p class="mist" style="border-radius:2mm;padding:3mm 4mm;margin-top:5mm"><b>Zkontroluj na první pásce:</b> hrubá mzda odpovídá smlouvě, sleva na poplatníka tam je, sedí počet hodin.</p>
  ${foot(2)}
</section>

<section class="page">
  ${top("fun", "Smlouva na brigádu", "tac")}
  <div class="grid two" style="gap:4mm">
    <div class="ink" style="border-radius:2mm;padding:4mm"><h3 style="margin-top:0">DPP</h3><p>Dohoda o provedení práce. Nejvýš ${CISLA.hodinyDpp} hodin za rok u jedné firmy. Pojistné se platí od ${kc(CISLA.limitDpp)} měsíčně.</p></div>
    <div class="mist" style="border-radius:2mm;padding:4mm"><h3 style="margin-top:0">DPČ</h3><p>Dohoda o pracovní činnosti. V průměru nejvýš 20 hodin týdně. Pojistné se platí od ${kc(CISLA.limitDpc)} měsíčně.</p></div>
  </div>
  <h3>Pozor na jednu korunu</h3>
  <div class="box bars slip" style="margin-top:2mm">
    ${row(`Odměna ${kc(under.gross)}`, `na ruku <b>${kc(under.net)}</b>`)}
    ${row(`Odměna ${kc(over.gross)}`, `na ruku <b>${kc(over.net)}</b>`)}
  </div>
  <p>Platí pro DPP s podepsaným prohlášením.</p>
  <h3>Než podepíšeš</h3>
  <ul class="check">
    <li>Je tam napsané, co budeš dělat a kde.</li>
    <li>Odměna je aspoň <b>148,30 Kč za hodinu</b>. Minimální mzda platí i pro studenty.</li>
    <li>Nic není „na zkoušku zadarmo“. Platí se každá hodina.</li>
    <li>Nejsou tam pokuty strhávané z výplaty.</li>
    <li>Máš vlastní podepsanou kopii.</li>
  </ul>
  <p style="margin-top:3mm">Strhli ti 15 %, protože prohlášení chybělo? Je to záloha. Když za rok vyděláš málo, vrátí se ti přes <b>daňové přiznání</b>.</p>
  ${foot(3)}
</section>

<section class="page">
  ${top("ink", "První měsíc ve vlastním", "obalky")}
  <p class="lead">Rozděl výplatu dřív, než ji začneš utrácet. Vyplň vlastní čísla.</p>
  <div style="margin-top:4mm;display:grid;gap:1.5mm;font-size:10.5pt">
    ${[
      ["ink", "Nájem a energie", "9 000"],
      ["ink", "Jídlo, doprava, mobil", "8 000"],
      ["fun", "Zábava a oblečení", "3 500"],
      ["reserve", "Rezerva", "4 000"],
      ["invest", "Něco většího", "1 500"],
    ]
      .map(
        ([tone, label, value]) =>
          `<div class="${tone}" style="display:grid;grid-template-columns:1fr 24mm 34mm;align-items:center;padding:2.4mm 4mm"><b>${label}</b><span>${value} Kč</span><span class="box" style="height:8mm;padding:1.5mm 2mm;text-align:right">Kč</span></div>`,
      )
      .join("")}
    <div style="display:grid;grid-template-columns:1fr 24mm 34mm;align-items:center;padding:2mm 4mm;border-top:0.5mm solid"><b>Dohromady</b><b>26 000 Kč</b><span class="box" style="height:8mm;padding:1.5mm 2mm;text-align:right">Kč</span></div>
  </div>
  <h3>50/30/20 ber jako kompas</h3>
  <p>Půlka na nutné věci, třetina na to, co chceš, pětina stranou. S první výplatou a vlastním bydlením to většinou nevyjde. Hledej pak levnější bydlení nebo vyšší příjem, ne slevu na kafe.</p>
  <h3>Rezerva</h3>
  <p>Tři až šest měsíců nutných výdajů na spořicím účtu, odkud je máš hned. Začni jedním měsícem.</p>
  <p class="mist" style="border-radius:2mm;padding:3mm 4mm;margin-top:4mm"><b>Nejlepší trik:</b> trvalý příkaz na spořicí účet den po výplatě.</p>
  ${foot(4)}
</section>

<section class="page">
  ${top("brand", "Půjčka", "hacek")}
  <div class="red" style="border-radius:2mm;padding:5mm;">
    <p class="tight" style="font-size:18pt;line-height:1.1">Peníze do 10 minut</p>
    <p style="margin-top:2mm">Půjčíš si 5 000 Kč, za 30 dní vrátíš 6 250 Kč.</p>
    <p style="margin-top:2mm"><span class="mark" style="color:var(--ink);padding:1mm 2mm">RPSN <b class="tight" style="font-size:16pt">${pct(rpsn(5_000, 1_250, 30))}</b></span></p>
  </div>
  <h3>Dívej se na dvě čísla</h3>
  <p><b>RPSN</b> říká, kolik procent ročně půjčka stojí i s poplatky. <b>Celkem k zaplacení</b> říká, kolik to je v korunách. Obě musí být v nabídce i ve smlouvě.</p>
  <div class="box bars slip">
    <p><b>Mobil za 18 000 Kč na 24 splátek</b></p>
    ${[0, 0.12, 0.25].map((r) => row(`RPSN ${pct(r)}`, `${kc(payment(18_000, r, 24))} měsíčně, navíc <b>${kc(payment(18_000, r, 24) * 24 - 18_000)}</b>`)).join("")}
  </div>
  <h3>Rozmyslel nebo rozmyslela sis to?</h3>
  <p>Od spotřebitelského úvěru jde do <b>14 dnů</b> odstoupit bez udání důvodu. Vrátíš půjčené peníze a úrok za ty dny.</p>
  <h3>Když nestíháš splácet</h3>
  <ol><li>Ozvi se věřiteli dřív, než splátku vynecháš.</li><li>Neplať půjčku další půjčkou.</li><li>Jdi do bezplatné poradny: Člověk v tísni, Poradna při finanční tísni nebo občanská poradna. Kdo chce za radu peníze předem, tomu se vyhni.</li></ol>
  ${foot(5)}
</section>

<section class="page">
  ${top("ink", "Spoření a investice", "schody")}
  <div class="grid two" style="gap:4mm">
    <div class="brand" style="border-radius:2mm;padding:4mm"><p class="tight" style="font-size:36pt;line-height:1;color:var(--figure)">5 %*</p><p>* první tři měsíce, do 50 000 Kč, při pěti platbách kartou</p></div>
    <div><h3 style="margin-top:0">Tři otázky k účtu</h3><p>Jaký úrok dostanu, když podmínky nesplním? Do jaké částky platí? Kdy skončí?</p></div>
  </div>
  <h3>Inflace</h3>
  <p>Dej stranou 50 000 Kč na 10 let. S úrokem 3 % a inflací 3 % za ně nakonec koupíš to, co dneska stojí <b>${kc(realValue(50_000, 10, 0.03, 0.03))}</b>, protože z úroku se platí daň. V šuplíku by to bylo ${kc(50_000 / 1.03 ** 10)}.</p>
  <h3>Investovat až když</h3>
  <ul class="check"><li>máš rezervu aspoň na tři měsíce,</li><li>nemáš kontokorent, kreditku ani půjčku s vysokým RPSN,</li><li>peníze nebudeš potřebovat aspoň pět, líp deset let.</li></ul>
  <h3>Na čem záleží</h3>
  <p><b>Čas</b> udělá víc než výběr správné akcie. <b>Poplatek</b> 2 % ročně sežere za třicet let velkou část výnosu. <b>Rozložení</b> do stovek firem znamená, že tě nepoloží krach jedné.</p>
  <p class="ink" style="border-radius:2mm;padding:3mm 4mm;margin-top:4mm"><b>Trh jednou spadne o třetinu.</b> Kdo v tu chvíli prodá, ztrátu si zamkne. Rozhodni se předem, co uděláš, a napiš si to.</p>
  <p class="muted" style="margin-top:3mm">Tohle není investiční doporučení. Výnosy z minulosti nezaručují výnosy v budoucnu.</p>
  ${foot(6)}
</section>

<section class="page">
  ${top("reserve", "Podvod poznáš podle čtyř věcí", "balik")}
  <div class="grid" style="gap:2.5mm">
    ${[
      ["Spěch", "Účet se zablokuje, sleva končí dnes, balík se vrátí."],
      [
        "Odkaz nebo cizí číslo",
        "Skutečná adresa stojí těsně před koncovkou. V doplatek-29.info poštu nehledej.",
      ],
      ["Tajemství", "„Nikomu to neříkejte, ani v bance.“"],
      ["Snadný výdělek", "Zaručený zisk, přeposílání peněz, dávání lajků za tisíce."],
    ]
      .map(([t, d]) => `<div class="box" style="padding:3mm 4mm"><b>${t}.</b> ${d}</div>`)
      .join("")}
  </div>
  <h2 style="margin-top:9mm">Už se to stalo?</h2>
  <ol style="font-size:11pt;line-height:1.4">
    <li><b>Zavolej do banky.</b> Číslo je na kartě. Zablokuje kartu i účet a zkusí platbu zastavit.</li>
    <li><b>Zavolej policii 158.</b> Oznámení přijmou na kterékoli služebně.</li>
    <li><b>Nic nemaž.</b> Vyfoť zprávy, čísla, odkazy a potvrzení o platbě.</li>
    <li><b>Změň hesla</b> do banky a e-mailu, z jiného zařízení.</li>
  </ol>
  <div class="mist" style="border-radius:2mm;padding:4mm;margin-top:6mm"><p>Číslo na zablokování mojí karty</p><div class="line"></div></div>
  <p style="margin-top:4mm">A řekni to doma. Podvodníci spoléhají na to, že se budeš stydět. Naletět může kdokoli.</p>
  <p class="foot"><span>Průvodce první výplatou ${CISLA.rok}</span><span>7</span></p>
</section>

<section class="page mist">
  <h2 style="font-size:27pt">Do konce měsíce</h2>
  <ul class="check" style="font-size:13pt;line-height:1.35">
    <li>Mám podepsanou kopii smlouvy.</li>
    <li>Mám podepsané prohlášení poplatníka u jedné firmy.</li>
    <li>Zkontroloval nebo zkontrolovala jsem první pásku.</li>
    <li>Mám trvalý příkaz na spořicí účet.</li>
    <li>Vím, kolik mě stojí jeden měsíc.</li>
    <li>Mám v telefonu číslo na zablokování karty.</li>
    <li>Mám v bance nastavený denní limit pro platby na internetu.</li>
  </ul>
  <h3 style="margin-top:9mm">Chceš si to vyzkoušet?</h3>
  <p>Na webu I4F najdeš ke každé straně lekci s kalkulačkou a hru Prvních 10 let. Zdarma a bez registrace.</p>
  <h3>Odkud to víme</h3>
  <p style="font-size:8.6pt">Peníze.cz (čistá mzda ${CISLA.rok}), Měšec.cz a Podnikatel.cz (dohody ${CISLA.rok}), MPSV (minimální mzda), ČNB (spotřebitelský úvěr, podvodné nabídky), ČSÚ (inflace), Policie ČR (kyberkriminalita). Ověřeno ${CISLA.overeno}, odkazy jsou u lekcí na webu. Průvodce není daňové ani investiční poradenství.</p>
  <img class="logo" src="${logo.tmava}" alt="I4F" style="position:absolute;left:12mm;bottom:12mm">
</section>`;
};
