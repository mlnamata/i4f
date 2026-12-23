import type { ReactNode } from "react";
import { Logo } from "./Logo";

/** Horní řádek obrazovky: logo a jedna cesta ven. */
export function Bar({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-4">
      <Logo />
      {children}
    </div>
  );
}
