import { useState } from "react";
import type { Vec } from "../../../web/design/veci";
import { plocha } from "../../../web/design/veci";
import { Bar } from "../components/Bar";
import { Obrazek } from "../components/Obrazek";
import { classExists } from "../lib/api";
import { hasBackend } from "../lib/config";
import { loadClass, saveClass, type SavedGame } from "../lib/storage";

interface Props {
  saved: SavedGame | null;
  onContinue: () => void;
  onMode: (mode: SavedGame["mode"]) => void;
}

const MODES: { mode: SavedGame["mode"]; vec: Vec; title: string; text: string; time: string }[] = [
  {
    mode: "standard",
    vec: "spolubydleni",
    title: "Je mi 15 a víc",
    text: "Práce, nebo vysoká? Deset let řešíš výplatu, nájem, dluhy a investice.",
    time: "Standard, asi čtvrt hodiny",
  },
  {
    mode: "junior",
    vec: "prasatko",
    title: "Jsem ještě na základce",
    text: "Kapesné, letní brigáda a rok na to našetřit si na velkou věc.",
    time: "Junior, jeden školní rok",
  },
];

/** Co všechno se ve hře může stát. Žádná dvě sousední políčka nemají stejnou barvu. */
const ZED: Vec[] = [
  "mobil",
  "hacek",
  "draha",
  "influencer",
  "auto",
  "dovolena",
  "ruceni",
  "balik",
  "papiry",
  "stehovani",
  "konfety",
  "hodiny",
];

export function Home({ saved, onContinue, onMode }: Props) {
  return (
    <div className="on-brand grid min-h-dvh bg-brand text-onbrand lg:grid-cols-[7fr_5fr]">
      <div className="flex flex-col px-4 pt-3 sm:px-8 lg:px-12">
        <header>
          <Bar>
            <a href="/" className="link inline-flex min-h-11 items-center font-bold">
              Web I4F
            </a>
          </Bar>
        </header>
        <main className="flex flex-1 flex-col pb-6 pt-5 lg:justify-center">
          <h1 className="text-[clamp(4.5rem,23vw,9rem)] !leading-[0.86] lg:text-[clamp(6rem,11vw,11rem)]">
            Prvních 10&nbsp;let
          </h1>
          <p className="mt-4 max-w-xl text-xl leading-snug sm:text-2xl sm:leading-snug">
            Každé kolo rozdělíš výplatu a pak se něco stane. Na konci uvidíš, kolik ti zůstalo a co tě stálo
            nejvíc.
          </p>

          {saved && (
            <button type="button" className="btn btn-main mt-6 self-start" onClick={onContinue}>
              Pokračovat v rozehrané hře
            </button>
          )}

          <h2 className="sr-only">Vyber si režim</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {MODES.map((m) => (
              <li key={m.mode} className="flex">
                <button
                  type="button"
                  onClick={() => onMode(m.mode)}
                  className={`group flex w-full flex-col overflow-hidden rounded-lg text-left ${plocha(m.vec)}`}
                >
                  <span className="block aspect-[2/1] w-full overflow-hidden">
                    <Obrazek
                      vec={m.vec}
                      sizes="(min-width: 640px) 30vw, 100vw"
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex grow flex-col p-5 pt-3">
                    <span className="tight block text-[2rem] leading-none">{m.title}</span>
                    <span className="mt-2 block leading-snug">{m.text}</span>
                    <span className="mt-auto block pt-3 font-bold">{m.time}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          {hasBackend && <ClassForm />}

          <footer className="small mt-8 space-y-2">
            <p>
              Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy z
              minulosti nezaručují výnosy v budoucnu.
            </p>
            <p className="flex flex-wrap gap-x-6">
              {hasBackend && <FooterLink href="#/ucitel">Pro učitele</FooterLink>}
              {hasBackend && <FooterLink href="#/liga">Liga tříd</FooterLink>}
              <FooterLink href="/nauc-se">Lekce</FooterLink>
              <FooterLink href="/ochrana-osobnich-udaju">Ochrana osobních údajů</FooterLink>
            </p>
          </footer>
        </main>
      </div>
      <div aria-hidden className="grid grid-cols-3 lg:auto-rows-fr lg:grid-cols-2">
        {ZED.map((v) => (
          <span key={v} className="relative block aspect-[3/2] overflow-hidden lg:aspect-auto">
            <Obrazek vec={v} sizes="(min-width: 1024px) 21vw, 33vw" className="absolute inset-0" />
          </span>
        ))}
      </div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center link">
      {children}
    </a>
  );
}

function ClassForm() {
  const [joined, setJoined] = useState(loadClass);
  const [code, setCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (joined)
    return (
      <p className="mt-6">
        Hraješ za třídu <strong>{joined.code}</strong> jako {joined.nickname}.{" "}
        <button
          type="button"
          className="min-h-11 link"
          onClick={() => {
            saveClass(null);
            setJoined(null);
          }}
        >
          Odejít ze třídy
        </button>
      </p>
    );

  async function join() {
    const clean = code.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(clean)) return setError("Kód třídy má 6 písmen a číslic.");
    if (nickname.trim().length < 2) return setError("Přezdívka potřebuje aspoň 2 znaky.");
    setBusy(true);
    setError(null);
    try {
      if (!(await classExists(clean))) return setError("Tenhle kód neznáme. Zkontroluj ho na tabuli.");
      const info = { code: clean, nickname: nickname.trim() };
      saveClass(info);
      setJoined(info);
    } catch {
      setError("Kód se nepodařilo ověřit. Zkontroluj připojení a zkus to znovu.");
    } finally {
      setBusy(false);
    }
  }

  const field = "mt-1 h-12 w-full rounded-lg border border-muted bg-paper px-3 text-base text-ink";
  return (
    <details className="mt-6">
      <summary className="flex min-h-11 cursor-pointer items-center font-bold link">Mám kód třídy</summary>
      <form
        noValidate
        className="mt-3 grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          void join();
        }}
      >
        <label className="font-bold">
          Kód třídy
          <input
            className={`${field} uppercase tracking-widest`}
            value={code}
            maxLength={6}
            autoComplete="off"
            onChange={(e) => setCode(e.target.value)}
          />
        </label>
        <label className="font-bold">
          Přezdívka (ne celé jméno)
          <input
            className={field}
            value={nickname}
            maxLength={20}
            autoComplete="off"
            onChange={(e) => setNickname(e.target.value)}
          />
        </label>
        <p role="alert" className="empty:hidden sm:col-span-2">
          {error}
        </p>
        <button type="submit" disabled={busy} className="btn btn-line sm:justify-self-start">
          Připojit se ke třídě
        </button>
      </form>
    </details>
  );
}
