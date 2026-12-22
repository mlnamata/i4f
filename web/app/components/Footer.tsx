import { Link } from "react-router";
import { site } from "../content/site";

const socials = [
  { label: "Instagram", href: site.instagram },
  { label: "TikTok", href: site.tiktok },
  { label: "LinkedIn", href: site.linkedin },
].filter((s) => s.href);

const link = "inline-flex min-h-11 items-center underline underline-offset-4 hover:text-lime";

export function Footer() {
  return (
    <footer className="on-dark bg-ink text-bg">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <img src="/brand/i4f-plna-svetla.svg" alt="Invest4Future" width={210} height={130} loading="lazy" className="h-20 w-auto" />
          <p className="mt-6 max-w-sm">Studentský projekt finančního vzdělávání.</p>
          {site.association && (
            <p className="small mt-2 text-border">
              {site.association.name}, IČO {site.association.ico}
            </p>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
          )}
        </div>
        <nav aria-label="Patička" className="flex flex-col items-start">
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
        {socials.length > 0 && (
          <nav aria-label="Sociální sítě" className="flex flex-col items-start">
            {socials.map((s) => (
              <a key={s.label} href={s.href!} className={link}>
                {s.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
