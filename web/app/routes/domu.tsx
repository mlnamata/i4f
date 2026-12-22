import { Gamepad2, GraduationCap, Handshake } from "lucide-react";
import { Link } from "react-router";
import { Faq } from "../components/Faq";
import { Newsletter } from "../components/Newsletter";
import { PayStrip } from "../components/PayStrip";
import { PlayLink } from "../components/PlayLink";
import { Countdown, SummitFacts } from "../components/SummitFacts";
import { FAQ } from "../content/faq";
import { PAGES } from "../content/pages";
import { STATS } from "../content/stats";
import { SITE_URL } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () =>
  pageMeta(PAGES.home, {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Invest4Future",
        alternateName: "I4F",
        ...(SITE_URL && { url: SITE_URL, logo: `${SITE_URL}/brand/i4f-plna-tmava.svg` }),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  });

const PILLARS = [
  {
    Icon: GraduationCap,
    title: "Učit se",
    text: "Workshop ve třídě vede student, ne učebnice. Rozpočet, první výplata, investice, podvody na sítích.",
  },
  {
    Icon: Gamepad2,
    title: "Hrát",
    text: "Prožij prvních deset let dospělého života za deset minut. Bez rizika, bez skutečných peněz.",
  },
  {
    Icon: Handshake,
    title: "Potkat se",
    text: "Na I4F Summitu se zeptáš ředitelů bank, fondů a velkých firem na to, co tě opravdu zajímá.",
  },
];

export default function Home() {
  return (
    <>
      <section className="on-dark bg-ink text-bg">
        <div className="wrap pb-14 pt-8 md:pb-20 md:pt-14">
          <div className="grid items-end gap-8 lg:grid-cols-[3fr_2fr]">
            <h1 className="h1 lg:text-[5rem]">
              Tvoje peníze.
              <br />
              Tvoje budoucnost.
            </h1>
            <div>
              <p className="max-w-md">
                Učíme studenty hospodařit, spořit a investovat. A pak je posadíme ke stolu s lidmi,
                kteří o penězích rozhodují.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PlayLink className="btn btn-lime">Zahrát si minihru</PlayLink>
                <Link to="/summit" className="btn btn-outline">
                  I4F Summit 2027
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-16">
            <PayStrip />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="h2 max-w-2xl">Peníze se ve škole moc neučí. Bohužel je to vidět.</h2>
        <dl className="mt-10 space-y-10">
          {STATS.map((s) => (
            <div key={s.value}>
              <dt className="flex flex-col gap-x-6 md:flex-row md:items-baseline">
                <span className="font-display text-5xl font-extrabold leading-none tracking-tight md:w-64 md:text-7xl">
                  {s.value}
                </span>
                <span className="mt-2 max-w-xl md:text-xl">{s.text}</span>
              </dt>
              <dd className="mt-4">
                <div aria-hidden className="h-4 bg-border">
                  <div className="h-full bg-ink" style={{ width: `${s.share}%` }} />
                </div>
                <p className="small mt-2 text-muted">
                  Zdroj:{" "}
                  <a href={s.url} className="link inline-block py-1">
                    {s.source}
                  </a>
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="wrap section">
          <h2 className="h2">Tři kroky, žádná nuda</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {PILLARS.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden size={32} strokeWidth={1.5} className="text-primary" />
                <h3 className="h3 mt-4">{title}</h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap section grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="h2">10 minut. 10 let života.</h2>
          <p className="mt-5 max-w-prose">
            Je ti 18 a máš první výplatu. Bydlení, jídlo, zábava, rezerva, investice: rozhoduješ ty.
            Pak se rozbije mobil, kamarád pošle „jistou“ kryptoměnu a trh spadne o pětinu. Jak
            dopadneš?
          </p>
          <PlayLink className="btn btn-primary mt-8">Zahrát si</PlayLink>
          <p className="small mt-4 text-muted">
            Hra používá fiktivní produkty. Nejde o investiční doporučení.
          </p>
        </div>
        <div className="flex justify-center gap-4 md:gap-6">
          <GameShot src="/img/hra-vyplata.webp" alt="Obrazovka hry: rozdělení roční výplaty mezi zábavu, rezervu a investice" />
          <GameShot
            src="/img/hra-udalost.webp"
            alt="Obrazovka hry: událost roku a volba, jak na ni zareagovat"
            className="mt-12"
          />
        </div>
      </section>

      <section className="on-dark bg-ink text-bg">
        <div className="wrap section grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">I4F Summit 2027</h2>
            <p className="mt-5 max-w-prose">
              Jeden den, 300 studentů a 20 lídrů z bank, investičních fondů a velkých firem. Žádné
              nudné přednášky: speed-mentoring, panely, které moderují studenti, a otázky bez cenzury.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#novinky" className="btn btn-lime">
                Chci vědět první
              </a>
              <Link to="/summit" className="btn btn-outline">
                Zobrazit program
              </Link>
            </div>
          </div>
          <div className="self-end">
            <SummitFacts />
            <Countdown />
          </div>
        </div>
      </section>

      <section className="wrap section grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="h2">Hodina financí, kterou studenti nebudou prospat</h2>
          <p className="mt-5 max-w-prose">
            Workshop zdarma pro 9. třídy ZŠ (45 minut) a pro SŠ a VŠ (90 minut). Vede ho proškolený
            student, často s hostem z praxe. Nic neprodáváme a nesbíráme kontakty na žáky.
          </p>
          <Link to="/skoly" className="btn btn-primary mt-8">
            Objednat workshop
          </Link>
        </div>
        <div>
          <h2 className="h2">Hledáme první partnery</h2>
          <p className="mt-5 max-w-prose">
            Banky, fondy a firmy, které chtějí být u toho od začátku. Nabízíme kontakt se studenty,
            ne prodejní akci.
          </p>
          <Link to="/partneri" className="btn btn-outline mt-8">
            Stát se partnerem
          </Link>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="wrap section grid gap-8 lg:grid-cols-[1fr_2fr]">
          <h2 className="h2">Časté otázky</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function GameShot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={360}
      height={720}
      loading="lazy"
      className={`h-auto w-[46%] max-w-[260px] rounded-card border border-border ${className}`}
    />
  );
}
