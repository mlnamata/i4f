import { Link } from "react-router";
import { site } from "../content/site";

const socials = [
  { label: "Instagram", href: site.instagram },
  { label: "TikTok", href: site.tiktok },
  { label: "LinkedIn", href: site.linkedin },
].filter((s) => s.href);

const link = "link inline-flex min-h-11 items-center";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-paper">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <img
            src="/brand/i4f-plna-svetla.svg"
            alt="Invest4Future"
            width={122}
            height={96}
            loading="lazy"
            className="h-24 w-auto"
          />
          {site.association && (
            <p className="small mt-4">
              {site.association.name}, IČO {site.association.ico}
            </p>
          )}
        </div>
        <nav aria-label="Patička" className="flex flex-wrap gap-x-8">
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
          <Link to="/kontakt" className={link}>
            Kontakt
          </Link>
          <Link to="/kontakt#media" className={link}>
            Pro média
          </Link>
          <Link to="/ochrana-osobnich-udaju" className={link}>
            Ochrana osobních údajů
          </Link>
        </nav>
      </div>
    </footer>
  );
}
