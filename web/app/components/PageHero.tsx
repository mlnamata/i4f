import type { ReactNode } from "react";
import type { FotoName } from "../content/foto";
import { Photo } from "./Photo";

/** Hlavička stránky: vlevo slib a jedna akce, vpravo fotka nebo předmět, o který na stránce jde. */
export function PageHero(props: {
  title: ReactNode;
  lead?: ReactNode;
  photo?: FotoName;
  caption?: string;
  art?: ReactNode;
  children?: ReactNode;
}) {
  const side = props.photo || props.art;
  return (
    <section className="border-b border-border bg-mist">
      <div
        className={`wrap grid gap-10 py-12 md:py-16 ${side ? "lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20" : "lg:py-24"}`}
      >
        <div>
          <h1 className="h1 max-w-4xl">{props.title}</h1>
          {props.lead && <p className="lead mt-5 max-w-xl text-muted">{props.lead}</p>}
          {props.children && (
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">{props.children}</div>
          )}
        </div>
        {props.photo ? (
          <Photo name={props.photo} caption={props.caption} className="aspect-[3/2]" first />
        ) : (
          props.art
        )}
      </div>
    </section>
  );
}
