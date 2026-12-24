import { useEffect, useRef, type ReactNode } from "react";

/**
 * Jeden krok hry. Po přechodu na další krok přesune fokus na nadpis, aby čtečka
 * i klávesnice začínaly nahoře.
 */
export function Step({ title, children }: { title: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);
  return (
    <section className="rise">
      <h1 ref={heading} tabIndex={-1} className="text-[2.1rem] outline-none sm:text-5xl">
        {title}
      </h1>
      {children}
    </section>
  );
}

/** Barva pozadí říká, v jaké části kola hráč je. */
const TONES = { plain: "bg-paper", event: "bg-mist" };

export function Page(props: { header: ReactNode; tone?: keyof typeof TONES; children: ReactNode }) {
  return (
    <div className={`flex min-h-dvh flex-col transition-colors duration-200 ${TONES[props.tone ?? "plain"]}`}>
      <header className="on-dark bg-ink text-paper">
        <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">{props.header}</div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{props.children}</main>
    </div>
  );
}

/** Průběh hry po jednotlivých kolech. */
export function Progress({ now, total, label }: { now: number; total: number; label: string }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={now}
      className="flex gap-1"
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 rounded-full ${i < now - 1 ? "bg-paper" : i === now - 1 ? "bg-yellow" : "bg-muted"}`}
        />
      ))}
    </div>
  );
}

export function Stats({ items }: { items: { label: string; value: string; alert?: boolean }[] }) {
  return (
    <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.label}>
          <dt className="small text-border">{i.label}</dt>
          <dd
            className={`tight tnum text-xl leading-tight sm:text-2xl ${i.alert ? "underline decoration-2 underline-offset-4" : ""}`}
          >
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
