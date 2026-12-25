// Seznam lekcí. Obsah každé lekce je ve svém souboru v routes/nauc-se/.
export interface Source {
  label: string;
  url: string;
}

export interface Lesson {
  slug: string;
  title: string;
  /** Otázka, na kterou lekce odpovídá */
  question: string;
  minutes: number;
  /** Co si čtenář odnese, jednou větou */
  gain: string;
  sources: Source[];
}

const MPSV_2027 = {
  label: "MPSV: změny od 1. ledna 2027",
  url: "https://mpsv.gov.cz/prehledne-zmeny-z-gesce-mpsv-od-1-ledna-2027-vyssi-rodicovsky-prispevek-rust-duchodu-i-minimalni-mzdy",
};

export const LEKCE = [
  {
    slug: "vyplatni-paska",
    title: "Výplatní páska",
    question: "Proč máš ve smlouvě 32 tisíc a na účtu 26?",
    minutes: 5,
    gain: "Přečteš každý řádek pásky a poznáš, když na ní něco chybí.",
    sources: [
      {
        label: "Peníze.cz: čistá mzda 2027",
        url: "https://www.penize.cz/mzda-a-plat/501078-kolik-dostanete-v-novem-roce-spocitejte-si-cistou-mzdu-2027",
      },
      {
        label: "e15: přehled daňových slev 2027",
        url: "https://e15.cz/finexpert/danove-priznani/cista-mzda-2027-1436410",
      },
      { label: "MPSV: minimální mzda", url: "https://mpsv.gov.cz/minimalni-mzda" },
    ],
  },
  {
    slug: "brigada",
    title: "Smlouva na brigádu",
    question: "Kdy tě jedna koruna navíc stojí 1 451 Kč?",
    minutes: 6,
    gain: "Poznáš dohodu, kterou můžeš podepsat, a víš, kolik ti z ní přijde.",
    sources: [
      {
        label: "Měšec.cz: DPP v roce 2027",
        url: "https://www.mesec.cz/clanky/dohoda-o-provedeni-prace-2027/",
      },
      {
        label: "Podnikatel.cz: nový limit a zdanění dohod",
        url: "https://www.podnikatel.cz/clanky/vyssi-limit-pro-pojistne-a-zmena-zdaneni-u-dohod-o-provedeni-prace-2027/",
      },
      MPSV_2027,
      {
        label: "Zákoník práce, dohody konané mimo pracovní poměr",
        url: "https://businesscenter.podnikatel.cz/pravo/zakony/zakonik-prace/f3053696/",
      },
    ],
  },
  {
    slug: "rozpocet",
    title: "První měsíc ve vlastním",
    question: "Vyjdeš s 26 tisíci, i když se rozbije pračka?",
    minutes: 6,
    gain: "Rozdělíš výplatu do obálek tak, aby tě nepoložil první malér.",
    sources: [
      {
        label: "ČTK a Sreality: ceny studentského bydlení 2026",
        url: "https://zpravy.kurzy.cz/871241-studenty-ceka-drazsi-bydleni-v-nekterych-univerzitnich-mestech-najmy-zdrazily-temer-o-desetinu/",
      },
      {
        label: "Ministerstvo financí: standard finanční gramotnosti",
        url: "https://www.mfcr.cz/assets/cs/media/PSFV_2017_Standard-financni-gramotnosti.pdf",
      },
    ],
  },
  {
    slug: "pujcka",
    title: "Půjčka do výplaty",
    question: "Kolik zaplatíš za půjčených pět tisíc?",
    minutes: 6,
    gain: "Porovnáš dvě půjčky podle RPSN a víš, co dělat, když nestíháš splácet.",
    sources: [
      {
        label: "ČNB: spotřebitelský úvěr",
        url: "https://www.cnb.cz/cs/dohled-financni-trh/ochrana-spotrebitele/spotrebitelsky-uver/",
      },
      {
        label: "Zákon č. 257/2016 Sb., o spotřebitelském úvěru",
        url: "https://www.podnikatel.cz/zakony/zakon-o-spotrebitelskem-uveru/uplne/",
      },
      { label: "Mapa zadlužení, 3. čtvrtletí 2026", url: "https://mapazadluzeni.cz/" },
      {
        label: "Banky.cz: kde získat bezplatnou pomoc s dluhy",
        url: "https://www.banky.cz/clanky/kde-ziskat-bezplatnou-pomoc-pri-dluzich-exekuci-a-insolvenci/",
      },
    ],
  },
  {
    slug: "sporeni",
    title: "Spoření s hvězdičkou",
    question: "Co je napsané malým písmem pod úrokem 5\u00a0%?",
    minutes: 5,
    gain: "Přečteš reklamu na spořicí účet celou a víš, co s úsporami dělá inflace.",
    sources: [
      {
        label: "ČSÚ: průměrná roční inflace 2025",
        url: "https://csu.gov.cz/pak/prumerna-rocni-mira-inflace-v-cr-v-roce-2025-byla-25",
      },
      { label: "ČSÚ: inflace od roku 2000", url: "https://csu.gov.cz/mira_inflace" },
      {
        label: "ČNB: jak jsou pojištěny vklady",
        url: "https://www.cnb.cz/cs/casto-kladene-dotazy/Jak-jsou-pojisteny-vklady-u-bank-a-druzstevnich-zalozen-v-CR",
      },
      { label: "e15: srovnání spořicích účtů", url: "https://www.e15.cz/sporici-ucty-srovnani" },
    ],
  },
  {
    slug: "investovani",
    title: "Investice na třicet let",
    question: "Co uděláš, když ti třetina peněz zmizí?",
    minutes: 7,
    gain: "Pochopíš, co dělá čas, poplatky a propad, a poznáš, kdy investovat ještě nemáš.",
    sources: [
      {
        label: "Curvo: historie indexu MSCI World",
        url: "https://curvo.eu/backtest/en/market-index/msci-world",
      },
      {
        label: "ČNB: oprávnění osob na finančním trhu",
        url: "https://www.cnb.cz/cs/dohled-financni-trh/vykon-dohledu/upozorneni-pro-verejnost/informace-pro-verejnost-k-opravneni-osob-poskytovat-sluzby-na-financnim-trhu/",
      },
    ],
  },
  {
    slug: "podvody",
    title: "Osm zpráv a tvoje peníze",
    question: "Poznáš podvod dřív, než klikneš?",
    minutes: 6,
    gain: "Roztřídíš osm zpráv a víš, komu volat, když už se to stalo.",
    sources: [
      { label: "Policie ČR: pomoc v nouzi", url: "https://policie.gov.cz/kyberkriminalita/pomoc-v-nouzi-4" },
      {
        label: "Policie ČR: podvodné telefonáty",
        url: "https://policie.gov.cz/kyberkriminalita/podvodne-telefonaty",
      },
      { label: "Policie ČR: Nebuď bílým koněm", url: "https://policie.gov.cz/clanek/nebud-bilym-konem.aspx" },
      {
        label: "ČNB: podvodné investiční nabídky",
        url: "https://www.cnb.cz/cs/cnb-news/aktuality/Pozor-na-podvodne-investicni-nabidky-Overujte-si-nejen-licenci-ale-i-identitu-poskytovatele-00001",
      },
    ],
  },
] as const satisfies readonly Lesson[];

export type LessonSlug = (typeof LEKCE)[number]["slug"];
export const lekce = (slug: LessonSlug) => LEKCE.find((l) => l.slug === slug)!;
