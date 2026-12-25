import { useEffect, useRef, useState } from "react";
import { EVENTS, newGame, rngFor, type EventId } from "../../../minihra/engine/index.ts";
import { UDALOST } from "../../../minihra/src/lib/obrazky";
import { Pruh } from "./Obrazek";

const SAMPLE: EventId[] = ["ruceni", "mobil", "sms", "pujcka"];

/** Ukázka ze hry přes celou šířku: skutečné události, volby i vysvětlení z herního enginu. */
export function TryEvent() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const answer = useRef<HTMLParagraphElement>(null);
  const event = EVENTS[SAMPLE[index]];
  const game = { ...newGame({ seed: 1, career: "prace", housing: "spolubydleni" }), reserve: 40_000 };
  const choice = event.choices.find((c) => c.id === picked);
  const outcome = choice?.apply(game, rngFor(index, event.id));

  useEffect(() => {
    if (picked) answer.current?.focus({ preventScroll: true });
  }, [picked]);

  return (
    <Pruh vec={UDALOST[event.id]} className="[&>div]:lg:min-h-[36rem]">
      <div className="max-w-xl">
        <h3 className="huge text-[clamp(2.9rem,5vw,4.75rem)] uppercase !leading-[0.95]">{event.title}</h3>
        <p className="lead mt-3">{event.text(game)}</p>
        <ul className="mt-6 space-y-2.5">
          {event.choices.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={c.id === picked}
                onClick={() => setPicked(c.id)}
                className="w-full rounded-lg bg-paper px-5 py-3 text-left text-ink transition-colors duration-150 hover:bg-mark aria-pressed:bg-mark aria-pressed:ring-4 aria-pressed:ring-spark"
              >
                <span className="tight block text-2xl leading-tight">{c.label}</span>
                <span className="block leading-snug">{c.hint}</span>
              </button>
            </li>
          ))}
        </ul>
        {outcome && (
          <div className="mt-6">
            <p ref={answer} tabIndex={-1} className="lead font-bold outline-none">
              {outcome.message}
            </p>
            <button
              type="button"
              className="btn btn-main mt-5"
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
    </Pruh>
  );
}
