import type { Career, EventId, Goal, Housing, JuniorEventId, SavingPlace } from "../../engine/index.ts";
import type { Vec } from "../../../web/design/veci";

/** Obrázek ke každé události. Když přibude událost bez obrázku, neprojde kontrola typů. */
export const UDALOST: Record<EventId, Vec> = {
  mobil: "mobil",
  pujcka: "hacek",
  krypto: "influencer",
  propad: "draha",
  prace: "stehovani",
  dane: "papiry",
  ruceni: "ruceni",
  penzijko: "hodiny",
  sms: "balik",
  oprava: "auto",
  dovolena: "dovolena",
  bonus: "konfety",
};
export const JUNIOR_UDALOST: Record<JuniorEventId, Vec> = {
  nakup: "ovladac",
  penezenka: "penezenka",
  darek: "darek",
  vyhra: "past",
  kamarad: "pujceni",
  mikina: "mikina",
};

/** Jak rozhodnutí dopadlo. Kola se střídají, aby se obrázek hned neopakoval. */
const DOPADLO: Record<"good" | "bad", Vec[]> = {
  good: ["trezor", "kytka", "destnik", "prasatko"],
  bad: ["rozbite", "dira", "prazdna", "kelimky"],
};
export const dopadlo = (tone: "good" | "bad" | "neutral", kolo: number, udalost: Vec): Vec =>
  tone === "neutral" ? udalost : DOPADLO[tone][kolo % DOPADLO[tone].length];

export const CESTA: Record<Career, Vec> = { prace: "remeslo", vs: "vysoka" };
export const BYDLENI: Record<Housing, Vec> = { rodice: "doma", spolubydleni: "spolubydleni", najem: "najem" };
export const CIL: Record<Goal, Vec> = { kolo: "kolo", mobil: "ucet", vylet: "batoh" };
export const KAM: Record<SavingPlace, Vec> = { ucet: "trezor", prasatko: "prasatko" };

/** Obrázek k výslednému hodnocení, stejné hranice jako rating() v pravidlech hry. */
export const vysledek = (score: number): Vec =>
  score >= 85 ? "ninja" : score >= 70 ? "schody" : score >= 50 ? "kelimky" : "naplast";
