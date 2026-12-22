/** Návrh programu Summitu. Začátek a konec v minutách od půlnoci, ať jde délka bloku vykreslit v měřítku. */
const at = (h: number, m = 0) => h * 60 + m;

export const PROGRAM = [
  { from: at(9), to: at(9, 30), title: "Registrace a káva", short: "Registrace", detail: null },
  {
    from: at(9, 30),
    to: at(10),
    title: "Zahájení a keynote",
    short: "Keynote",
    detail: "Ředitel nebo majitel velké firmy: Co bych v 18 dělal s penězi jinak",
  },
  {
    from: at(10),
    to: at(11),
    title: "Panel: Jak investovat prvních 1 000 Kč",
    short: "Panel o první tisícovce",
    detail: "Banka, investiční fond a mladý podnikatel. Moderuje student.",
  },
  {
    from: at(11),
    to: at(12, 15),
    title: "Workshopy",
    short: "Workshopy",
    detail: "Investování, Podnikání, Kariéra ve financích a Junior zóna s minihrou",
  },
  {
    from: at(12, 15),
    to: at(13, 15),
    title: "Oběd a kariérní zóna",
    short: "Oběd a stánky",
    detail: "Stánky partnerů se stážemi a brigádami",
  },
  {
    from: at(13, 15),
    to: at(14, 30),
    title: "Speed-mentoring",
    short: "Speed-mentoring",
    detail: "U stolu jeden lídr a šest studentů, tři kola po 15 minutách",
    highlight: true,
  },
  {
    from: at(14, 30),
    to: at(15, 30),
    title: "Finále I4F Challenge",
    short: "Finále soutěže",
    detail: "Čtyři týmy prezentují porotě z vedení firem",
  },
  {
    from: at(15, 30),
    to: at(16, 30),
    title: "Zeptej se ředitele",
    short: "Zeptej se ředitele",
    detail: "Otázky ze sálu i online, bez připravených odpovědí",
  },
  {
    from: at(16, 30),
    to: at(17),
    title: "Vyhlášení a závěr",
    short: "Závěr",
    detail: "Ceny jsou stáže a mentoring",
  },
];

export const clock = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;
