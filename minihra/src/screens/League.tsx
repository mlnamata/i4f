import { useEffect, useState } from "react";
import { plural } from "../../engine/index.ts";
import { Bar } from "../components/Bar";
import { Page, Step } from "../components/Screen";
import { leagueWeek, type LeagueRow } from "../lib/api";

export default function League() {
  const [rows, setRows] = useState<LeagueRow[] | "error" | null>(null);
  useEffect(() => {
    leagueWeek().then(setRows, () => setRows("error"));
  }, []);
  return (
    <Page
      header={
        <Bar>
          <a href="#/" className="inline-flex min-h-11 items-center link">
            Zpět do hry
          </a>
        </Bar>
      }
    >
      <Step title="Liga tříd: tento týden">
        <p className="mt-3 max-w-prose">
          Pořadí podle průměrného skóre. Do žebříčku se počítají třídy s aspoň 10 hrami za týden.
        </p>
        <div aria-live="polite" className="mt-6">
          {rows === null && <p>Načítám žebříček…</p>}
          {rows === "error" && <p>Žebříček se nepodařilo načíst. Zkus to za chvíli znovu.</p>}
          {Array.isArray(rows) && rows.length === 0 && (
            <p>Tento týden ještě žádná třída nemá 10 her. Buďte první.</p>
          )}
          {Array.isArray(rows) && rows.length > 0 && (
            <ol>
              {rows.map((r, i) => (
                <li
                  key={i}
                  className="mb-1.5 flex items-center gap-5 bg-mark px-5 py-4 first:bg-brand first:text-onbrand"
                >
                  <span className="huge tnum w-12 text-5xl">{i + 1}</span>
                  <span className="flex-1">
                    <span className="tight block text-2xl leading-tight">{r.school_name}</span>
                    <span className="small">
                      {[r.grade, plural(r.games, "hra", "hry", "her")].filter(Boolean).join(", ")}
                    </span>
                  </span>
                  <span className="huge tnum text-5xl">{r.avg_score.toLocaleString("cs-CZ")}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </Step>
    </Page>
  );
}
