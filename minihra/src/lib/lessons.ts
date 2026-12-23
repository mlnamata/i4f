import { lekce, type LessonSlug } from "../../../web/app/content/lekce";
import type { EventId } from "../../engine/index.ts";

/** Která lekce na webu vysvětluje, co se ve hře stalo. */
const LESSONS: Record<EventId, LessonSlug> = {
  mobil: "rozpocet",
  pujcka: "pujcka",
  krypto: "investovani",
  propad: "investovani",
  prace: "vyplatni-paska",
  dane: "brigada",
  ruceni: "pujcka",
  penzijko: "sporeni",
  sms: "podvody",
  oprava: "rozpocet",
  dovolena: "rozpocet",
  bonus: "sporeni",
};

export const lessonFor = (event: EventId | null) => lekce(event ? LESSONS[event] : "investovani");
