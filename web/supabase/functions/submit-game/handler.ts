import { GAME_VERSION, mistakes, replay, type GameLog, type GameResult } from "../_shared/engine/index.ts";
import { fail, hash, ok, type Caller, type Reply } from "../_shared/http.ts";

export interface Deps {
  salt: string;
  allow: (key: string, max: number, minutes: number) => Promise<boolean>;
  findClass: (code: string) => Promise<string | null>;
  /** Vrátí false, když stejná hra za třídu už uložená je. */
  save: (row: Record<string, unknown>) => Promise<boolean>;
}

/** Do ligy se počítají nejvýš tři hry z jednoho zařízení za hodinu. */
const LEAGUE_LIMIT = 3;

/** Skóre od hráče nebereme. Server celou hru přehraje z rozhodnutí a spočítá si ho sám. */
export async function submitGame(body: unknown, caller: Caller, deps: Deps): Promise<Reply> {
  const { log, classCode, nickname, deviceId } = (body ?? {}) as Record<string, unknown>;

  // Celá třída bývá za jednou školní IP adresou, proto je limit vysoký.
  if (!(await deps.allow(`game:${caller.ipHash}`, 200, 60)))
    return fail(429, "Z téhle sítě přišlo moc her. Zkus to za hodinu.");

  let result: GameResult;
  let costly: ReturnType<typeof mistakes>;
  try {
    result = replay(log as GameLog);
    costly = mistakes(log as GameLog);
  } catch {
    return fail(422, "Výsledek hry nejde ověřit.");
  }

  const game = log as GameLog;
  const row: Record<string, unknown> = {
    mode: game.mode,
    score: result.score,
    net_worth: result.netWorth,
    reserve_months: Math.min(999, Math.round(result.reserveMonths * 10) / 10),
    debt: result.debt,
    happiness: result.happiness,
    decisions: slim(game),
    mistakes: costly,
    seed: game.seed,
    game_version: GAME_VERSION,
  };

  if (classCode !== undefined) {
    if (typeof classCode !== "string" || !/^[A-Z0-9]{6}$/.test(classCode))
      return fail(422, "Kód třídy nesedí.");
    const name = typeof nickname === "string" ? nickname.trim() : "";
    if (name.length < 2 || name.length > 20) return fail(422, "Přezdívka musí mít 2 až 20 znaků.");
    if (typeof deviceId !== "string" || deviceId.length > 64) return fail(422, "Chybí číslo zařízení.");
    const classId = await deps.findClass(classCode);
    if (!classId) return fail(404, "Třídu s tímhle kódem neznáme.");
    const device = await hash(deviceId, deps.salt);
    Object.assign(row, {
      class_id: classId,
      nickname: name,
      device_hash: device,
      counts_for_league: await deps.allow(`league:${device}`, LEAGUE_LIMIT, 60),
    });
  }

  await deps.save(row);
  return ok;
}

/** Uloží jen známá pole, aby v databázi neskončilo nic, co hráč k logu přidal. */
function slim(log: GameLog) {
  return log.mode === "junior"
    ? {
        place: log.place,
        goal: log.goal,
        months: log.months.map(({ fun, choice }) => ({
          fun,
          choice: choice ? String(choice).slice(0, 20) : null,
        })),
      }
    : {
        career: log.career,
        housing: log.housing,
        years: log.years.map(({ fun, invest, choice }) => ({ fun, invest, choice })),
      };
}
