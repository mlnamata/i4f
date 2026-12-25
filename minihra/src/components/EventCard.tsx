import { useEffect, useRef } from "react";
import type { Vec } from "../../../web/design/veci";
import { dopadlo } from "../lib/obrazky";
import { Split, Step } from "./Screen";

export interface ChoiceView {
  id: string;
  label: string;
  hint: string;
  blocked: string | null;
}

interface Props {
  vec: Vec;
  /** Pořadí kola, podle něj se střídají obrázky výsledků */
  round: number;
  title: string;
  text: string;
  choices: ChoiceView[];
  outcome: { choice: string; message: string; tone: "good" | "bad" | "neutral" } | null;
  next: string;
  onChoose: (id: string) => void;
  onNext: () => void;
}

const TITLE = { good: "Vyšlo to", bad: "Tohle něco stálo", neutral: "Co se stalo" };

/** Událost přes celou obrazovku. Po volbě se obrázek i barva změní podle toho, jak to dopadlo. */
export function EventCard(props: Props) {
  const { vec, round, title, text, choices, outcome, next, onChoose, onNext } = props;
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!outcome) return;
    result.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [outcome]);
  const chosen = choices.find((c) => c.id === outcome?.choice);

  if (outcome && chosen)
    return (
      <Split vec={dopadlo(outcome.tone, round, vec)}>
        <section ref={result} tabIndex={-1} className="outline-none">
          <h1 className="text-[clamp(3rem,8vw,5.5rem)]">{TITLE[outcome.tone]}</h1>
          <p className="mt-4 text-xl leading-snug">{outcome.message}</p>
          <p className="mt-4">
            {title}: {chosen.label}
          </p>
          <button type="button" className="btn btn-main mt-7 w-full sm:w-auto" onClick={onNext}>
            {next}
          </button>
        </section>
      </Split>
    );

  return (
    <Split vec={vec}>
      <Step title={title}>
        <p className="mt-3 text-lg leading-snug sm:text-xl">{text}</p>
        <ul className="mt-6 space-y-2.5">
          {choices.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                disabled={c.blocked !== null}
                onClick={() => onChoose(c.id)}
                className="group w-full rounded-lg bg-paper px-5 py-3.5 text-left text-ink transition-colors duration-150 hover:bg-mark disabled:cursor-not-allowed disabled:bg-border"
              >
                <span className="tight block text-2xl leading-tight">{c.label}</span>
                <span className="block leading-snug">{c.blocked ?? c.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </Step>
    </Split>
  );
}
