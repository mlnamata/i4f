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
} as const;

export type FotoName = keyof typeof FOTO;
