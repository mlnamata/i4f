import { useState } from "react";

const QUESTIONS = [
  "Kolik vám platili v osmnácti?",
  "Jaká byla vaše nejdražší chyba s penězi?",
  "Berete radši lidi s titulem, nebo s praxí?",
  "Co mám umět, abyste mě vzali na stáž?",
  "Kam ukládáte svoje vlastní peníze?",
  "Co ve vaší práci nikdo nečeká?",
];
/** Místa kolem stolu v procentech plochy. Sedmá židle nahoře patří hostovi. */
const SEATS = [
  [84, 26],
  [94, 58],
  [70, 88],
  [30, 88],
  [6, 58],
  [16, 26],
];

/** Stůl speed-mentoringu shora: klepnutím na studenta padne otázka. */
export function AskTable() {
  const [active, setActive] = useState(1);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div className="absolute inset-[17%] rounded-full border border-border bg-paper" />
      <div className="absolute left-1/2 top-[6%] flex h-[21%] w-[21%] -translate-x-1/2 flex-col items-center justify-center rounded-full bg-ink text-center font-semibold leading-tight text-paper">
        host
      </div>
      <p
        aria-live="polite"
        className="tight absolute inset-[26%] flex items-center justify-center pt-[6%] text-center text-xl leading-snug text-ink sm:text-[1.75rem]"
      >
        {QUESTIONS[active]}
      </p>
      {SEATS.map(([x, y], i) => (
        <button
          key={i}
          type="button"
          aria-label={`Otázka ${i + 1}`}
          aria-pressed={i === active}
          onClick={() => setActive(i)}
          style={{ left: `${x}%`, top: `${y}%` }}
          className="absolute h-[16%] w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-muted bg-paper text-xl font-semibold text-ink transition-colors duration-150 hover:bg-mist aria-pressed:border-accent aria-pressed:bg-accent"
        >
          ?
        </button>
      ))}
    </div>
  );
}
