import type { JuniorDecision, JuniorSetup, StandardSetup, YearDecision } from "../../engine/index.ts";

/** Rozehraná hra. Ukládá se jen v prohlížeči, aby ji nesmazalo omylem zavřené okno. */
export type SavedGame =
  | { mode: "standard"; setup: StandardSetup; decisions: YearDecision[] }
  | { mode: "junior"; setup: JuniorSetup; decisions: JuniorDecision[] };

export interface ClassInfo {
  code: string;
  nickname: string;
}

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Zakázané úložiště (anonymní okno) hru nesmí shodit.
  }
}

const GAME = "i4f-hra";
const CLASS = "i4f-trida";
const DEVICE = "i4f-zarizeni";

export const loadGame = () => read<SavedGame>(GAME);
export const saveGame = (game: SavedGame | null) => write(GAME, game);
export const loadClass = () => read<ClassInfo>(CLASS);
export const saveClass = (info: ClassInfo | null) => write(CLASS, info);

/** Náhodné číslo zařízení, jen kvůli limitu her v lize. Vzniká až s kódem třídy. */
export function deviceId(): string {
  let id = read<string>(DEVICE);
  if (!id) {
    id = crypto.randomUUID();
    write(DEVICE, id);
  }
  return id;
}

export const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
