import { useState } from "react";
import { Logo } from "../components/Logo";
import { classExists } from "../lib/api";
import { hasBackend, WEB_URL } from "../lib/config";
import { loadClass, saveClass, type SavedGame } from "../lib/storage";

interface Props {
  saved: SavedGame | null;
  onContinue: () => void;
  onMode: (mode: SavedGame["mode"]) => void;
}

const MODES = [
  {
    mode: "standard" as const,
    title: "Standard",
    who: "Střední a vysoká škola",
    text: "Je ti osmnáct. Deset let řešíš výplatu, nájem, dluhy a investice.",
    className: "bg-orange text-ink",
  },
  {
    mode: "junior" as const,
    title: "Junior",
    who: "Devátá třída",
    text: "Máš kapesné, v létě brigádu a rok na to našetřit si na velkou věc.",
    className: "bg-paper text-ink",
  },
];

export function Home({ saved, onContinue, onMode }: Props) {
  return (
    <div className="on-green flex min-h-dvh flex-col bg-green text-paper">
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-6 sm:px-6">
        <Logo />
        <h1 className="mt-10 text-[clamp(4.5rem,24vw,10.5rem)] leading-[0.85] sm:mt-14">
          Prvních
          <br />
          10&nbsp;let
        </h1>
        <p className="mt-6 max-w-md text-xl leading-snug">
          Každý rok rozdělíš výplatu a pak se něco stane. Na konci uvidíš, kolik ti zůstalo a co tě
          stálo nejvíc.
        </p>

        {saved && (
          <button type="button" className="btn btn-line mt-8 self-start" onClick={onContinue}>
            Pokračovat v rozehrané hře
          </button>
        )}

        <h2 className="sr-only">Režim hry</h2>
        <ul className="mt-8 space-y-2">
          {MODES.map((m) => (
            <li key={m.mode}>
              <button
                type="button"
                onClick={() => onMode(m.mode)}
                className={`w-full rounded p-5 text-left transition-colors duration-150 hover:bg-ink hover:text-paper ${m.className}`}
              >
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="tight text-3xl leading-tight">{m.title}</span>
                  <span className="font-bold">{m.who}</span>
                </span>
                <span className="mt-1 block">{m.text}</span>
              </button>
            </li>
          ))}
        </ul>

        {hasBackend && <ClassForm />}

        <footer className="mt-auto space-y-3 pt-12 small">
          <p>
            Hra používá fiktivní produkty a zjednodušený model. Nejde o investiční doporučení. Výnosy
            z minulosti nezaručují výnosy v budoucnu.
          </p>
          <p className="flex flex-wrap gap-x-6">
            {hasBackend && <FooterLink href="#/ucitel">Pro učitele</FooterLink>}
            {hasBackend && <FooterLink href="#/liga">Liga tříd</FooterLink>}
            {WEB_URL && <FooterLink href={WEB_URL}>Web Invest4Future</FooterLink>}
            {WEB_URL && (
              <FooterLink href={`${WEB_URL}/ochrana-osobnich-udaju`}>Ochrana osobních údajů</FooterLink>
            )}
          </p>
        </footer>
      </main>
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

  const field =
    "mt-1 h-12 w-full rounded border-2 border-ink bg-paper px-3 text-base text-ink";
  return (
    <details className="mt-6">
      <summary className="flex min-h-11 cursor-pointer items-center font-bold link">
        Mám kód třídy
      </summary>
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
