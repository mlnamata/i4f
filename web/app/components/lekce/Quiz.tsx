import { useEffect, useState } from "react";
import { plural } from "../../../../minihra/engine/format.ts";

export interface Question {
  q: string;
  options: string[];
  right: number;
  why: string;
}

/** Tři otázky na konec lekce. Vysvětlení se ukáže po každé odpovědi, správné i špatné. */
export function Quiz({ questions, onDone }: { questions: Question[]; onDone: () => void }) {
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const all = answers.every((a) => a !== null);
  const right = answers.filter((a, i) => a === questions[i].right).length;

  useEffect(() => {
    if (all) onDone();
  }, [all, onDone]);

  return (
    <div>
      <ol className="grid gap-10 lg:grid-cols-3 lg:gap-8">
        {questions.map((q, i) => {
          const picked = answers[i];
          return (
            <li key={q.q}>
              <fieldset>
                <legend className="tight text-3xl leading-tight">{q.q}</legend>
                <div className="mt-4 space-y-2">
                  {q.options.map((o, n) => {
                    const state =
                      picked === null
                        ? "border-onbrand hover:bg-paper hover:text-ink"
                        : n === q.right
                          ? "border-accent bg-accent text-ink cursor-default"
                          : n === picked
                            ? "border-onbrand line-through decoration-2 cursor-default"
                            : "border-onbrand/40 cursor-default";
                    return (
                      <button
                        key={o}
                        type="button"
                        // Zakázané tlačítko by ztratilo fokus klávesnice, proto jen aria-disabled.
                        aria-disabled={picked !== null}
                        onClick={() => {
                          if (picked === null) setAnswers(answers.map((a, k) => (k === i ? n : a)));
                        }}
                        className={`block min-h-12 w-full rounded-lg border-[3px] px-4 py-3 text-left text-lg font-semibold leading-snug transition-colors duration-150 ${state}`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <p aria-live="polite" className="mt-3">
                {picked !== null && (
                  <>
                    <strong>{picked === q.right ? "Přesně tak." : "Tentokrát ne."}</strong> {q.why}
                  </>
                )}
              </p>
            </li>
          );
        })}
      </ol>
      {all && (
        <p role="status" className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="stamp text-onbrand">Hotovo</span>
          <span className="lead">
            {right === questions.length
              ? "Všechno správně."
              : `Správně ${plural(right, "odpověď", "odpovědi", "odpovědí")} ze tří. Vysvětlení máš u každé otázky.`}
          </span>
          <button
            type="button"
            className="link min-h-11 font-bold"
            onClick={() => setAnswers(questions.map(() => null))}
          >
            Zkusit znovu
          </button>
        </p>
      )}
    </div>
  );
}
