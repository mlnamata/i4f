// Kopie z minihra/engine, needitovat. Aktualizuje ji npm run sync:engine.
import { EVENT_IDS, type EventId } from "./events.ts";
import { STANDARD } from "./params.ts";
import { rngFor, shuffle } from "./rng.ts";
import { SCENARIOS, type ScenarioId } from "./scenarios.ts";

/** Vylosuje scénář trhu a 10 z 12 událostí. */
export function drawGame(seed: number): { scenario: ScenarioId; events: EventId[] } {
  const scenario = (["A", "B", "C"] as const)[Math.floor(rngFor(seed, "scenar")() * 3)];
  const rng = rngFor(seed, "udalosti");
  const picked = shuffle(EVENT_IDS, rng).slice(0, STANDARD.years);
  const slots: EventId[] = picked.filter((id) => id !== "propad");
  if (picked.includes("propad")) {
    // Propad jen v roce se záporným výnosem; ne v 1. roce, kdy ještě není co prodávat.
    const years = SCENARIOS[scenario].flatMap((r, y) => (r < 0 && y > 0 ? [y] : []));
    slots.splice(years[Math.floor(rng() * years.length)], 0, "propad");
  }
  // Nová práce a penzijko nemají v posledním roce co ovlivnit, prohodí se s dřívější událostí.
  const last = STANDARD.years - 1;
  if (slots[last] === "prace" || slots[last] === "penzijko") {
    const swap = slots.findIndex((id) => !["propad", "prace", "penzijko"].includes(id));
    [slots[last], slots[swap]] = [slots[swap], slots[last]];
  }
  return { scenario, events: slots };
}
