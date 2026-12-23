import { Link } from "react-router";
import { site } from "../content/site";
import { PlayLink } from "./PlayLink";

const COLUMNS = [
  {
    title: "Pro studenty",
    links: [
      { to: "/nauc-se", label: "Sedm lekcí o penězích" },
      { to: "/nauc-se/slovnicek", label: "Slovníček" },
      { to: "/hra", label: "O hře Prvních 10 let" },
      { to: "/summit", label: "Summit 2027" },
      { to: "/zapoj-se", label: "Zapoj se" },
    ],
  },
  {
    title: "Pro školy a firmy",
    links: [
      { to: "/skoly", label: "Workshop ve škole" },
      { to: "/ke-stazeni", label: "Materiály ke stažení" },
      { to: "/partneri", label: "Partnerství" },
    ],
  },
  {
    title: "Projekt",
    links: [
      { to: "/o-projektu", label: "Kdo za tím je" },
      { to: "/kontakt", label: "Kontakt" },
      { to: "/kontakt#media", label: "Pro média" },
      { to: "/ochrana-osobnich-udaju", label: "Osobní údaje" },
    ],
  },
];
const socials = [
  { label: "Instagram", href: site.instagram },
  { label: "TikTok", href: site.tiktok },
  { label: "LinkedIn", href: site.linkedin },
].filter((s) => s.href);

const link = "inline-flex min-h-11 items-center underline-offset-4 decoration-2 hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="wrap grid gap-12 pb-10 pt-16 md:pt-20 lg:grid-cols-[5fr_7fr]">
        <div>
          <p className="h2 tight uppercase leading-none">
            Tvoje peníze.
            <br />
            <span className="text-yellow">Tvoje budoucnost.</span>
          </p>
          <PlayLink className="btn btn-main mt-8">Zahrát si hru</PlayLink>
        </div>
        <nav aria-label="Patička" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="tight text-xl normal-case text-yellow">{c.title}</h2>
              <ul className="mt-2">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 border-t-2 border-muted pb-8 pt-5">
        <img
          src="/brand/i4f-svetla.svg"
          alt="I4F"
          width={52}
          height={35}
          loading="lazy"
          className="h-9 w-auto"
        />
        {site.association && (
          <p className="small">
            {site.association.name}, IČO {site.association.ico}
          </p>
        )}
        {site.email && (
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
        )}
        {socials.map((s) => (
          <a key={s.label} href={s.href!} className={link}>
            {s.label}
          </a>
        ))}
        <p className="small max-w-prose text-border md:ml-auto">
          Vzděláváme, neradíme s konkrétní investicí a nic neprodáváme.
        </p>
      </div>
    </footer>
  );
}
