import { useEffect, useRef, useState } from "react";
import { EVENTS, newGame, rngFor, type EventId } from "../../../minihra/engine/index.ts";

const SAMPLE: EventId[] = ["ruceni", "mobil", "sms", "dane"];

/** Ukázka ze hry: skutečné události, volby i vysvětlení z herního enginu. */
export function TryEvent() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const answer = useRef<HTMLParagraphElement>(null);
  const event = EVENTS[SAMPLE[index]];
  const game = { ...newGame({ seed: 1, career: "prace", housing: "spolubydleni" }), reserve: 40_000 };
  const choice = event.choices.find((c) => c.id === picked);
  const outcome = choice?.apply(game, rngFor(index, event.id));

  useEffect(() => {
    if (picked) answer.current?.focus();
  }, [picked]);

  return (
    <div className="tear bg-paper p-5 text-ink md:p-8">
      <h2 className="h3">{event.title}</h2>
      <p className="mt-2">{event.text(game)}</p>
      <ul className="mt-5 space-y-2">
        {event.choices.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={c.id === picked}
              onClick={() => setPicked(c.id)}
              className="flex min-h-14 w-full flex-wrap items-baseline justify-between gap-x-4 rounded-lg border-2 border-ink px-4 py-3 text-left transition-colors duration-150 hover:bg-yellow aria-pressed:bg-ink aria-pressed:text-paper"
            >
              <span className="font-bold">{c.label}</span>
              <span className="small">{c.hint}</span>
            </button>
          </li>
        ))}
      </ul>
      {outcome && (
        <div className="mt-5">
          <p ref={answer} tabIndex={-1} className="lead outline-none">
            {outcome.message}
          </p>
          <button
            type="button"
            className="link mt-2 min-h-11 font-bold"
            onClick={() => {
              setPicked(null);
              setIndex((index + 1) % SAMPLE.length);
            }}
          >
            Další událost
          </button>
        </div>
      )}
    </div>
  );
}
