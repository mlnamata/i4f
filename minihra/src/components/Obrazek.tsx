import { obrazek, type Vec } from "../../../web/design/veci";

/**
 * Snímek předmětu. Co je na něm, vždycky říká i text vedle, proto ho čtečky přeskočí.
 * `sizes` je šířka na stránce, podle ní prohlížeč vybere velikost souboru.
 */
export function Obrazek({
  vec,
  sizes = "50vw",
  className = "",
}: {
  vec: Vec;
  sizes?: string;
  className?: string;
}) {
  return <img {...obrazek(vec)} sizes={sizes} alt="" className={`h-full w-full object-cover ${className}`} />;
}
