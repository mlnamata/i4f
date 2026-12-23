import type { ReactNode } from "react";

/** Účtenka z pokladny. Používá ji stránka 404 a další stavy. */
export function Receipt({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <div className="tear mx-auto w-full max-w-md bg-paper px-6 pt-7 text-ink sm:px-8">
      <p className="tight text-center text-4xl uppercase leading-none">{title}</p>
      <p className="mt-1 text-center">{note}</p>
      <div className="mt-5 border-t-2 border-dashed border-ink pt-4">{children}</div>
    </div>
  );
}

/** Řádek účtenky, `strong` je součet pod čarou. */
export function ReceiptRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div
      className={`flex items-baseline justify-between gap-4 py-1 ${strong ? "tight mt-3 border-t-2 border-dashed border-ink pt-3 text-3xl uppercase" : "text-lg"}`}
    >
      <dt>{label}</dt>
      <dd className="tnum whitespace-nowrap">{value}</dd>
    </div>
  );
}

/** Čárový kód vykreslený z textu, jen ozdoba. */
export function Barcode({ value }: { value: string }) {
  const bars = [...value].flatMap((c) => {
    const n = c.charCodeAt(0);
    return [(n % 3) + 1, ((n >> 1) % 3) + 1, ((n >> 2) % 3) + 1, ((n >> 3) % 2) + 1];
  });
  let x = 0;
  const shapes = bars.map((w, i) => {
    const at = x;
    x += w;
    return i % 2 === 0 ? <rect key={i} x={at} width={w} height={20} /> : null;
  });
  return (
    <div aria-hidden className="mt-6 text-center">
      <svg viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" className="mx-auto h-14 w-56 fill-ink">
        {shapes}
      </svg>
      <p className="tnum mt-1 tracking-[0.3em]">{value}</p>
    </div>
  );
}
