import type { ReactNode } from "react";
import { GAME_PATH } from "../lib/config";

/** Hra je samostatná aplikace na stejné doméně, proto obyčejný odkaz a ne přechod v routeru. */
export function PlayLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a href={GAME_PATH} className={className}>
      {children}
    </a>
  );
}
