import type { GameLog } from "../../engine/index.ts";
import { hasBackend, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";
import { deviceId, type ClassInfo } from "./storage";

const headers = {
  "Content-Type": "application/json",
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
};

async function rpc<T>(name: string, body: object): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`rpc ${name}: ${res.status}`);
  return (await res.json()) as T;
}

export const classExists = (code: string) => rpc<boolean>("class_exists", { p_code: code });

export interface LeagueRow {
  school_name: string;
  grade: string | null;
  games: number;
  avg_score: number;
}
export const leagueWeek = () => rpc<LeagueRow[]>("league_week", {});

/**
 * Pošle rozhodnutí na server, který skóre spočítá znovu. Bez třídy jde o anonymní
 * statistiku, s třídou se výsledek počítá do přehledu učitele a do ligy.
 */
export async function submitGame(log: GameLog, klass: ClassInfo | null): Promise<void> {
  if (!hasBackend) return;
  const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-game`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      log,
      ...(klass && { classCode: klass.code, nickname: klass.nickname, deviceId: deviceId() }),
    }),
  });
  if (!res.ok) throw new Error(`submit-game: ${res.status}`);
}
