// Design manuál, A4 na šířku.
import { colors } from "../design/tokens.ts";

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" / ");
const foot = (n) => `<p class="foot"><span>I4F design manuál</span><span>${n}</span></p>`;
const chip = (name, key, use, text = "ink") =>
  `<div style="background:${colors[key]};color:var(--${text});padding:4.5mm;display:flex;flex-direction:column;justify-content:space-between;${key === "paper" ? "border:0.6mm solid" : ""}"><b class="tight" style="font-size:19pt">${name}</b><p>${use}<br><b>${colors[key]}</b><br>RGB ${rgb(colors[key])}</p></div>`;

export const size = ["297mm", "210mm"];
export default ({ logo }) => `
<style>.page{font-size:12.5pt}.page .lead{font-size:16pt}.page p + p{margin-top:2mm}.grid.two > p + p,.grid > p + p{margin-top:0}.page h2{font-size:30pt;margin-bottom:6mm}.page h3{margin-bottom:2mm}</style>
<section class="page brand"><img src="${logo.naBarve}" alt="I4F" style="height:26mm"><h1 style="font-size:64pt;margin-top:22mm;line-height:1.05">Design manuál</h1><p class="lead" style="margin-top:8mm;max-width:150mm;font-size:17pt">Logo, barvy, písmo a pár pravidel, aby plakát z Ostravy vypadal jako web z Plzně.</p></section>

<section class="page"><h2>Klid a doklady</h2>
  <div class="grid two" style="gap:14mm"><div class="lead"><p>Mluvíme o penězích se školami, bankami a rodiči. Vzhled proto musí působit klidně a přesně.</p><p>Hlavním prvkem jsou doklady, které člověk potkává: výplatní páska, smlouva, výpis z účtu. Kreslíme je rovně, čitelně a se skutečnými čísly.</p></div>
  <div><div class="box bars" style="font-size:14pt"><p class="tight" style="font-size:16pt"><span>Co používáme</span></p><p><span>Bílá plocha</span><span>většina každé stránky</span></p><p><span>Tenká linka</span><span>odděluje řádky a panely</span></p><p><span>Plocha v hlavní barvě</span><span>nejvýš jedna na stránce</span></p><p><span>Barevné zvýraznění</span><span>údaj, o který v dokladu jde</span></p><p><span>Fotka</span><span>prostředí, ruce, papíry</span></p></div></div></div>
  ${foot(2)}</section>

<section class="page"><h2>Logo</h2>
  <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:6mm">
    <div class="box" style="height:72mm;display:grid;place-items:center"><img src="${logo.tmava}" alt="" style="height:26mm"></div>
    <div class="brand" style="height:72mm;display:grid;place-items:center"><img src="${logo.naBarve}" alt="" style="height:26mm"></div>
    <div class="mist" style="height:72mm;display:grid;place-items:center"><img src="${logo.jednobarevna}" alt="" style="height:26mm"></div>
    <p>Na bílé a světlé ploše.</p><p>Na hlavní barvě.</p><p>Na jmenovkách, na cizím podkladu a v černobílém tisku.</p>
  </div>
  <div class="grid two" style="margin-top:9mm"><div><h3>Místo kolem</h3><p>Na každé straně nejmíň výška číslice 4. Nejmenší výška loga je 8 mm v tisku a 28 px na obrazovce.</p></div><div><h3>Nedělej</h3><p>Neotáčej ho, nedávej do něj stín, nepřebarvuj ho a nedávej ho na fotku. Slovo Invest4Future piš v textu normálně, bez loga uprostřed věty.</p></div></div>
  ${foot(3)}</section>

<section class="page"><h2>Barvy</h2>
  <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;grid-template-rows:54mm 52mm;gap:3mm">
    ${chip("Hlavní", "brand", "jedna velká plocha na stránce, tlačítka", "onbrand")}${chip("Hlavní v textu", "brandtext", "odkaz, částka, linka na bílé", "paper")}${chip("Inkoust", "ink", "text, patička, nutné výdaje", "paper")}${chip("Zvýraznění", "mark", "údaj v dokladu")}
    <div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(6,1fr);gap:3mm">${chip("Rezerva", "reserve", "peníze stranou", "paper")}${chip("Investice", "invest", "jen v grafech")}${chip("Zábava", "fun", "jen v grafech")}${chip("Dluh", "error", "dluhy a chyby", "paper")}${chip("Mlha", "mist", "klid pod sekcí")}${chip("Bílá", "paper", "podklad")}</div>
  </div>
  <div class="grid two" style="margin-top:7mm"><p><b>Barva nese význam.</b> V grafech a ve hře je rezerva vždycky zelená, investice světle oranžová, zábava růžová a dluh červený.</p><p><b>Text na hlavní barvě</b> má jedinou barvu, <b>${colors.onbrand}</b>. Jiná se na ní špatně čte. Pro oranžový text na bílé je tmavší odstín Hlavní v textu.</p></div>
  ${foot(4)}</section>

<section class="page"><h2>Písmo</h2>
  <p class="tight" style="font-size:56pt;line-height:1.05">Příliš žluťoučký kůň</p>
  <p class="lead" style="margin-top:4mm">Archivo je zdarma pod licencí SIL Open Font License a umí celou češtinu. Používáme ho na všechno.</p>
  <div class="box bars" style="margin-top:8mm;font-size:13pt"><p><b>Nadpisy</b><span>tučnost 700, šířka 88 %, řádkování 1,08, běžná velikost písmen</span></p><p><b>Mezititulky a částky</b><span>tučnost 700, šířka 86 %</span></p><p><b>Text</b><span>tučnost 400, šířka 100 %, řádkování 1,45, nejvýš 62 znaků na řádek</span></p></div>
  <div class="grid two" style="margin-top:8mm"><p><b>Nemáš Archivo?</b> V Canvě hledej Archivo SemiCondensed Bold pro nadpisy a Archivo pro text. V dokumentech stačí Arial.</p><p><b>Čísla:</b> 26 000 Kč s mezerou, 15 % s mezerou, minus ne pomlčka. Částka se nikdy nedělí na dva řádky.</p></div>
  ${foot(5)}</section>

<section class="page"><h2>Jak píšeme</h2>
  <div class="grid two"><div class="mist" style="border-radius:2mm;padding:8mm;font-size:15pt"><h3>Takhle</h3><p>Na účet ti přijde 26 058 Kč.</p><p>Workshop trvá 90 minut a škola nic neplatí.</p><p>Nevíme. Odpověď pošleme do týdne.</p></div>
  <div class="box" style="padding:8mm;font-size:15pt"><h3>Tohle ne</h3><p>Odemkni svůj finanční potenciál!</p><p>Komplexní řešení finanční gramotnosti na míru.</p><p>Zbohatni už dnes.</p></div></div>
  <ul style="margin-top:9mm;font-size:14pt;display:grid;gap:2mm"><li>Studentům tykáme, učitelům a partnerům vykáme.</li><li>Nejdřív částka nebo situace, potom vysvětlení.</li><li>O výnosu mluvíme vždycky spolu s rizikem. Neradíme produkty.</li><li>Co nevíme jistě, to nenapíšeme. Každé zákonné číslo má zdroj a rok.</li><li>Bez emoji v nadpisech, bez vykřičníků, bez ikon v kolečku.</li></ul>
  ${foot(6)}</section>

<section class="page"><h2>Fotky a sítě</h2>
  <div class="grid" style="grid-template-columns:4fr 6fr;gap:14mm"><div><h3>Fotky</h3><p>Denní světlo, skutečné prostředí, ruce, papíry a lidi v rozhovoru. Dokud nemáme vlastní snímky, používáme ilustrační obrázky vytvořené umělou inteligencí. Nikomu na nich není vidět do tváře a na webu to přiznáváme.</p><p>Fotkami z akcí je hned nahradíme.</p><p>Fotíme jen lidi se souhlasem, u nezletilých ho dává rodič. Na akcích to poznáš podle barvy jmenovky.</p><h3 style="margin-top:7mm">Instagram</h3><p>Jeden příspěvek má jednu částku nebo jednu otázku. Šablony jsou ve složce <b>docs/sablony</b>, texty se mění v souboru <b>web/tisk/site.mjs</b>.</p></div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:5mm;align-self:start"><div class="brand" style="aspect-ratio:4/5;padding:6mm;display:flex;flex-direction:column;justify-content:space-between"><p class="tight" style="font-size:27pt;line-height:1.08">Trh spadl o třetinu. Co uděláš?</p><img src="${logo.naBarve}" alt="" style="height:9mm;align-self:flex-start"></div><div class="brand" style="aspect-ratio:4/5;padding:6mm;display:flex;flex-direction:column;justify-content:space-between"><p class="tight" style="font-size:36pt;line-height:1;color:var(--figure)">148,30 Kč</p><p>Míň ti za hodinu v roce 2027 dát nesmí.</p><img src="${logo.naBarve}" alt="" style="height:9mm;align-self:flex-start"></div></div></div>
  ${foot(7)}</section>`;
