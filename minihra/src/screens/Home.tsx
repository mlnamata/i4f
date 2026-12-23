import { useState } from "react";
import { Bar } from "../components/Bar";
import { classExists } from "../lib/api";
import { hasBackend } from "../lib/config";
import { loadClass, saveClass, type SavedGame } from "../lib/storage";

interface Props {
  saved: SavedGame | null;
  onContinue: () => void;
  onMode: (mode: SavedGame["mode"]) => void;
}

const MODES = [
  {
    mode: "standard" as const,
    title: "Je mi 15 a víc",
    text: "Vybereš si práci nebo vysokou a deset let řešíš výplatu, nájem, dluhy a investice.",
    time: "Standard, asi čtvrt hodiny",
    className: "bg-yellow hover:bg-paper",
  },
  {
    mode: "junior" as const,
    title: "Jsem ještě na základce",
    text: "Máš kapesné, v létě brigádu a rok na to našetřit si na velkou věc.",
    time: "Junior, jeden školní rok",
    className: "bg-pink hover:bg-paper",
  },
];

export function Home({ saved, onContinue, onMode }: Props) {
  return (
    <div className="on-green flex min-h-dvh flex-col bg-green text-paper">
      <header className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-6">
        <Bar>
          <a href="/" className="link inline-flex min-h-11 items-center">
            Web I4F
          </a>
        </Bar>
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
        <h1 className="text-[clamp(4rem,24vw,11rem)]">
          Prvních <mark>10&nbsp;let</mark>
        </h1>
        <p className="mt-6 max-w-md text-xl leading-snug">
          Každé kolo rozdělíš výplatu a pak se něco stane. Na konci uvidíš, kolik ti zůstalo a co tě stálo
          nejvíc.
        </p>

        {saved && (
          <button type="button" className="btn btn-line mt-8 self-start" onClick={onContinue}>
            Pokračovat v rozehrané hře
          </button>
        )}

        <h2 className="sr-only">Vyber si režim</h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {MODES.map((m) => (
            <li key={m.mode} className="flex">
              <button
                type="button"
                onClick={() => onMode(m.mode)}
                className={`flex w-full flex-col rounded-lg p-5 text-left text-ink transition-colors duration-150 ${m.className}`}
              >
                <span className="tight text-[2rem] uppercase leading-none">{m.title}</span>
                <span className="mt-2 block leading-snug">{m.text}</span>
                <span className="mt-auto block pt-4 font-bold">{m.time}</span>
              </button>
            </li>
          ))}
        </ul>

        {hasBackend && <ClassForm />}

        <footer className="small mt-auto space-y-3 pt-12">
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

  const field = "mt-1 h-12 w-full rounded-lg border-2 border-ink bg-paper px-3 text-base text-ink";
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
