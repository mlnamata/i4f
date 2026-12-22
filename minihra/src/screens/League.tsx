import { useEffect, useState } from "react";
import { plural } from "../../engine/index.ts";
import { Logo } from "../components/Logo";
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
        <div className="flex items-center justify-between">
          <Logo />
          <a href="#/" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Zpět do hry
          </a>
        </div>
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
                <li key={i} className="flex items-baseline gap-4 border-b border-border py-4">
                  <span className="tnum w-8 font-display text-2xl font-extrabold">{i + 1}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{r.school_name}</span>
                    <span className="text-sm text-muted">
                      {[r.grade, plural(r.games, "hra", "hry", "her")].filter(Boolean).join(", ")}
                    </span>
                  </span>
                  <span className="tnum font-display text-2xl font-extrabold">
                    {r.avg_score.toLocaleString("cs-CZ")}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </Step>
    </Page>
  );
}
