import { ArrowRight, Check, Info, TriangleAlert } from "lucide-react";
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
  good: { Icon: Check, className: "border-primary", label: "Dobrá volba" },
  bad: { Icon: TriangleAlert, className: "border-error", label: "Tohle něco stálo" },
  neutral: { Icon: Info, className: "border-muted", label: "Co se stalo" },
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
                className="group flex min-h-16 w-full items-center justify-between gap-4 rounded-card border-[1.5px] border-ink bg-surface px-5 py-3 text-left transition-colors duration-150 hover:bg-ink hover:text-bg disabled:cursor-not-allowed disabled:border-border disabled:bg-bg disabled:text-muted"
              >
                <span>
                  <span className="block font-semibold">{c.label}</span>
                  <span className="block text-sm text-muted group-enabled:group-hover:text-border">
                    {c.blocked ?? c.hint}
                  </span>
                </span>
                {c.blocked === null && <ArrowRight aria-hidden strokeWidth={1.5} className="shrink-0" />}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div ref={result} tabIndex={-1} className="rise mt-6 outline-none">
          <Outcome tone={outcome.tone} choice={chosen.label} message={outcome.message} />
          <button type="button" className="btn btn-primary mt-6 w-full sm:w-auto" onClick={onNext}>
            {next}
          </button>
        </div>
      )}
    </Step>
  );
}

function Outcome(props: { tone: keyof typeof TONE; choice: string; message: string }) {
  const { Icon, className, label } = TONE[props.tone];
  return (
    <div className={`rounded-card border-2 bg-surface p-5 ${className}`}>
      <p className="flex items-center gap-2 font-semibold">
        <Icon aria-hidden strokeWidth={1.5} />
        {label}
      </p>
      <p className="mt-1 text-sm text-muted">Tvoje volba: {props.choice}</p>
      <p className="mt-3 max-w-prose">{props.message}</p>
    </div>
  );
}
