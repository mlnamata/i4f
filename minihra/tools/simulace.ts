// Simulace plného enginu: tisíc náhodných her pro každý styl hraní.
// Použití: npm run simulace -w minihra
import {
  averageScore,
  JUNIOR_STYLES,
  playJunior,
  playStandard,
  STANDARD_STYLES,
} from "./strategie.ts";

const N = 1000;

function table(title: string, keys: string[], play: (key: string, seed: number) => { score: number }) {
  console.log(`\n${title} (${N} her na styl)`);
  console.log(`${"Styl".padEnd(20)} průměr   10.–90. percentil`);
  for (const key of keys) {
    const r = averageScore((seed) => play(key, seed), N);
    console.log(`${key.padEnd(20)} ${r.mean.toFixed(0).padStart(6)}   ${r.p10}–${r.p90}`);
  }
}

table("Standard", Object.keys(STANDARD_STYLES), playStandard);
table("Junior", Object.keys(JUNIOR_STYLES), playJunior);
