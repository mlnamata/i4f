import { CISLA } from "./cisla";
import type { LessonSlug } from "./lekce";

export interface Term {
  term: string;
  text: string;
  lesson?: LessonSlug;
}

export const TERMS: Term[] = [
  {
    term: "Akcie",
    text: "Kousek firmy, který si můžeš koupit. Vyděláváš, když firma roste.",
    lesson: "investovani",
  },
  {
    term: "Bílý kůň",
    text: "Člověk, přes jehož účet tečou ukradené peníze. Je to trestné.",
    lesson: "podvody",
  },
  { term: "Běžný účet", text: "Účet na každodenní placení. Úrok na něm bývá nula." },
  { term: "Čistá mzda", text: "To, co ti opravdu přijde na účet.", lesson: "vyplatni-paska" },
  {
    term: "Daňové přiznání",
    text: "Formulář, kterým se po konci roku přepočítá daň. Kdo měl brigády bez prohlášení, často díky němu dostane peníze zpátky.",
    lesson: "brigada",
  },
  {
    term: "Diverzifikace",
    text: "Rozložení peněz do víc věcí, aby tě nepoložil krach jedné z nich.",
    lesson: "investovani",
  },
  {
    term: "Dluhopis",
    text: "Půjčka, kterou dáváš státu nebo firmě. Taky se nemusí vrátit.",
    lesson: "investovani",
  },
  {
    term: "DPP",
    text: `Dohoda o provedení práce. Nejvýš ${CISLA.hodinyDpp} hodin ročně u jedné firmy, do 12 499 Kč měsíčně bez pojistného.`,
    lesson: "brigada",
  },
  {
    term: "DPČ",
    text: "Dohoda o pracovní činnosti. Pravidelná práce, v průměru nejvýš 20 hodin týdně.",
    lesson: "brigada",
  },
  {
    term: "ETF",
    text: "Fond, který se kupuje na burze jako akcie a drží stovky firem najednou.",
    lesson: "investovani",
  },
  {
    term: "Exekuce",
    text: "Vymáhání dluhu exekutorem. Může ti strhávat část výplaty nebo zabavit majetek.",
    lesson: "pujcka",
  },
  { term: "Fixace", text: "Doba, po kterou ti banka u hypotéky nezmění úrok." },
  {
    term: "Hrubá mzda",
    text: "Částka ve smlouvě, ještě před odečtením pojištění a daně.",
    lesson: "vyplatni-paska",
  },
  {
    term: "Hypotéka",
    text: "Úvěr na bydlení, za který ručíš nemovitostí. Když nesplácíš, můžeš o ni přijít.",
  },
  { term: "Inflace", text: "Růst cen. Za stejné peníze koupíš každý rok o něco míň.", lesson: "sporeni" },
  {
    term: "Jistina",
    text: "Částka, kterou sis opravdu půjčil nebo půjčila, bez úroků a poplatků.",
    lesson: "pujcka",
  },
  { term: "Kontokorent", text: "Povolené mínus na běžném účtu. Pohodlný a drahý dluh.", lesson: "pujcka" },
  {
    term: "Minimální mzda",
    text: `Nejmíň, co ti smí zaměstnavatel zaplatit. V roce ${CISLA.rok} je to 24 900 Kč měsíčně nebo 148,30 Kč na hodinu.`,
    lesson: "brigada",
  },
  {
    term: "Osobní bankrot",
    text: "Oddlužení přes soud. Několik let splácíš, co můžeš, a zbytek ti soud odpustí.",
    lesson: "pujcka",
  },
  {
    term: "Phishing",
    text: "Zpráva, která se tváří jako banka nebo pošta a chce z tebe dostat údaje.",
    lesson: "podvody",
  },
  {
    term: "Pojištění vkladů",
    text: "Když banka zkrachuje, dostaneš zpátky vklady až do 100 000 eur.",
    lesson: "sporeni",
  },
  {
    term: "Prohlášení poplatníka",
    text: "Papír, který podepíšeš u jednoho zaměstnavatele, aby ti mohl odečítat slevy na dani. Hovorově růžový papír.",
    lesson: "vyplatni-paska",
  },
  {
    term: "Rezerva",
    text: "Peníze na nečekané věci. Tři až šest měsíců nutných výdajů.",
    lesson: "rozpocet",
  },
  { term: "RPSN", text: "Kolik procent ročně tě půjčka stojí i se všemi poplatky.", lesson: "pujcka" },
  { term: "Ručitel", text: "Kdo se zaručí, platí dluh za druhého, když ten nesplácí.", lesson: "pujcka" },
  {
    term: "Sleva na poplatníka",
    text: "2 570 Kč měsíčně, o které zaplatíš na dani míň. Má na ni nárok každý.",
    lesson: "vyplatni-paska",
  },
  {
    term: "Složené úročení",
    text: "Úrok se počítá i z úroků, které přibyly dřív. Pomáhá úsporám i dluhům.",
    lesson: "investovani",
  },
  {
    term: "Spoofing",
    text: "Podvržené číslo volajícího. Na displeji je banka, volá podvodník.",
    lesson: "podvody",
  },
  { term: "Spořicí účet", text: "Účet s úrokem, ze kterého peníze vybereš, kdy chceš.", lesson: "sporeni" },
  {
    term: "Trvalý příkaz",
    text: "Platba, kterou banka posílá sama každý měsíc. Nejlepší způsob, jak spořit.",
    lesson: "rozpocet",
  },
];
