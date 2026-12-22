export const PISA_URL =
  "https://www.novinky.cz/clanek/veda-skoly-testovani-pisa-financne-negramotnych-je-15-procent-ceskych-patnactiletych-40478129";
export const IPSOS_URL =
  "https://cdn0.erstegroup.com/content/dam/cz/csas/www_nadacecs_cz/dokumenty/studie-analyzy/2024/pruzkum-ipsos-financni-chovani-mladych.pdf";

export const STATS = [
  {
    value: "15 %",
    share: 15,
    text: "patnáctiletých nedosahuje ani základní úrovně finanční gramotnosti.",
    source: "PISA 2022, Novinky/ČTK",
    url: PISA_URL,
  },
  {
    value: "30 %",
    share: 30,
    text: "mladých správně odpoví na tři základní otázky o penězích.",
    source: "Ipsos pro Nadaci ČS, 2024",
    url: IPSOS_URL,
  },
  {
    value: "3 ze 4",
    share: 75,
    text: "mladých říkají, že se škola financím nevěnuje dost.",
    source: "Ipsos pro Nadaci ČS, 2024",
    url: IPSOS_URL,
  },
] as const;
