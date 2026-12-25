// Šablony na sítě. Text a obrázek změň tady a spusť `npm run pdf -w web -- sablony`.
// Barva plochy musí patřit k obrázku, dvojice jsou v design/veci.ts.
import { rpsn } from "../app/lib/uver.ts";

const px = (w, h) => ({ width: w, height: h });
const h1 = (t, size) => `<h1 style="font-size:${size}px;line-height:.95">${t}</h1>`;

export default ({ logo, veci }) => {
  const post = (tone, vec, html, w = 1080, h = 1350) => {
    const mark = tone === "brand" ? logo.naBarve : tone === "fun" ? logo.tmava : logo.svetla;
    const story = h > 1500;
    return `<section class="${tone}" style="position:relative;overflow:hidden;width:${w}px;height:${h}px;padding:${story ? "250px 84px" : "76px 80px"};font-size:46px;line-height:1.28"><img src="${veci[vec]}" alt="" style="position:absolute;left:0;bottom:0;width:100%;height:${story ? 800 : 720}px;object-fit:cover;-webkit-mask:linear-gradient(#0000,#000 14%)"><div style="position:relative">${html}</div><img src="${mark}" alt="" style="position:absolute;left:80px;bottom:${story ? 250 : 64}px;height:${story ? 96 : 78}px"></section>`;
  };
  return [
    {
      file: "prispevek-otazka.png",
      ...px(1080, 1350),
      html: post(
        "ink",
        "schody",
        `${h1("Trh spadl o třetinu. Co uděláš?", 190)}<p style="margin-top:36px">Prodáš, počkáš, nebo přikoupíš?</p>`,
      ),
    },
    {
      file: "prispevek-cislo.png",
      ...px(1080, 1350),
      html: post(
        "fun",
        "tac",
        `<p class="huge" style="font-size:270px;line-height:.9;white-space:nowrap">148,30 Kč</p><p style="margin-top:36px;font-size:54px">Míň ti za hodinu brigády v roce 2027 dát nesmí. Platí to i pro studenty.</p>`,
      ),
    },
    {
      file: "prispevek-pujcka.png",
      ...px(1080, 1350),
      html: post(
        "brand",
        "hacek",
        `<p style="font-size:50px">Půjčíš si 5 000 Kč. Za měsíc vrátíš 6 250 Kč.</p><p class="huge" style="font-size:330px;line-height:.9;margin-top:36px;white-space:nowrap">${Math.round(rpsn(5_000, 1_250, 30) * 100).toLocaleString("cs-CZ")} %</p><p style="font-size:50px;margin-top:24px">Tolik to dělá za rok. Říká se tomu RPSN<br>a musí být v každé nabídce.</p>`,
      ),
    },
    {
      file: "pribeh-hra.png",
      ...px(1080, 1920),
      html: post(
        "brand",
        "batoh",
        `${h1("Výplata přišla. Máš deset let.", 196)}<p style="margin-top:40px;font-size:52px">Hra na čtvrt hodiny. Sem dej samolepku s odkazem.</p>`,
        1080,
        1920,
      ),
    },
    {
      file: "pribeh-workshop.png",
      ...px(1080, 1920),
      html: post(
        "ink",
        "lavice",
        `${h1("Dneska jsme byli ve třídě", 190)}<p style="margin-top:36px;font-size:52px">Tipli si, kolik stojí měsíc po maturitě.</p><div style="display:grid;grid-template-columns:1fr 1fr;margin:44px -84px 0"><div class="fun" style="height:230px;padding:24px 84px">nejmíň</div><div class="brand" style="height:230px;padding:24px 40px">nejvíc</div></div>`,
        1080,
        1920,
      ),
    },
  ];
};
