import { site } from "./site";

export const FAQ = [
  {
    q: "Kolik to stojí?",
    a: "Studenti a školy neplatí nic, ani za workshop, ani za Summit. Náklady hradí partneři.",
  },
  {
    q: "Kdo za tím je?",
    a: `Studenti, kteří chtějí, aby se o penězích ve škole mluvilo prakticky.${site.guarantor ? ` Odbornou správnost hlídá ${site.guarantor.name}.` : ""}`,
  },
  {
    q: "Budete nám něco prodávat?",
    a: "Nebudeme a partneři taky ne. Podepisují etický kodex, který jim na našich akcích zakazuje prodej i sbírání kontaktů na studenty.",
  },
  {
    q: "Je mi patnáct. Můžu přijít?",
    a: "Můžeš. Ve hře je režim Junior a na Summitu Junior zóna. Na Summit potřebuješ souhlas rodičů, nebo přijeď se školou.",
  },
  {
    q: "Jak se dostanu na Summit?",
    a: "Přijede tvoje třída, vyhrajete ligu ve hře, postoupíte v soutěži I4F Challenge, nebo se přihlásíš v registraci. Míst je 300.",
  },
];
