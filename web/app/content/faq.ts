import { site } from "./site";

export const FAQ = [
  {
    q: "Kolik to stojí?",
    a: "Pro studenty a školy nic. Workshopy, hra i konference jsou zdarma. Platí to partneři.",
  },
  {
    q: "Kdo za projektem stojí?",
    a: `Studenti, kteří chtěli, aby se o penězích ve škole mluvilo prakticky.${site.guarantor ? ` Obsah kontroluje odborný garant ${site.guarantor.name}.` : ""}`,
  },
  {
    q: "Prodáváte něco? Nebo partneři?",
    a: "Ne. Partneři podepisují etický kodex: na akcích I4F nic neprodávají a nezískávají kontakty na studenty.",
  },
  {
    q: "Je mi 15. Můžu se zapojit?",
    a: "Jasně. Hra má Junior režim pro deváťáky a na Summitu je Junior zóna. Na konferenci potřebuješ souhlas rodičů, nebo přijedeš se školou.",
  },
  {
    q: "Jak se dostanu na Summit?",
    a: "Se školou, přes ligu minihry, přes soutěž I4F Challenge, nebo přes otevřenou registraci. Kapacita je 300 míst.",
  },
];
