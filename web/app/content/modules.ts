// Moduly workshopů: jediný zdroj pro tabulku na webu i pro objednávkový formulář.
export interface Module {
  key: string;
  title: string;
  outcome: string;
  zs: "ano" | "základ" | "ne";
}

export const MODULES: Module[] = [
  {
    key: "rozpocet",
    title: "První výplata a rozpočet",
    outcome: "Rozpočet 50/30/20 a kolik stojí život po maturitě.",
    zs: "ano",
  },
  {
    key: "rezerva",
    title: "Rezerva a spoření",
    outcome: "Proč mít rezervu na 3 až 6 měsíců, jak funguje úrok a inflace.",
    zs: "ano",
  },
  {
    key: "investovani",
    title: "Investování od nuly",
    outcome: "Akcie, dluhopisy, ETF, rozložení rizika, poplatky a síla času.",
    zs: "ne",
  },
  {
    key: "dluhy",
    title: "Dluhy a úvěry",
    outcome: "RPSN, splátky a jak nespadnout do exekuce.",
    zs: "základ",
  },
  {
    key: "podvody",
    title: "Podvody a finfluenceři",
    outcome: "Investiční podvody, kryptoměny a jak ověřit radu z TikToku.",
    zs: "ano",
  },
  {
    key: "dane",
    title: "První práce a daně",
    outcome: "DPP, DPČ, prohlášení poplatníka a daňové přiznání.",
    zs: "ne",
  },
  {
    key: "kariera",
    title: "Kariéra ve financích a podnikání",
    outcome: "Jak vypadá práce v bance, fondu nebo startupu.",
    zs: "ne",
  },
];
