import type { ReactNode } from "react";
import { Link } from "react-router";
import { GAME_URL } from "../lib/config";

/** Odkaz do hry. Dokud hra nemá adresu, vede na stránku o hře. */
export function PlayLink({ className, children }: { className?: string; children: ReactNode }) {
  return GAME_URL ? (
    <a href={GAME_URL} className={className}>
      {children}
    </a>
  ) : (
    <Link to="/hra" className={className}>
      {children}
    </Link>
  );
}
