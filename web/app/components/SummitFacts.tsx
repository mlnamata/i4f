import { useEffect, useState } from "react";
import { site } from "../content/site";
import { plural } from "../../../minihra/engine/format.ts";

/** Datum a místo Summitu. Dokud nejsou potvrzené, web to říká na rovinu. */
export function SummitFacts() {
  const date = site.summitDate
    ? new Date(site.summitDate).toLocaleDateString("cs-CZ", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Europe/Prague",
      })
    : "podzim 2027, den upřesníme";
  return (
    <dl className="grid gap-6 sm:grid-cols-3">
      {[
        ["Kdy", date],
        ["Kde", site.summitVenue ?? "místo upřesníme"],
        ["Vstup", "zdarma"],
      ].map(([k, v]) => (
        <div key={k}>
          <dt className="small text-border">{k}</dt>
          <dd className="font-display text-xl font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Odpočet na dny a hodiny. Vykreslí se až v prohlížeči, aby statická stránka neukazovala starý čas. */
export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!site.summitDate) return;
    const target = new Date(site.summitDate).getTime();
    const tick = () => setLeft(target - Date.now());
    tick();
    const timer = setInterval(tick, 60_000);
    return () => clearInterval(timer);
  }, []);
  if (left === null || left <= 0) return null;
  const hours = Math.floor(left / 3_600_000);
  return (
    <p className="mt-6">
      Do Summitu zbývá{" "}
      <strong>
        {plural(Math.floor(hours / 24), "den", "dny", "dní")} a {plural(hours % 24, "hodina", "hodiny", "hodin")}
      </strong>
      .
    </p>
  );
}
