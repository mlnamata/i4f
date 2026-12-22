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
      <h2
        ref={heading}
        tabIndex={-1}
        className="text-[1.75rem] font-extrabold leading-tight outline-none sm:text-4xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Page({ header, children }: { header: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="on-dark bg-ink text-bg">
        <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6">{header}</div>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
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
          className={`h-1.5 flex-1 rounded-full ${i < now - 1 ? "bg-bg" : i === now - 1 ? "bg-lime" : "bg-muted"}`}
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
          <dt className="text-sm text-border">{i.label}</dt>
          <dd className={`tnum font-display text-lg font-bold ${i.alert ? "underline decoration-2 underline-offset-4" : ""}`}>
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
