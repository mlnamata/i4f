# Pokyny pro práci v repozitáři I4F

- Komunikuj a piš česky, stručně. Výstupy dodávej hotové, ne jako návrhy.
- Nové podklady ukládej sem: projekt do `docs/`, web do `web/`, minihru do `minihra/`. Aktualizuj tabulku v `README.md`.
- Chybějící fakta nevymýšlej – použij `[DOPLNIT: …]` nebo je dohledej a uveď zdroj.
- Web: React 18 + TypeScript + Vite + Tailwind, Supabase (EU), Vercel. Řiď se `web/03-design-brief.md` a `web/04-technicka-specifikace.md`.
- Barvy jen z design briefu; po změně spusť `python3 web/tools/contrast.py`.
- Pravidla hry jen z `minihra/01-game-design.md`; po změně spusť `python3 minihra/tools/simulace.py` a aktualizuj tabulku výsledků.
- Na akcích ani v materiálech nic neprodáváme a nesbíráme data studentů pro partnery (etický kodex). Nic, co by vypadalo jako investiční doporučení.
- Tiskoviny jsou v `web/tisk/` a `docs/`, po změně spusť `npm run pdf -w web`. Zákonná čísla měň jen ve `web/app/content/cisla.ts`.
