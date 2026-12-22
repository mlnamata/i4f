import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import "./app.css";
import csFont from "../design/fonts/archivo-cestina.woff2?url";
import baseFont from "../design/fonts/archivo-zaklad.woff2?url";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";

const preload = (href: string) => ({
  rel: "preload",
  href,
  as: "font",
  type: "font/woff2",
  crossOrigin: "anonymous" as const,
});

export const links = () => [
  preload(baseFont),
  preload(csFont),
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="cs">
      <head>
        <meta charSet="utf-8" />
        {/* Obsah doplní scripts/postbuild.mjs, protože potřebuje otisky hotových skriptů. */}
        {import.meta.env.PROD && (
          <meta httpEquiv="Content-Security-Policy" content="__CSP__" suppressHydrationWarning />
        )}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F79321" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <a
        href="#obsah"
        className="btn btn-main absolute left-4 top-2 z-20 -translate-y-24 focus:translate-y-0"
      >
        Přeskočit na obsah
      </a>
      <Header />
      <main id="obsah" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export function ErrorBoundary() {
  return (
    <main className="wrap py-20">
      <h1 className="h2">Něco se nepovedlo</h1>
      <p className="mt-4">Obnov stránku. Když to nepomůže, vrať se na úvod.</p>
      <a href="/" className="btn btn-main mt-8">
        Zpět na úvod
      </a>
    </main>
  );
}
