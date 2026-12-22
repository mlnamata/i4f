// Seznam stránek: meta tagy, prerender, sitemap i OG obrázky se berou odsud.
export interface PageInfo {
  path: string;
  /** Název souboru OG obrázku v public/og */
  og: string;
  title: string;
  description: string;
  /** Text na OG obrázku */
  headline: string;
  noindex?: boolean;
}

export const PAGES = {
  home: {
    path: "/",
    og: "domu",
    title: "Invest4Future – finance pro studenty, hra a konference",
    description:
      "Studenti učí studenty zacházet s penězi. Workshopy zdarma, hra Prvních 10 let a na podzim 2027 konference s řediteli bank a firem.",
    headline: "Tvoje peníze. Tvoje budoucnost.",
  },
  hra: {
    path: "/hra",
    og: "hra",
    title: "Minihra Prvních 10 let – Invest4Future",
    description:
      "Je ti osmnáct a přišla první výplata. Rozděl ji, přežij deset let událostí a zjisti, kolik ti zůstane. Zdarma, v mobilu, bez instalace.",
    headline: "Prvních 10 let",
  },
  summit: {
    path: "/summit",
    og: "summit",
    title: "I4F Summit 2027 – studenti a lídři financí",
    description:
      "Jednodenní konference pro 300 studentů. Speed-mentoring s řediteli bank, fondů a firem, panely a finále I4F Challenge. Vstup zdarma.",
    headline: "I4F Summit 2027",
  },
  skoly: {
    path: "/skoly",
    og: "skoly",
    title: "Workshopy finanční gramotnosti zdarma – I4F pro školy",
    description:
      "Praktické workshopy pro 9. třídy ZŠ, SŠ i VŠ. Rozpočet, investování, dluhy, podvody na sítích. Zdarma, bez prodeje, s minihrou pro celou třídu.",
    headline: "Hodina o penězích, kterou k vám přivezeme",
  },
  partneri: {
    path: "/partneri",
    og: "partneri",
    title: "Partnerství s Invest4Future – podpořte finanční vzdělání",
    description:
      "Podpořte I4F penězi, časem lidí z vedení nebo sálem. Potkáte studenty, kteří si vybírají první banku a práci. Bez prodeje.",
    headline: "Potkejte studenty dřív, než si vyberou banku a práci",
  },
  zapojSe: {
    path: "/zapoj-se",
    og: "zapoj-se",
    title: "Zapoj se do Invest4Future – ambasadoři, lektoři, mentoři",
    description:
      "Staň se ambasadorem na své škole, studentem-lektorem nebo dobrovolníkem na I4F Summitu. Lídři z praxe mohou být mentory.",
    headline: "Dělej I4F s námi",
  },
  oProjektu: {
    path: "/o-projektu",
    og: "o-projektu",
    title: "O projektu Invest4Future – kdo jsme a proč",
    description:
      "Invest4Future je studentský projekt finančního vzdělávání. Mise, tým, Rada patronů a odborný garant.",
    headline: "Proč vzniklo I4F",
  },
  kontakt: {
    path: "/kontakt",
    og: "kontakt",
    title: "Kontakt – Invest4Future",
    description: "Napište nám. Školy, partneři, média i studenti.",
    headline: "Napište nám",
  },
  udaje: {
    path: "/ochrana-osobnich-udaju",
    og: "domu",
    title: "Ochrana osobních údajů – Invest4Future",
    description: "Jaké údaje Invest4Future zpracovává, proč, jak dlouho a jaká máte práva.",
    headline: "Ochrana osobních údajů",
  },
  newsletter: {
    path: "/newsletter",
    og: "domu",
    title: "Odběr novinek – Invest4Future",
    description: "Potvrzení nebo zrušení odběru novinek Invest4Future.",
    headline: "Odběr novinek",
    noindex: true,
  },
  notFound: {
    path: "/404",
    og: "domu",
    title: "Stránka nenalezena – Invest4Future",
    description: "Tahle stránka neexistuje.",
    headline: "Stránka nenalezena",
    noindex: true,
  },
} satisfies Record<string, PageInfo>;
