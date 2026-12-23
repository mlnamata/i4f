import type { ReactNode } from "react";

export const TONES = {
  green: "on-green bg-green text-paper",
  yellow: "on-yellow bg-yellow text-ink",
  orange: "bg-orange text-ink",
  pink: "bg-pink text-ink",
  ink: "on-dark bg-ink text-paper",
  mist: "bg-mist text-ink",
};

/** Hlavička stránky: vlevo slib a jedna akce, vpravo předmět, o který na stránce jde. */
export function PageHero(props: {
  title: ReactNode;
  lead?: ReactNode;
  tone: keyof typeof TONES;
  art?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={`overflow-hidden ${TONES[props.tone]}`}>
      <div
        className={`wrap grid gap-12 py-12 md:py-20 ${props.art ? "lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-16" : ""}`}
      >
        <div>
          <h1 className="h1 max-w-5xl">{props.title}</h1>
          {props.lead && <p className="lead mt-6 max-w-xl md:mt-8">{props.lead}</p>}
          {props.children && (
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">{props.children}</div>
          )}
        </div>
        {props.art}
      </div>
    </section>
  );
}
