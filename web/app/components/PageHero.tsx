import type { ReactNode } from "react";
import type { Vec } from "../../design/veci";
import type { FotoName } from "../content/foto";
import { Pruh } from "./Obrazek";
import { Photo } from "./Photo";

/** Hlavička stránky: obří nadpis a vedle něj, nebo pod ním, obrázek přes celou plochu. */
export function PageHero(props: {
  title: ReactNode;
  lead?: ReactNode;
  vec?: Vec;
  photo?: FotoName;
  caption?: string;
  children?: ReactNode;
}) {
  const text = (
    <>
      <h1 className="h1">{props.title}</h1>
      {props.lead && <p className="lead mt-5 max-w-xl">{props.lead}</p>}
      {props.children && (
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">{props.children}</div>
      )}
    </>
  );
  if (props.vec)
    return (
      <Pruh vec={props.vec} flip first className="hlava">
        {text}
      </Pruh>
    );
  return (
    <section className="on-brand bg-brand text-onbrand">
      <div className="wrap grid gap-x-16 gap-y-5 pb-10 pt-10 md:pt-14 lg:grid-cols-[7fr_5fr] lg:items-end">
        <h1 className="h1">{props.title}</h1>
        <div>
          {props.lead && <p className="lead max-w-xl">{props.lead}</p>}
          {props.children && (
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">{props.children}</div>
          )}
        </div>
      </div>
      <Photo
        name={props.photo!}
        first
        sizes="100vw"
        className="aspect-[4/3] max-h-[38rem] sm:aspect-[2/1] lg:aspect-[21/9]"
      />
      {props.caption && <p className="wrap small py-3">{props.caption}</p>}
    </section>
  );
}
