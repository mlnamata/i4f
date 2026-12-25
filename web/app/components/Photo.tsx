import { FOTO, type FotoName } from "../content/foto";

const WIDE: FotoName[] = ["parta", "hodina", "kulaty"];

interface Props {
  name: FotoName;
  className?: string;
  /** Kolik místa fotka na stránce zabere, podle toho prohlížeč vybere velikost. */
  sizes?: string;
  /** Fotka v první obrazovce se načte přednostně. */
  first?: boolean;
  caption?: string;
}

export function Photo({
  name,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  first,
  caption,
}: Props) {
  const { alt, ratio } = FOTO[name];
  const image = (
    <img
      src={`/img/${name}-800.webp`}
      srcSet={`/img/${name}-800.webp 800w, /img/${name}-1600.webp 1600w${WIDE.includes(name) ? `, /img/${name}-2400.webp 2400w` : ""}`}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={(1600 * ratio[1]) / ratio[0]}
      loading={first ? "eager" : "lazy"}
      // React 18 zná tenhle atribut jen malými písmeny.
      {...(first && { fetchpriority: "high" })}
      className={`w-full bg-mark object-cover ${className}`}
    />
  );
  if (!caption) return image;
  return (
    <figure>
      {image}
      <figcaption className="small mt-2">{caption}</figcaption>
    </figure>
  );
}
