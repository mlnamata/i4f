import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { PlayLink } from "./PlayLink";

const NAV = [
  { to: "/nauc-se", label: "Nauč se" },
  { to: "/hra", label: "Hra" },
  { to: "/skoly", label: "Pro školy" },
  { to: "/summit", label: "Summit" },
  { to: "/partneri", label: "Pro partnery" },
];
const MORE = [
  { to: "/zapoj-se", label: "Zapoj se" },
  { to: "/ke-stazeni", label: "Ke stažení" },
  { to: "/o-projektu", label: "O projektu" },
  { to: "/kontakt", label: "Kontakt" },
];

const item = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center font-bold decoration-yellow decoration-4 underline-offset-8 hover:underline ${isActive ? "underline" : ""}`;

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  // Otevřená nabídka zakrývá stránku: pod ní se neposouvá a Escape ji zavře.
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.current) return;
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    };
    const wide = matchMedia("(min-width: 1024px)");
    const shut = () => wide.matches && menu.current && (menu.current.open = false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", close);
    wide.addEventListener("change", shut);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", close);
      wide.removeEventListener("change", shut);
    };
  }, [open]);

  return (
    <header className="on-green relative z-20 bg-green text-paper">
      <div className="wrap flex items-center justify-between gap-6 py-3">
        <Link to="/" aria-label="Invest4Future, úvodní stránka" className="flex min-h-11 items-center">
          <img src="/brand/i4f-svetla.svg" alt="" width={65} height={44} className="h-11 w-auto" />
        </Link>
        <nav aria-label="Hlavní" className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={item}>
              {n.label}
            </NavLink>
          ))}
          <PlayLink className="btn btn-main min-h-11 px-5 py-2 text-base">Zahrát si hru</PlayLink>
        </nav>
        {/* Nabídka na mobilu funguje i bez JavaScriptu. */}
        <details ref={menu} className="group lg:hidden" onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-full bg-yellow px-5 font-bold text-ink [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Zavřít</span>
          </summary>
          <nav
            aria-label="Hlavní"
            className="on-dark absolute inset-x-0 top-full h-[calc(100dvh-4.25rem)] overflow-y-auto bg-ink px-4 pb-10 pt-6"
          >
            <ul>
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `tight block py-1.5 text-[2.75rem] uppercase leading-none ${isActive ? "text-yellow" : ""}`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-4 border-t-2 border-muted pt-4 text-lg">
              {MORE.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className="link inline-flex min-h-11 items-center">
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <PlayLink className="btn btn-main mt-8 w-full">Zahrát si hru</PlayLink>
          </nav>
        </details>
      </div>
    </header>
  );
}
