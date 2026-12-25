import type { ReactNode } from "react";
import type { LessonSlug } from "../../content/lekce";

const paper = "rounded-xl border border-border bg-paper text-ink";
const row = "flex justify-between gap-3 px-3 py-1.5";

/** Zmenšené doklady, podle kterých se lekce poznají. Jen ozdoba, čtečky je přeskočí. */
const COVERS: Record<LessonSlug, ReactNode> = {
  "vyplatni-paska": (
    <div className={`bars tnum ${paper}`}>
      <p className={`${row} tight text-xl`}>
        <span>Výplatní páska</span>
      </p>
      <p className={row}>
        <span>Hrubá mzda</span>
        <span>32 000</span>
      </p>
      <p className={row}>
        <span>Sociální</span>
        <span>−2 272</span>
      </p>
      <p className={row}>
        <span>Zdravotní</span>
        <span>−1 440</span>
      </p>
      <p className={row}>
        <span>Záloha na daň</span>
        <span>−2 230</span>
      </p>
      <p className={`${row} items-baseline`}>
        <span className="font-bold">Na účet</span>
        <span className="tight text-3xl leading-none">
          <mark>26 058</mark>
        </span>
      </p>
    </div>
  ),
  brigada: (
    <div className={`${paper} px-4 pb-5 pt-4`}>
      <p className="tight text-xl leading-none">Dohoda o provedení práce</p>
      <p className="mt-3 leading-snug">
        Odměna činí <mark>148,30 Kč za hodinu</mark> a je splatná měsíčně.
      </p>
      <p className="mt-2 leading-snug">Rozsah nejvýš 300 hodin ročně.</p>
      <div className="mt-7 flex gap-6">
        <span className="flex-1 border-t border-border pt-1">firma</span>
        <span className="relative flex-1 border-t border-border pt-1">
          <svg
            viewBox="0 0 100 40"
            className="absolute -top-9 left-0 h-10 w-full max-w-24 fill-none stroke-brandtext"
          >
            <path
              strokeWidth="3"
              strokeLinecap="round"
              d="M4 30C14 4 24 6 20 24s14 6 20-6 6 20 14 6 8 14 16 2 14 4 22-6"
            />
          </svg>
          ty
        </span>
      </div>
    </div>
  ),
  rozpocet: (
    <div className="grid gap-0.5 overflow-hidden rounded-xl">
      {[
        ["Nájem", "9 000", "bg-ink text-paper"],
        ["Jídlo a doprava", "8 000", "bg-ink text-paper"],
        ["Zábava", "3 500", "bg-fun"],
        ["Rezerva", "4 000", "bg-reserve text-paper"],
        ["Kolo", "1 500", "bg-invest"],
      ].map(([label, value, tone]) => (
        <div key={label} className={`tnum flex justify-between px-4 py-2.5 ${tone}`}>
          <span className="font-bold">{label}</span>
          <span>{value}</span>
        </div>
      ))}
    </div>
  ),
  pujcka: (
    <div className="rounded-xl bg-error p-4 text-paper">
      <p className="tight text-4xl leading-[0.95]">Peníze do 10 minut</p>
      <p className="mt-2 text-lg font-bold">5 000 Kč ihned na účet</p>
      <p className="mt-6 inline-block rounded bg-paper px-2 py-1 text-ink">
        RPSN <strong className="tight text-2xl">1 410 %</strong>
      </p>
    </div>
  ),
  sporeni: (
    <div className="rounded-xl bg-brand p-4 text-onbrand">
      <p className="text-lg font-bold leading-tight">Spořicí účet s úrokem až</p>
      <p className="tight text-[5.5rem] leading-[0.9] text-figure">
        5 %<sup className="text-5xl">*</sup>
      </p>
      <p className="mt-3 border-t border-onbrand/40 pt-2 leading-tight">
        * první tři měsíce, do 50 000 Kč, při pěti platbách kartou
      </p>
    </div>
  ),
  investovani: (
    <div className={`${paper} p-4`}>
      <svg viewBox="0 0 220 130" className="block w-full">
        <path d="M0 128H220" className="stroke-border" strokeWidth="2" />
        <path
          d="M2 116 24 108 40 112 62 88 80 92 98 62 116 104 134 92 152 70 172 58 190 30 218 10"
          className="fill-none stroke-invest"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="116" cy="104" r="11" className="fill-none stroke-error" strokeWidth="4" />
      </svg>
      <p className="tight mt-3 text-2xl leading-none">Co teď?</p>
    </div>
  ),
  podvody: (
    <div className="grid gap-2 rounded-2xl bg-ink p-3 pt-6">
      <p className="rounded-xl rounded-bl-none bg-paper px-3 py-2 leading-snug">
        Balík čeká. Doplaťte 29 Kč na{" "}
        <span className="text-error underline">ceskaposta.doplatek-29.info</span>
      </p>
      <p className="rounded-xl rounded-bl-none bg-paper px-3 py-2 leading-snug">
        Mami, mám nové číslo, pošli mi prosím 8 000
      </p>
      <p className="ml-10 rounded-xl rounded-br-none bg-spark px-3 py-2 leading-snug">
        Jak se jmenoval náš pes?
      </p>
    </div>
  ),
};

export function Cover({ slug }: { slug: LessonSlug }) {
  return <div className="text-[0.9375rem] leading-normal">{COVERS[slug]}</div>;
}
