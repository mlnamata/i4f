import type { ReactNode } from "react";
import { Link } from "react-router";
import { plocha, type Vec } from "../../design/veci";
import { Obrazek } from "./Obrazek";

const COLS = {
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

/** Řada políček od kraje ke kraji. Bez mezer a rámečků, dělí je jen barva. */
export function Zed({
  cols,
  ordered,
  children,
}: {
  cols: 2 | 3 | 4;
  ordered?: boolean;
  children: ReactNode;
}) {
  const List = ordered ? "ol" : "ul";
  return <List className={`grid ${COLS[cols]}`}>{children}</List>;
}

/** Políčko: obrázek, velký nadpis a krátký text. S `to` je celé odkaz. */
export function Dlazdice(props: {
  vec: Vec;
  title: ReactNode;
  to?: string;
  /** Kolik místa políčko zabere na širokém displeji, podle toho se vybere velikost obrázku. */
  cols?: 2 | 3 | 4;
  as?: "h2" | "h3" | "span";
  children?: ReactNode;
}) {
  const { vec, title, to, cols = 3, as: Heading = "h3", children } = props;
  const inner = (
    <>
      <span aria-hidden className="block aspect-[3/2] overflow-hidden">
        <Obrazek
          vec={vec}
          sizes={`(min-width: 1024px) ${Math.round(100 / cols)}vw, (min-width: 640px) 50vw, 100vw`}
          className={`dole ${to ? "transition-transform duration-300 group-hover:scale-105" : ""}`}
        />
      </span>
      <span
        className={`flex grow flex-col ${cols === 4 ? "px-4 pb-6 md:px-7 md:pb-9" : "px-4 pb-8 md:px-8 md:pb-10"} pt-1`}
      >
        <Heading
          className={`huge block uppercase !leading-[0.95] ${cols === 4 ? "text-[clamp(1.35rem,7vw,1.75rem)] sm:text-[2.6rem] " : "text-[2.75rem] md:text-[clamp(2.1rem,4.2vw,4.25rem)]"}`}
        >
          {title}
        </Heading>
        <span className={`mt-3 block max-w-md leading-snug ${cols === 4 ? "sm:text-lg" : "text-lg"}`}>
          {children}
        </span>
      </span>
    </>
  );
  const look = `group flex h-full flex-col ${plocha(vec)}`;
  return (
    <li>
      {to ? (
        <Link to={to} className={look}>
          {inner}
        </Link>
      ) : (
        <div className={look}>{inner}</div>
      )}
    </li>
  );
}
