import type { Vec } from "../../design/veci";
import type { LessonSlug } from "../content/lekce";

/** Obrázek ke každé lekci. Pořadí barev je zvolené tak, aby v mřížce nesousedily dvě stejné. */
export const LEKCE_VEC: Record<LessonSlug, Vec> = {
  "vyplatni-paska": "nuzky",
  brigada: "tac",
  rozpocet: "obalky",
  pujcka: "hacek",
  sporeni: "ucet",
  investovani: "schody",
  podvody: "balik",
};
