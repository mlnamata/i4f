const PISA_URL =
  "https://www.novinky.cz/clanek/veda-skoly-testovani-pisa-financne-negramotnych-je-15-procent-ceskych-patnactiletych-40478129";
const IPSOS_URL =
  "https://cdn0.erstegroup.com/content/dam/cz/csas/www_nadacecs_cz/dokumenty/studie-analyzy/2024/pruzkum-ipsos-financni-chovani-mladych.pdf";

/** Podíly z průzkumů přepočtené na třídu o dvaceti lidech. */
export const CLASS_SIZE = 20;
export const STATS = [
  {
    seats: 3,
    text: "nemají v patnácti ani základní finanční gramotnost.",
    source: "15 %, PISA 2022",
    url: PISA_URL,
    className: "bg-pink",
  },
  {
    seats: 6,
    text: "zvládne tři základní otázky o penězích.",
    source: "30 % lidí od 15 do 25 let, Ipsos pro Nadaci ČS 2024",
    url: IPSOS_URL,
    className: "bg-green",
  },
  {
    seats: 15,
    text: "řekne, že se škola penězům nevěnuje dost.",
    source: "asi 3/4 lidí od 15 do 25 let, Ipsos pro Nadaci ČS 2024",
    url: IPSOS_URL,
    className: "bg-orange",
  },
];
