// Design manuál, A4 na šířku.
import { colors } from "../design/tokens.ts";

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" / ");
const foot = (n) => `<p class="foot"><span>I4F design manuál</span><span>${n}</span></p>`;
const chip = (name, key, use, text = "ink") =>
  `<div style="background:${colors[key]};color:var(--${text});padding:4.5mm;display:flex;flex-direction:column;justify-content:space-between;${key === "paper" ? "border:0.6mm solid" : ""}"><b class="tight" style="font-size:23pt;line-height:1">${name}</b><p>${use}<br><b>${colors[key]}</b><br>RGB ${rgb(colors[key])}</p></div>`;
const row = (a, b) => `<p><b>${a}</b><span>${b}</span></p>`;

export const size = ["297mm", "210mm"];
export default ({ logo, foto, veci }) => {
  const tile = (tone, vec, text) =>
    `<div class="${tone}" style="position:relative;overflow:hidden"><img src="${veci[vec]}" alt="" style="position:absolute;left:0;bottom:0;width:100%;height:78%;object-fit:cover;-webkit-mask:linear-gradient(#0000,#000 14%)"><p class="tight" style="position:relative;padding:4mm 5mm;font-size:21pt;line-height:1">${text}</p></div>`;
  return `
<style>.page{font-size:12.5pt}.page .lead{font-size:16pt}.page p + p{margin-top:2mm}.grid.two > p + p,.grid > p + p,.bars p + p{margin-top:0}.page h2{font-size:54pt;line-height:.95;margin-bottom:7mm}.page h3{font-size:19pt;margin-bottom:1.5mm}.tiles{display:grid;gap:0}</style>
<section class="page brand"><img src="${logo.naBarve}" alt="I4F" style="height:24mm"><h1 style="font-size:122pt;margin-top:16mm;line-height:.93;max-width:170mm">Design manuál</h1><p class="lead" style="margin-top:8mm;max-width:140mm;font-size:17pt">Logo, barvy, písmo a obrázky, aby plakát z Ostravy vypadal jako web z Plzně.</p><img src="${foto.student}" alt="" style="position:absolute;right:8mm;top:0;width:132mm"></section>

<section class="page" style="padding:0"><div class="tiles" style="grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;height:100%">
  <div style="padding:14mm 12mm 0 17mm"><h2 style="margin-bottom:5mm">Jedna věc na plné barvě</h2><p class="lead">O penězích mluvíme přes předměty, které má každý doma. Jeden předmět, jedna barva, obří nadpis a dost.</p></div>
  ${tile("fun", "mobil", "Rozbil se ti mobil")}${tile("reserve", "prasatko", "Rezerva 4 000 Kč")}${tile("ink", "schody", "Trh spadl")}
</div></section>

<section class="page"><h2>Logo</h2>
  <div class="grid" style="grid-template-columns:repeat(4,1fr);gap:0 0;margin:0 -17mm">
    <div style="height:70mm;display:grid;place-items:center"><img src="${logo.tmava}" alt="" style="height:25mm"></div>
    <div class="brand" style="height:70mm;display:grid;place-items:center"><img src="${logo.naBarve}" alt="" style="height:25mm"></div>
    <div class="ink" style="height:70mm;display:grid;place-items:center"><img src="${logo.svetla}" alt="" style="height:25mm"></div>
    <div class="fun" style="height:70mm;display:grid;place-items:center"><img src="${logo.tmava}" alt="" style="height:25mm"></div>
  </div>
  <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:10mm;margin-top:10mm"><div><h3>Místo kolem</h3><p>Na každé straně nejmíň výška číslice 4. Nejmenší výška loga je 8 mm v tisku a 28 px na obrazovce.</p></div><div><h3>Jednobarevné</h3><p>Na jmenovkách, na cizím podkladu a v černobílém tisku. Všechny verze jsou ve složce <b>web/public/brand</b>.</p></div><div><h3>Nedělej</h3><p>Neotáčej ho, nedávej do něj stín, nepřebarvuj ho a nedávej ho přes předmět na obrázku. V textu piš Invest4Future normálně.</p></div></div>
  ${foot(3)}</section>

<section class="page"><h2>Barvy</h2>
  <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;grid-template-rows:55mm 47mm;gap:0">
    ${chip("Pomeranč", "brand", "první plocha, tlačítka", "onbrand")}${chip("Růžová", "fun", "plocha, zábava")}${chip("Zelená", "reserve", "plocha, rezerva", "paper")}${chip("Inkoust", "ink", "plocha, text, nájem", "paper")}
    <div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(5,1fr);gap:0">${chip("Broskev", "mark", "klidná plocha, údaj")}${chip("Bílá", "paper", "podklad pod text")}${chip("Investice", "invest", "jen v grafech")}${chip("Dluh", "error", "dluhy a chyby", "paper")}${chip("Pálená", "brandtext", "odkaz na bílé", "paper")}</div>
  </div>
  <div class="grid two" style="margin-top:7mm;gap:12mm"><p><b>Plochy jdou od kraje ke kraji.</b> Vedle sebe klademe celé barvy, bez rámečků, stínů a přechodů. Dvě stejné pod sebe nedáváme.</p><p><b>Písmo na ploše:</b> na oranžové, růžové a broskvové inkoust, na zelené a inkoustové bílá. V grafech a ve hře barva vždycky znamená totéž.</p></div>
  ${foot(4)}</section>

<section class="page mark"><h2 style="font-size:96pt;margin-bottom:3mm">Příliš žluťoučký kůň</h2>
  <p class="lead">Archivo je zdarma pod licencí SIL Open Font License a umí celou češtinu. Používáme ho na všechno.</p>
  <div class="box bars" style="margin-top:7mm;font-size:13pt">${row("Nadpisy a velká čísla", "tučnost 900, šířka 62 %, velká písmena, řádkování 0,95")}${row("Mezititulky a částky v řádku", "tučnost 800, šířka 66 %, malá písmena")}${row("Text", "tučnost 400, šířka 100 %, řádkování 1,45, nejvýš 62 znaků na řádek")}</div>
  <div class="grid two" style="margin-top:7mm;gap:12mm"><p><b>Nemáš Archivo?</b> V Canvě hledej Archivo ExtraCondensed Black pro nadpisy a Archivo pro text. V dokumentech stačí Arial.</p><p><b>Čísla:</b> 26 000 Kč s mezerou, 15 % s mezerou, minus ne pomlčka. Částka se nikdy nedělí na dva řádky.</p></div>
  ${foot(5)}</section>

<section class="page" style="padding:0"><div style="display:grid;grid-template-columns:118mm 1fr;height:100%"><div style="padding:16mm 8mm 0 17mm"><h2>Obrázky</h2>
  <h3>Předměty</h3><p>Jeden předmět uprostřed na barvě z palety, světlo zleva shora, měkký stín. Barva plochy kolem je stejná jako na snímku. Na papírech a displejích není žádný text ani cizí logo.</p>
  <h3 style="margin-top:6mm">Lidé</h3><p>Do tváře nikomu vidět není. Vlastní snímky ještě nemáme, takže obrázky vytvořila umělá inteligence a na webu to přiznáváme. Fotkami z akcí je hned nahradíme.</p>
  <h3 style="margin-top:6mm">Vlastní fotky</h3><p>Fotíme jen lidi se souhlasem, u nezletilých ho dává rodič. Na akcích to poznáš podle barvy jmenovky.</p></div>
  <div style="display:grid;grid-template-rows:1fr 1fr;min-height:0"><img src="${foto.parta}" alt="" style="width:100%;height:105mm;object-fit:cover"><div style="display:grid;grid-template-columns:1fr 1fr"><img src="${veci.dovolena}" alt="" style="width:100%;height:105mm;object-fit:cover"><img src="${veci.doma}" alt="" style="width:100%;height:105mm;object-fit:cover"></div></div></div></section>

<section class="page"><h2>Jak píšeme</h2>
  <div class="grid two" style="gap:0;margin:0 -17mm"><div class="reserve" style="padding:9mm 10mm 9mm 17mm;font-size:16pt"><h3 style="font-size:26pt">Takhle</h3><p>Na účet ti přijde 26 058 Kč.</p><p>Workshop trvá 90 minut a škola nic neplatí.</p><p>Nevíme. Odpověď pošleme do týdne.</p></div>
  <div class="fun" style="padding:9mm 17mm 9mm 10mm;font-size:16pt"><h3 style="font-size:26pt">Tohle ne</h3><p>Odemkni svůj finanční potenciál!</p><p>Komplexní řešení finanční gramotnosti na míru.</p><p>Zbohatni už dnes.</p></div></div>
  <ul style="margin-top:9mm;font-size:14.5pt;display:grid;gap:2.2mm"><li>Studentům tykáme, učitelům a partnerům vykáme.</li><li>Nejdřív částka nebo situace, potom vysvětlení.</li><li>O výnosu mluvíme vždycky spolu s rizikem. Neradíme produkty.</li><li>Co nevíme jistě, to nenapíšeme. Každé zákonné číslo má zdroj a rok.</li><li>Bez emoji, bez vykřičníků, bez ikon v kolečku a bez drobných popisků nad nadpisem.</li></ul>
  ${foot(7)}</section>

<section class="page"><h2>Sítě</h2>
  <div class="grid" style="grid-template-columns:74mm 1fr 1fr;gap:0;margin-right:-17mm"><div style="padding-right:9mm"><p class="lead">Jeden příspěvek má jeden předmět a jednu částku nebo otázku.</p><p style="margin-top:5mm">Šablony jsou ve složce <b>docs/sablony</b>, texty a obrázky se mění v souboru <b>web/tisk/site.mjs</b>.</p><p style="margin-top:5mm">Logo je vždycky vlevo dole, nadpis vlevo nahoře.</p></div>
  ${[
    ["ink", "schody", "Trh spadl o třetinu. Co uděláš?", logo.svetla],
    ["fun", "tac", "148,30 Kč za hodinu a ani o korunu míň", logo.tmava],
  ]
    .map(
      ([tone, vec, text, mark]) =>
        `<div class="${tone}" style="position:relative;height:130mm;overflow:hidden"><img src="${veci[vec]}" alt="" style="position:absolute;left:0;bottom:0;width:100%;height:76mm;object-fit:cover;-webkit-mask:linear-gradient(#0000,#000 14%)"><p class="huge" style="position:relative;padding:7mm;font-size:42pt;line-height:.95;text-transform:uppercase">${text}</p><img src="${mark}" alt="" style="position:absolute;left:7mm;bottom:7mm;height:10mm"></div>`,
    )
    .join("")}</div>
  ${foot(8)}</section>`;
};
