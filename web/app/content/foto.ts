/**
 * Ilustrační snímky. Soubory `<jméno>-800.webp` a `<jméno>-1600.webp` jsou v public/img,
 * tři hlavní mají navíc `-2400.webp` pro snímky přes celou šířku.
 * Až budou fotky z workshopů a Summitu, stačí je uložit pod stejným jménem a upravit popis.
 */
export const FOTO = {
  parta: {
    alt: "Pět studentů vedle sebe si před oranžovou stěnou drží před obličejem čistý papír.",
    ratio: [16, 9],
  },
  hodina: {
    alt: "Plná třída zezadu, žáci zvedají oranžové lístky, vpředu stojí mladý lektor.",
    ratio: [16, 9],
  },
  kulaty: {
    alt: "Kulatý stůl s oranžovým ubrusem shora, šest studentů a host v obleku si píšou.",
    ratio: [16, 9],
  },
  byt: { alt: "Mladý člověk čte u stolu ve starším bytě dopis, vedle leží klíče a hrnek.", ratio: [4, 5] },
  trida: { alt: "Plná třída zezadu, vpředu před plátnem stojí mladý lektor.", ratio: [3, 2] },
  lavice: { alt: "Lavice ve třídě, jeden student drží mobil a druhý vyplňuje pracovní list.", ratio: [3, 2] },
  stul: { alt: "Kulatý stůl shora, studenti si s hostem v saku povídají a píšou poznámky.", ratio: [3, 2] },
  sal: { alt: "Industriální sál s vysokými okny, kulatými stoly a pódiem.", ratio: [3, 2] },
  schuzka: { alt: "Dva lidé u stolu ukazují do smlouvy, je vidět jen jejich ruce.", ratio: [3, 2] },
  priprava: { alt: "Tři studenti v oranžových tričkách rovnají stoly a židle v sále.", ratio: [3, 2] },
  chodba: { alt: "Tři studenti na schodech se zezadu dívají do jednoho mobilu.", ratio: [3, 2] },
  papiry: { alt: "Čisté papíry, obálka, klíč, pero a mince na oranžové desce.", ratio: [3, 2] },
  tym: { alt: "Čtyři lidé třídí lístky u stolu v knihovně, mezi nimi stojí notebook.", ratio: [3, 2] },
} as const;

export type FotoName = keyof typeof FOTO;
