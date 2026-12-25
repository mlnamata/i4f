import { useEffect, useRef, type ReactNode } from "react";
import { plocha, type Vec } from "../../../web/design/veci";
import { Obrazek } from "./Obrazek";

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
    <section>
      <h1 ref={heading} tabIndex={-1} className="text-[clamp(3.1rem,7vw,5rem)] outline-none">
        {title}
      </h1>
      {children}
    </section>
  );
}

/** Obrazovka na celou výšku: nahoře stav hry, pod ním obsah. */
export function Shell({ header, children }: { header: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="on-dark bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-8">{header}</div>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}

const TONES = { plain: "bg-paper", vyplata: "bg-mark" };

/** Stránka s jedním sloupcem. */
export function Page(props: { header: ReactNode; tone?: keyof typeof TONES; children: ReactNode }) {
  return (
    <Shell header={props.header}>
      <div className={`flex-1 ${TONES[props.tone ?? "plain"]}`}>
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-10">{props.children}</div>
      </div>
    </Shell>
  );
}

/** Půlka obrazovky je obrázek, druhá půlka text. Plocha má barvu pozadí snímku. */
export function Split({ vec, children }: { vec: Vec; children: ReactNode }) {
  return (
    <div className={`grid flex-1 max-lg:grid-rows-[auto_1fr] lg:grid-cols-2 ${plocha(vec)}`}>
      <div aria-hidden className="relative aspect-[3/2] overflow-hidden xs:aspect-[16/9] lg:aspect-auto">
        <div key={vec} className="scena absolute inset-0">
          <Obrazek vec={vec} sizes="(min-width: 1024px) 66vw, 100vw" />
        </div>
      </div>
      <div className="flex flex-col px-4 pb-10 pt-2 lg:justify-center sm:px-8 lg:px-12 lg:py-12">
        <div className="w-full max-w-xl max-lg:mx-auto">{children}</div>
      </div>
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
          className={`h-2 flex-1 ${i < now - 1 ? "bg-paper" : i === now - 1 ? "bg-spark" : "bg-muted"}`}
        />
      ))}
    </div>
  );
}

export function Stats({ items }: { items: { label: string; value: string; alert?: boolean }[] }) {
  return (
    <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-4">
      {items.map((i) => (
        <div key={i.label} className="flex items-baseline justify-between gap-2 sm:block">
          <dt className="small whitespace-nowrap text-border [font-stretch:75%]">{i.label}</dt>
          <dd
            className={`tight tnum whitespace-nowrap text-xl leading-tight sm:text-3xl ${i.alert ? "text-spark" : ""}`}
          >
            {i.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
