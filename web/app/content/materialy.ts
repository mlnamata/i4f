// Soubory ke stažení. PDF vyrábí `npm run pdf -w web`, počty stran hlídá test.
export interface Material {
  file: string;
  title: string;
  text: string;
  pages: number;
}

export const MATERIALS: { id: string; title: string; lead: string; items: Material[] }[] = [
  {
    id: "studenti",
    title: "Pro studenty",
    lead: "Vytiskni si to, nebo si to nech v mobilu.",
    items: [
      {
        file: "pruvodce-prvni-vyplatou.pdf",
        title: "Průvodce první výplatou",
        text: "Páska, smlouva, rozpočet, půjčky, spoření a podvody na jednom místě. S čísly pro rok 2027.",
        pages: 8,
      },
    ],
  },
  {
    id: "skoly",
    title: "Pro učitele",
    lead: "Kopírujte je, jak potřebujete. Používat je můžete i bez nás.",
    items: [
      {
        file: "metodika-prvnich-10-let.pdf",
        title: "Metodika ke hře",
        text: "Jedna vyučovací hodina po minutách, otázky k rozboru a co ve hře není jako doopravdy.",
        pages: 2,
      },
      {
        file: "pracovni-listy.pdf",
        title: "Pracovní listy s řešením",
        text: "Pět listů na 10 až 15 minut: páska, smlouva, obálky, půjčka a podvodné zprávy.",
        pages: 7,
      },
      {
        file: "prezentace-workshop.pdf",
        title: "Prezentace k workshopu",
        text: "Snímky na 90 minut, které promítá i náš lektor. Vyberete si jedno ze šesti témat.",
        pages: 25,
      },
      {
        file: "plakat-a3.pdf",
        title: "Plakát do třídy (A3)",
        text: "Kam jde výplata, v přesném poměru. Čitelný z poslední lavice.",
        pages: 1,
      },
    ],
  },
  {
    id: "tym",
    title: "Pro tým a mentory",
    lead: "Než se přihlásíš, podívej se, co tě čeká.",
    items: [
      {
        file: "prirucka-lektora.pdf",
        title: "Příručka lektora",
        text: "Jak vést workshop, co dělat, když třída mlčí, a co nikdy neříkat.",
        pages: 4,
      },
      {
        file: "prirucka-ambasadora.pdf",
        title: "Příručka ambasadora",
        text: "První čtyři týdny, vzory zpráv řediteli a nápady, co udělat na své škole.",
        pages: 4,
      },
      {
        file: "prirucka-mentora.pdf",
        title: "Průvodce pro hosty a mentory",
        text: "Patnáct minut u stolu se studenty: jak začít, na co se ptají a co neslibovat.",
        pages: 2,
      },
      {
        file: "eticky-kodex.pdf",
        title: "Etický kodex partnera",
        text: "Co partneři podepisují, než s námi někam vyrazí.",
        pages: 1,
      },
    ],
  },
];
