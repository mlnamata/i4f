import { Link, NavLink, useLocation } from "react-router";
import { PlayLink } from "./PlayLink";

const NAV = [
  { to: "/skoly", label: "Pro školy" },
  { to: "/summit", label: "Summit" },
  { to: "/partneri", label: "Pro partnery" },
  { to: "/zapoj-se", label: "Zapoj se" },
  { to: "/o-projektu", label: "O projektu" },
];

const item = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline ${isActive ? "underline decoration-4" : ""}`;

export function Header() {
  const { pathname } = useLocation();
  return (
    <header className="relative z-10 bg-paper">
      <div className="wrap flex items-center justify-between py-3">
        <Link to="/" aria-label="Invest4Future, úvodní stránka" className="flex min-h-11 items-center">
          <img src="/brand/i4f-tmava.svg" alt="" width={65} height={44} className="h-11 w-auto" />
        </Link>
        <nav aria-label="Hlavní" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={item}>
              {n.label}
            </NavLink>
          ))}
          <PlayLink className="font-bold underline decoration-orange decoration-4 underline-offset-8 hover:decoration-ink">
            Zahrát si hru
          </PlayLink>
        </nav>
        {/* Nabídka na mobilu funguje i bez JavaScriptu; klíč ji po přechodu na jinou stránku zavře. */}
        <details key={pathname} className="group lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center px-1 text-lg font-bold [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Zavřít</span>
          </summary>
          <nav
            aria-label="Hlavní"
            className="absolute inset-x-0 top-full flex flex-col bg-ink px-4 pb-8 pt-4 text-paper on-dark"
          >
            {[{ to: "/hra", label: "Hra" }, ...NAV].map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `tight py-2 text-4xl leading-none ${isActive ? "text-orange" : ""}`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
