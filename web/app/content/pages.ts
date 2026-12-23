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
    title: "Invest4Future – nauč se s penězi, než přijde výplata",
    description:
      "Studenti učí studenty zacházet s penězi. Sedm lekcí a hra zdarma, workshopy do škol a na podzim 2027 Summit s lidmi z vedení bank a firem.",
    headline: "Na pásce 26 tisíc. Zbyde ti devět.",
  },
  naucSe: {
    path: "/nauc-se",
    og: "nauc-se",
    title: "Nauč se s penězi: sedm lekcí zdarma – Invest4Future",
    description:
      "Výplatní páska, smlouva na brigádu, rozpočet, půjčky, spoření, investice a podvody. Sedm interaktivních lekcí s čísly pro rok 2027.",
    headline: "Sedm papírů, které tě budou stát peníze",
  },
  lekcePaska: {
    path: "/nauc-se/vyplatni-paska",
    og: "vyplatni-paska",
    title: "Jak číst výplatní pásku a spočítat čistou mzdu 2027 – I4F",
    description:
      "Z 32 000 Kč hrubého přijde na účet 26 058 Kč. Zjisti, kam zmizel zbytek, a spočítej si čistou mzdu pro rok 2027.",
    headline: "Kam zmizelo šest tisíc?",
  },
  lekceBrigada: {
    path: "/nauc-se/brigada",
    og: "brigada",
    title: "Brigáda na DPP a DPČ v roce 2027: limity a smlouva – I4F",
    description:
      "Kdy se z dohody platí pojistné, co je prohlášení poplatníka a které věty ve smlouvě nepodepsat. S kalkulačkou pro rok 2027.",
    headline: "Než podepíšeš brigádu",
  },
  lekceRozpocet: {
    path: "/nauc-se/rozpocet",
    og: "rozpocet",
    title: "První rozpočet ve vlastním bydlení – Invest4Future",
    description:
      "Rozděl 26 tisíc do pěti obálek a zjisti, jestli přežiješ měsíc, ve kterém se rozbije pračka. Pravidlo 50/30/20 a rezerva.",
    headline: "Rozděl 26 tisíc do obálek",
  },
  lekcePujcka: {
    path: "/nauc-se/pujcka",
    og: "pujcka",
    title: "RPSN jednoduše: kolik stojí rychlá půjčka – Invest4Future",
    description:
      "Kalkulačka RPSN a splátek. Kolik zaplatíš za půjčených pět tisíc, jak od půjčky odstoupit a kam jít, když nestíháš splácet.",
    headline: "Půjčka, která stojí víc než mobil",
  },
  lekceSporeni: {
    path: "/nauc-se/sporeni",
    og: "sporeni",
    title: "Spořicí účet a inflace: co je pod hvězdičkou – I4F",
    description:
      "Přečti reklamu na úrok 5 % až do konce a spočítej, co s úsporami udělá inflace a daň. Bez doporučování konkrétní banky.",
    headline: "Úrok 5 % s hvězdičkou",
  },
  lekceInvestovani: {
    path: "/nauc-se/investovani",
    og: "investovani",
    title: "Investování od nuly: čas, poplatky a propady – I4F",
    description:
      "Kdy s investováním počkat, co udělá dvouprocentní poplatek za třicet let a jak se zachovat, když třetina peněz zmizí.",
    headline: "Investice na třicet let",
  },
  lekcePodvody: {
    path: "/nauc-se/podvody",
    og: "podvody",
    title: "Poznáš podvod? Osm zpráv k roztřídění – Invest4Future",
    description:
      "SMS od pošty, bankéř na telefonu, brigáda s přeposíláním peněz. Roztřiď osm zpráv a zjisti, co dělat, když už se to stalo.",
    headline: "Osm zpráv a tvoje peníze",
  },
  slovnicek: {
    path: "/nauc-se/slovnicek",
    og: "slovnicek",
    title: "Slovníček finančních pojmů pro studenty – Invest4Future",
    description:
      "RPSN, jistina, inflace, DPP nebo prohlášení poplatníka. Třicet slov vysvětlených jednou větou.",
    headline: "Slova, která stojí peníze",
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
    headline: "Devadesát minut o penězích ve vaší třídě",
  },
  partneri: {
    path: "/partneri",
    og: "partneri",
    title: "Partnerství s Invest4Future – podpořte finanční vzdělání",
    description:
      "Podpořte I4F penězi, časem lidí z vedení nebo sálem. Potkáte studenty, kteří si vybírají první banku a práci. Bez prodeje.",
    headline: "Sedněte si k jednomu stolu se studenty",
  },
  zapojSe: {
    path: "/zapoj-se",
    og: "zapoj-se",
    title: "Zapoj se do Invest4Future – ambasadoři, lektoři, mentoři",
    description:
      "Staň se ambasadorem na své škole, studentem-lektorem nebo dobrovolníkem na I4F Summitu. Lídři z praxe mohou být mentory.",
    headline: "Přidej se, zaučíme tě",
  },
  keStazeni: {
    path: "/ke-stazeni",
    og: "ke-stazeni",
    title: "Materiály o penězích ke stažení zdarma – Invest4Future",
    description:
      "Průvodce první výplatou, pracovní listy s řešením, metodika ke hře, plakát do třídy a příručky pro lektory, ambasadory a mentory.",
    headline: "Vytiskni si to",
  },
  oProjektu: {
    path: "/o-projektu",
    og: "o-projektu",
    title: "O projektu Invest4Future – kdo jsme a proč",
    description:
      "Invest4Future je studentský projekt finančního vzdělávání. Mise, tým, Rada patronů a odborný garant.",
    headline: "O penězích se doma nemluví. Tak mluvíme my.",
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
  udrzba: {
    path: "/udrzba",
    og: "domu",
    title: "Mimo provoz – Invest4Future",
    description: "Web právě opravujeme.",
    headline: "Mimo provoz",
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
