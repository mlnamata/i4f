// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { STANDARD } from "./params.ts";
import type { Rng } from "./rng.ts";
import { SCENARIOS } from "./scenarios.ts";
import { kc, percent } from "./format.ts";
import { clampHappiness, pay, type GameState } from "./state.ts";

export const EVENT_IDS = [
  "mobil",
  "pujcka",
  "krypto",
  "propad",
  "prace",
  "dane",
  "ruceni",
  "penzijko",
  "sms",
  "oprava",
  "dovolena",
  "bonus",
] as const;
export type EventId = (typeof EVENT_IDS)[number];

export interface Outcome {
  state: GameState;
  /** Co se stalo a proč. Nejvýš dvě věty. */
  message: string;
  tone: "good" | "bad" | "neutral";
}

export interface Choice {
  id: string;
  label: string;
  /** Dopad volby, který hráč vidí předem. */
  hint: string;
  /** Důvod, proč volba není k dispozici. */
  blocked?: (s: GameState) => string | null;
  apply: (s: GameState, rng: Rng) => Outcome;
}

export interface GameEvent {
  id: EventId;
  title: string;
  text: (s: GameState) => string;
  choices: Choice[];
}

const mood = (s: GameState, delta: number): GameState => ({
  ...s,
  happiness: clampHappiness(s.happiness + delta),
});
const needsReserve = (amount: number) => (s: GameState) =>
  s.reserve < amount ? `V rezervě máš jen ${kc(s.reserve)}` : null;

/** Zaplacení události s vysvětlením, jestli rezerva stačila. */
function expense(s: GameState, amount: number, ok: string): Outcome {
  const missing = Math.max(0, amount - s.reserve);
  return {
    state: pay(s, amount),
    message:
      missing > 0
        ? `Rezerva nestačila, ${kc(missing)} jde do dluhu s úrokem ${percent(STANDARD.debtRate)} ročně. Přesně na tohle je rezerva.`
        : ok,
    tone: missing > 0 ? "bad" : "good",
  };
}

const crypto = (stake: number): Choice => ({
  id: `vsadit-${stake}`,
  label: `Vsadit ${kc(stake)}`,
  hint: "peníze jdou z rezervy",
  blocked: needsReserve(stake),
  apply: (s, rng) => {
    const roll = rng();
    const change = roll < 0.7 ? -0.8 : roll < 0.9 ? -0.3 : 1.5;
    const diff = Math.round(stake * change);
    return {
      state: { ...s, reserve: s.reserve + diff },
      message:
        diff < 0
          ? `Kurz spadl a z vkladu zmizelo ${kc(-diff)}. „Jistý zisk“ neexistuje a finfluencer dostal zaplaceno předem.`
          : `Tentokrát to vyšlo o ${kc(diff)}. V téhle hře to dopadne dobře jednou z deseti, devětkrát se prodělá.`,
      tone: diff < 0 ? "bad" : "neutral",
    };
  },
});

