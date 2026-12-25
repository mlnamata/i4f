import type { ReactNode } from "react";
import { obrazek, plocha, type Vec } from "../../design/veci";

/** Snímek předmětu na plné barvě. Jen dokresluje text vedle, čtečky ho přeskočí. */
export function Obrazek({
  vec,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  first,
}: {
  vec: Vec;
  sizes?: string;
  className?: string;
  first?: boolean;
}) {
  return (
    <img
      {...obrazek(vec)}
      sizes={sizes}
      alt=""
      loading={first ? "eager" : "lazy"}
      {...(first && { fetchpriority: "high" })}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

/**
 * Pruh přes celou šířku: polovina obrázek, polovina text. Barva plochy navazuje na pozadí
 * snímku. S `flip` je obrázek vpravo.
 */
export function Pruh({
  vec,
  flip,
  first,
  id,
  className = "",
  children,
}: {
  vec: Vec;
  flip?: boolean;
  first?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${plocha(vec)} ${className}`}>
      <div className="grid lg:grid-cols-2">
        <div
          aria-hidden
          className={`relative aspect-[3/2] overflow-hidden lg:aspect-auto ${flip ? "lg:order-2" : ""}`}
        >
          <Obrazek vec={vec} first={first} className={`prolnout absolute inset-0 ${flip ? "zprava" : ""}`} />
        </div>
        <div
          className={`px-4 pb-14 pt-4 md:px-8 lg:flex lg:flex-col lg:justify-center lg:py-20 ${flip ? "lg:pl-[max(2rem,calc((100vw-1320px)/2+2rem))] lg:pr-12" : "lg:pl-12 lg:pr-[max(2rem,calc((100vw-1320px)/2+2rem))]"}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
