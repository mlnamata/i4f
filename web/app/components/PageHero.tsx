import type { ReactNode } from "react";

/** Každá část projektu má barvu jedné bankovky. */
const TONES = {
  orange: "bg-orange text-ink",
  green: "on-green bg-green text-paper",
  pink: "bg-pink text-ink",
  ink: "on-dark bg-ink text-paper",
};

export function PageHero(props: {
  title: string;
  lead?: string;
  tone: keyof typeof TONES;
  children?: ReactNode;
}) {
  return (
    <section className={TONES[props.tone]}>
      <div className="wrap pb-12 pt-10 md:pb-16 md:pt-14">
        <h1 className="h1 max-w-5xl">{props.title}</h1>
        {(props.lead || props.children) && (
          <div className="mt-6 grid gap-8 md:mt-10 md:grid-cols-2 md:items-end">
            {props.lead && <p className="lead max-w-xl">{props.lead}</p>}
            {props.children && <div className="md:justify-self-end">{props.children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
