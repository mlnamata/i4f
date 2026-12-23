import { useEffect, useState } from "react";
import { plural } from "../../../minihra/engine/format.ts";
import { site } from "../content/site";

/** Datum a místo Summitu. Dokud nejsou potvrzené, web to říká na rovinu. */
export function SummitFacts() {
  const [days, setDays] = useState<number | null>(null);
  // Odpočet se dopočítá až v prohlížeči, statická stránka by jinak ukazovala starý čas.
  useEffect(() => {
    if (site.summitDate) setDays(Math.ceil((Date.parse(site.summitDate) - Date.now()) / 86_400_000));
  }, []);

  if (!site.summitDate || !site.summitVenue)
    return (
      <p className="lead max-w-md">
        <strong>Podzim 2027, vstup zdarma.</strong> Den a město oznámíme, jakmile podepíšeme sál.
      </p>
    );
  const date = new Date(site.summitDate).toLocaleDateString("cs-CZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Prague",
  });
  return (
    <p className="lead max-w-md">
      <strong>{date}</strong>, {site.summitVenue}. Vstup zdarma.
      {days !== null && days > 0 && ` Zbývá ${plural(days, "den", "dny", "dní")}.`}
    </p>
  );
}