export const EVENTS: Record<EventId, GameEvent> = {
  mobil: {
    id: "mobil",
    title: "Rozbitý mobil",
    text: () => "Mobil letěl ze schodů a displej to nepřežil. Nový stojí 8 000 Kč.",
    choices: [
      {
        id: "zaplatit",
        label: "Koupit nový hned",
        hint: "8 000 Kč z rezervy",
        apply: (s) => expense(s, 8_000, "Zaplaceno z rezervy a tím to končí. Žádné splátky navíc."),
      },
      {
        id: "splatky",
        label: "Koupit na splátky",
        hint: "12 × 900 Kč, strhne se příští rok",
        apply: (s) => ({
          state: { ...s, installments: s.installments + 10_800 },
          message: "Zaplatíš 12 × 900 Kč, tedy 10 800 Kč. Za stejný mobil je to o 2 800 Kč víc než hotově.",
          tone: "bad",
        }),
      },
      {
        id: "nechat",
        label: "Používat ten rozbitý",
        hint: "spokojenost −5",
        apply: (s) => ({
          state: mood(s, -5),
          message: "Peníze zůstaly, prsty trpí. Někdy je počkat ta levnější možnost.",
          tone: "neutral",
        }),
      },
    ],
  },
  pujcka: {
    id: "pujcka",
    title: "Půjčka bez dokladů",
    text: () => "Reklama slibuje 20 000 Kč na dovolenou do deseti minut. Bez dokladů, bez otázek.",
    choices: [
      {
        id: "vzit",
        label: "Vzít si 20 000 Kč",
        hint: "spokojenost +10, RPSN 60 %",
        apply: (s) => ({
          state: mood({ ...s, loan: s.loan + 20_000 }, 10),
          message:
            "Dovolená byla fajn. Za rok ale místo 20 000 Kč dlužíš 32 000 Kč, to je RPSN 60 % v praxi.",
          tone: "bad",
        }),
      },
      {
        id: "odmitnout",
        label: "Odmítnout",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message:
            "Kdo půjčuje bez dokladů, počítá s tím, že na tobě vydělá. Dívej se vždycky na RPSN, ne na výši splátky.",
          tone: "good",
        }),
      },
    ],
  },
  krypto: {
    id: "krypto",
    title: "Tip od finfluencera",
    text: () =>
      "„Kámo, tahle kryptoměna udělá desetinásobek. Jistota.“ Video má milion zhlédnutí a odkaz v popisku.",
    choices: [
      {
        id: "ignorovat",
        label: "Přejet dál",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Kdo slibuje jistý zisk, většinou vydělává na tobě. Ověř si ho v seznamech ČNB.",
          tone: "good",
        }),
      },
      crypto(5_000),
      crypto(20_000),
    ],
  },
  propad: {
    id: "propad",
    title: "Propad trhu",
    text: (s) =>
      `ETF Svět 100 letos spadlo o ${percent(Math.abs(SCENARIOS[s.scenario][s.year]))}. Z tvých investic zbývá ${kc(s.etf)}. Zprávy křičí, že bude hůř.`,
    choices: [
      {
        id: "prodat",
        label: "Prodat všechno",
        hint: "investice se přesunou na spořicí účet",
        blocked: (s) => (s.etf <= 0 ? "Nemáš co prodat" : null),
        apply: (s) => ({
          state: { ...s, reserve: s.reserve + s.etf, etf: 0 },
          message: "Ztráta je teď skutečná. Až trh poroste, tyhle peníze už u toho nebudou.",
          tone: "bad",
        }),
      },
      {
        id: "drzet",
        label: "Nedělat nic",
        hint: "investice zůstávají",
        apply: (s) => ({
          state: s,
          message:
            s.etf > 0
              ? "Dokud neprodáš, je to jen číslo na obrazovce. U dlouhodobých investic se s propady počítá."
              : "Investice zatím nemáš, takže tě propad minul. Minou tě ale i dobré roky.",
          tone: s.etf > 0 ? "good" : "neutral",
        }),
      },
      {
        id: "prikoupit",
        label: "Přikoupit za 20 000 Kč",
        hint: "peníze jdou z rezervy",
        blocked: needsReserve(20_000),
        apply: (s) => ({
          state: { ...s, reserve: s.reserve - 20_000, etf: s.etf + 20_000 },
          message: "Kupuješ levněji než loni. Dává to smysl jen s penězi, které nebudeš pár let potřebovat.",
          tone: "good",
        }),
      },
    ],
  },
  prace: {
    id: "prace",
    title: "Lepší práce v jiném městě",
    text: () => "Nabízejí ti o pětinu vyšší příjem. Bydlení tam ale stojí o 4 000 Kč měsíčně víc.",
    choices: [
      {
        id: "vzit",
        label: "Vzít ji",
        hint: "od příštího roku příjem +20 %, bydlení +4 000 Kč",
        apply: (s) => ({
          state: {
            ...s,
            incomeFactor: s.incomeFactor * 1.2,
            extraHousing: s.extraHousing + 4_000 / (1 + STANDARD.inflation) ** (s.year + 1),
          },
          message:
            "Nový začátek od příštího roku. Porovnávej vždy, kolik ti zbyde, ne kolik je na výplatní pásce.",
          tone: "good",
        }),
      },
      {
        id: "zustat",
        label: "Zůstat",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Zůstáváš, kde to znáš. Vyšší příjem by se ale sčítal každý další rok.",
          tone: "neutral",
        }),
      },
    ],
  },
  dane: {
    id: "dane",
    title: "Daňové přiznání",
    text: () => "Loni to byly dvě dohody (DPP) a z obou se strhávala daň. Část můžeš dostat zpátky.",
    choices: [
      {
        id: "podat",
        label: "Podat přiznání",
        hint: "zabere jeden večer",
        apply: (s) => ({
          state: { ...s, reserve: s.reserve + 6_000 },
          message: "Přišla vratka 6 000 Kč. Přiznání se dá podat online a u brigád se často vyplatí.",
          tone: "good",
        }),
      },
      {
        id: "nepodat",
        label: "Vykašlat se na to",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Stát si nechal 6 000 Kč, které mohly být tvoje. Sám od sebe je nevrátí.",
          tone: "bad",
        }),
      },
    ],
  },
  ruceni: {
    id: "ruceni",
    title: "Kamarád potřebuje ručitele",
    text: () => "Bere si úvěr 50 000 Kč a banka chce ručitele. „Je to jen podpis,“ říká.",
    choices: [
      {
        id: "rucit",
        label: "Podepsat",
        hint: "když nezaplatí, platíš ty",
        apply: (s, rng) => {
          if (rng() < 0.3) {
            const out = expense(s, 50_000, "");
            return {
              ...out,
              message:
                "Kamarád přestal splácet a banka chce 50 000 Kč po tobě. Ručení znamená, že je to i tvůj dluh.",
              tone: "bad",
            };
          }
          return {
            state: s,
            message:
              "Kamarád všechno splatil. V téhle hře je ale třicetiprocentní šance, že to dopadne opačně.",
            tone: "neutral",
          };
        },
      },
      {
        id: "odmitnout",
        label: "Odmítnout",
        hint: "spokojenost −5",
        apply: (s) => ({
          state: mood(s, -5),
          message: "Chvíli je dusno. Ruč jen za částku, kterou klidně zaplatíš celou.",
          tone: "good",
        }),
      },
    ],
  },
  penzijko: {
    id: "penzijko",
    title: "Příspěvek na penzijko",
    text: () => "Zaměstnavatel ti každý měsíc přidá 1 000 Kč na penzijko, když tam dáš taky 1 000 Kč.",
    choices: [
      {
        id: "ano",
        label: "Přispívat",
        hint: "−12 000 Kč ročně, na penzijku +24 000 Kč",
        apply: (s) => {
          const own = STANDARD.pensionYearly;
          const paid = pay(s, own);
          return {
            state: { ...paid, hasPension: true, pension: paid.pension + own * 2 },
            message:
              "Zaměstnavatel zdvojnásobil každou korunu. Peníze jsou ale zamčené na dlouho, rezervu nenahradí.",
            tone: "good",
          };
        },
      },
      {
        id: "ne",
        label: "Nechat být",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Necháváš na stole 12 000 Kč ročně, které by přidal zaměstnavatel.",
          tone: "bad",
        }),
      },
    ],
  },
  sms: {
    id: "sms",
    title: "SMS o balíku",
    text: () => "„Váš balík čeká na doplatek 29 Kč. Zaplaťte zde.“ A pod tím odkaz.",
    choices: [
      {
        id: "kliknout",
        label: "Zaplatit 29 Kč",
        hint: "stačí zadat kartu",
        apply: (s) => ({
          state: pay(s, 15_000),
          message: "Stránka byla falešná a z účtu zmizelo 15 000 Kč. Kartu hned zablokuj a volej do banky.",
          tone: "bad",
        }),
      },
      {
        id: "smazat",
        label: "Smazat",
        hint: "nic se nemění",
        apply: (s) => ({
          state: s,
          message: "Správně. Dopravci ani banky nechtějí platbu kartou přes odkaz v SMS.",
          tone: "good",
        }),
      },
      {
        id: "overit",
        label: "Ověřit u dopravce",
        hint: "přes jeho web, ne přes odkaz",
        apply: (s) => ({
          state: s,
          message: "Dopravce o ničem neví, byl to podvod. Ověřit si to jinou cestou je nejlepší reflex.",
          tone: "good",
        }),
      },
    ],
  },
  oprava: {
    id: "oprava",
    title: "Nečekaný výdaj",
    text: () => "Auto odmítlo nastartovat. Oprava stojí 15 000 Kč a bez auta se do práce nedostaneš.",
    choices: [
      {
        id: "rezerva",
        label: "Zaplatit z rezervy",
        hint: "15 000 Kč, co chybí, jde do dluhu",
        apply: (s) =>
          expense(s, 15_000, "Nepříjemné, ale žádná tragédie. Přesně kvůli tomu rezerva existuje."),
      },
      {
        id: "dluh",
        label: "Půjčit si",
        hint: "15 000 Kč, úrok 25 % ročně",
        apply: (s) => ({
          state: { ...s, debt: s.debt + 15_000 },
          message:
            s.reserve >= 15_000
              ? "Půjčka stojí 25 % ročně a rezerva vydělává 3 %. Vyplatilo by se sáhnout do rezervy."
              : "Za rok to bude 18 750 Kč. Bez rezervy je každá porucha dražší.",
          tone: "bad",
        }),
      },
    ],
  },
  dovolena: {
    id: "dovolena",
    title: "Dovolená s přáteli",
    text: () => "Parta jede na dva týdny k moři. Tvůj podíl je 25 000 Kč.",
    choices: [
      {
        id: "jet",
        label: "Jet",
        hint: "25 000 Kč z rezervy, spokojenost +15",
        apply: (s) => {
          const out = expense(
            s,
            25_000,
            "Zážitek na celý život a zaplacený předem. Peníze jsou i pro radost.",
          );
          return { ...out, state: mood(out.state, 15) };
        },
      },
      {
        id: "nejet",
        label: "Zůstat doma",
        hint: "spokojenost −10",
        apply: (s) => ({
          state: mood(s, -10),
          message: "Peníze zůstaly, fotky lajkuješ z gauče. Šetřit na všem má taky svou cenu.",
          tone: "neutral",
        }),
      },
    ],
  },
  bonus: {
    id: "bonus",
    title: "Roční bonus",
    text: () => "Šéf je spokojený a posílá ti 20 000 Kč navíc.",
    choices: [
      {
        id: "utratit",
        label: "Utratit",
        hint: "spokojenost +5",
        apply: (s) => ({
          state: mood(s, 5),
          message: "Radost trvala týden. Kousek utratit je fajn, celé je to škoda.",
          tone: "neutral",
        }),
      },
      {
        id: "rezerva",
        label: "Dát do rezervy",
        hint: "+20 000 Kč na spořicí účet",
        apply: (s) => ({
          state: { ...s, reserve: s.reserve + 20_000 },
          message: "Rezerva poskočila. Dokud nemáš výdaje na 3 až 6 měsíců, je to dobrá první volba.",
          tone: "good",
        }),
      },
      {
        id: "investovat",
        label: "Investovat",
        hint: "+20 000 Kč do ETF Svět 100",
        apply: (s) => ({
          state: { ...s, etf: s.etf + 20_000 },
          message: "Peníze začaly pracovat. Čím dřív, tím víc let mají na růst.",
          tone: "good",
        }),
      },
    ],
  },
};
