import { Menu } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { PlayLink } from "./PlayLink";

const NAV = [
  { to: "/hra", label: "Hra" },
  { to: "/summit", label: "Summit" },
  { to: "/skoly", label: "Pro školy" },
  { to: "/partneri", label: "Pro partnery" },
  { to: "/zapoj-se", label: "Zapoj se" },
  { to: "/o-projektu", label: "O projektu" },
];

const item = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center text-base underline-offset-8 hover:underline ${isActive ? "underline decoration-2" : ""}`;

export function Header() {
  const { pathname } = useLocation();
  return (
    <header className="on-dark relative z-10 bg-ink text-bg">
      <div className="wrap flex items-center justify-between py-3">
        <Link to="/" aria-label="Invest4Future, úvodní stránka" className="flex min-h-11 items-center">
          <img src="/brand/i4f-svetla.svg" alt="" width={62} height={32} className="h-8 w-auto" />
        </Link>
        <nav aria-label="Hlavní" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={item}>
              {n.label}
            </NavLink>
          ))}
          <PlayLink className="btn btn-outline min-h-11 px-5 py-2">Zahrát si</PlayLink>
        </nav>
        {/* Nabídka na mobilu funguje i bez JavaScriptu; klíč ji po přechodu na jinou stránku zavře. */}
        <details key={pathname} className="group lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-2 [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden strokeWidth={1.5} />
            Menu
          </summary>
          <nav
            aria-label="Hlavní"
            className="absolute inset-x-0 top-full flex flex-col border-t border-muted bg-ink px-4 pb-6 pt-2"
          >
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className={item}>
                {n.label}
              </NavLink>
            ))}
            <PlayLink className="btn btn-outline mt-4">Zahrát si</PlayLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
