import { useEffect, useRef } from "react";
import { Step } from "./Screen";

export interface ChoiceView {
  id: string;
  label: string;
  hint: string;
  blocked: string | null;
}

interface Props {
  title: string;
  text: string;
  choices: ChoiceView[];
  outcome: { choice: string; message: string; tone: "good" | "bad" | "neutral" } | null;
  next: string;
  onChoose: (id: string) => void;
  onNext: () => void;
}

const TONE = {
  good: { className: "on-green bg-green text-paper", label: "Vyšlo to" },
  bad: { className: "on-dark bg-error text-paper", label: "Tohle něco stálo" },
  neutral: { className: "on-dark bg-ink text-paper", label: "Co se stalo" },
};

export function EventCard({ title, text, choices, outcome, next, onChoose, onNext }: Props) {
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (outcome) result.current?.focus();
  }, [outcome]);
  const chosen = choices.find((c) => c.id === outcome?.choice);

  return (
    <Step title={title}>
      <p className="mt-3 max-w-prose text-lg">{text}</p>
      {!outcome || !chosen ? (
        <ul className="mt-6 space-y-3">
          {choices.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                disabled={c.blocked !== null}
                onClick={() => onChoose(c.id)}
                className="flex min-h-16 w-full flex-wrap items-baseline justify-between gap-x-4 rounded-lg border-2 border-ink bg-paper px-4 py-4 text-left transition-colors duration-150 hover:bg-yellow disabled:cursor-not-allowed disabled:border-muted disabled:bg-border disabled:text-ink"
              >
                <span className="text-lg font-bold">{c.label}</span>
                <span className="small">{c.blocked ?? c.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div ref={result} tabIndex={-1} className="rise mt-6 outline-none">
          <Outcome tone={outcome.tone} choice={chosen.label} message={outcome.message} />
          <button type="button" className="btn btn-main mt-6 w-full sm:w-auto" onClick={onNext}>
            {next}
          </button>
        </div>
      )}
    </Step>
  );
}

function Outcome(props: { tone: keyof typeof TONE; choice: string; message: string }) {
  const { className, label } = TONE[props.tone];
  return (
    <div className={`tear p-5 sm:p-7 ${className}`}>
      <p className="tight text-4xl uppercase leading-none">{label}</p>
      <p className="mt-3 max-w-prose text-xl leading-snug">{props.message}</p>
      <p className="small mt-3">Tvoje volba: {props.choice}</p>
    </div>
  );
}
