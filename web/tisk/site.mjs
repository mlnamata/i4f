// Šablony na sítě a jmenovka. Text změň tady a spusť `npm run pdf -w web`.
import { rpsn } from "../app/lib/uver.ts";

const px = (w, h) => ({ width: w, height: h });
const post = (tone, html, logo) =>
  `<section class="${tone}" style="width:1080px;height:1350px;padding:84px;display:flex;flex-direction:column;justify-content:space-between;font-size:44px;line-height:1.28">${html}<img src="${logo}" alt="" style="height:96px;align-self:flex-start"></section>`;
const big = (t, size = 150) => `<h1 style="font-size:${size}px;line-height:1.04">${t}</h1>`;

export default ({ logo }) => [
  {
    file: "prispevek-otazka.png",
    ...px(1080, 1350),
    html: post(
      "orange",
      `<div>${big("Trh spadl o třetinu. Co uděláš?", 176)}<p style="margin-top:44px">Prodáš, počkáš, nebo přikoupíš? Napiš to do komentáře, než se podíváš, jak to dopadlo.</p></div>`,
      logo.jednobarevna,
    ),
  },
  {
    file: "prispevek-cislo.png",
    ...px(1080, 1350),
    html: post(
      "green",
      `<div><p class="tight" style="font-weight:900;font-stretch:62%;font-size:252px;line-height:.85;color:var(--yellow)">148,30 Kč</p><p style="margin-top:56px;font-size:54px">Míň ti za hodinu brigády v roce 2027 dát nesmí. Platí to i pro studenty.</p></div>`,
      logo.svetla,
    ),
  },
  {
    file: "prispevek-pujcka.png",
    ...px(1080, 1350),
    html: post(
      "red",
      `<div><p style="font-size:54px">Půjčíš si 5 000 Kč. Za měsíc vrátíš 6 250 Kč.</p><p class="tight" style="font-weight:900;font-stretch:62%;font-size:300px;line-height:.9;margin-top:60px">${Math.round(rpsn(5_000, 1_250, 30) * 100).toLocaleString("cs-CZ")} %</p><p style="font-size:54px;margin-top:20px">Tolik to dělá za rok. Říká se tomu RPSN a musí být v každé nabídce.</p></div>`,
      logo.svetla,
    ),
  },
  {
    file: "pribeh-hra.png",
    ...px(1080, 1920),
    html: `<section class="yellow on-yellow" style="width:1080px;height:1920px;padding:270px 84px 330px;display:flex;flex-direction:column;justify-content:space-between;font-size:52px;line-height:1.28"><div>${big("Výplata přišla. Máš <mark>deset let</mark>.", 178)}<p style="margin-top:56px">Hra na čtvrt hodiny. Rezerva, nájem, půjčky, propad na trhu. Kolik bodů dáš?</p></div><div style="border:6px dashed;height:190px;flex:none;display:grid;place-items:center;font-size:40px">sem dej samolepku s odkazem</div></section>`,
  },
  {
    file: "pribeh-workshop.png",
    ...px(1080, 1920),
    html: `<section class="pink" style="width:1080px;height:1920px;padding:270px 84px 330px;display:flex;flex-direction:column;justify-content:space-between;font-size:52px;line-height:1.28"><div>${big("Dneska jsme byli ve třídě", 190)}<p style="margin-top:56px">Tipli si, kolik stojí měsíc po maturitě. Nejnižší a nejvyšší tip:</p></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:30px"><div class="box" style="height:300px;border-width:6px;padding:24px">nejmíň</div><div class="box" style="height:300px;border-width:6px;padding:24px">nejvíc</div></div></section>`,
  },
];
