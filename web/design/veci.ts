// Obrázky předmětů na plných barvách. Používá je web, hra i tiskoviny.
// Ke každému patří barva pozadí, aby plocha kolem navázala na snímek.
const files = import.meta.glob<string>("./veci/*.webp", { eager: true, query: "?url", import: "default" });
const url = (file: string) => files[`./veci/${file}.webp`];

export type Tone = "oranzova" | "ruzova" | "zelena" | "modra";

export const VECI = {
  auto: "ruzova",
  balik: "zelena",
  batoh: "oranzova",
  darek: "ruzova",
  destnik: "zelena",
  dira: "ruzova",
  doma: "ruzova",
  dovolena: "oranzova",
  draha: "modra",
  hacek: "oranzova",
  hodiny: "zelena",
  influencer: "zelena",
  kelimky: "ruzova",
  kolo: "modra",
  konfety: "modra",
  kytka: "oranzova",
  lavice: "modra",
  lupa: "zelena",
  mikina: "ruzova",
  mobil: "ruzova",
  najem: "oranzova",
  naplast: "zelena",
  ninja: "oranzova",
  nuzky: "zelena",
  obalky: "modra",
  ovladac: "modra",
  papiry: "ruzova",
  past: "zelena",
  penezenka: "oranzova",
  ponozka: "oranzova",
  prasatko: "zelena",
  prazdna: "modra",
  pujceni: "zelena",
  remeslo: "oranzova",
  rozbite: "modra",
  ruceni: "modra",
  schody: "modra",
  schranka: "ruzova",
  spolubydleni: "modra",
  stehovani: "oranzova",
  stul: "oranzova",
  tac: "ruzova",
  telefon: "ruzova",
  tiskarna: "modra",
  trezor: "zelena",
  ucet: "ruzova",
  uctenka: "oranzova",
  vysoka: "zelena",
} as const satisfies Record<string, Tone>;

export type Vec = keyof typeof VECI;

export const obrazek = (vec: Vec) => ({
  src: url(`${vec}-640`),
  srcSet: `${url(`${vec}-640`)} 640w, ${url(`${vec}-1248`)} 1248w`,
  width: 1248,
  height: 832,
});

export const OBALKY = {
  fun: url("obalka-ruzova"),
  reserve: url("obalka-zelena"),
  invest: url("obalka-oranzova"),
};

/** Plocha v barvě snímku i se správnou barvou písma, tlačítek a fokusu. */
export const PLOCHA: Record<Tone, string> = {
  oranzova: "on-brand bg-brand text-onbrand",
  ruzova: "on-pink bg-fun text-ink",
  zelena: "on-dark bg-reserve text-paper",
  modra: "on-dark bg-ink text-paper",
};
export const plocha = (vec: Vec) => PLOCHA[VECI[vec]];
