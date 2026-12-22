# Invest4Future (I4F)

**Tvoje peníze. Tvoje budoucnost.**

Studentský projekt, který učí mladé lidi (15–25 let) hospodařit s penězi a propojuje je se světem financí a byznysu. Workshopy ve školách, online minihra „Prvních 10 let“ a vrchol roku: konference **I4F Summit** s řediteli a majiteli bank, investičních fondů a velkých firem.

Hlavní cílovka: 3.–4. ročník SŠ a VŠ. Vstupní brána: 9. třídy ZŠ.

## Obsah repozitáře

| Soubor | Co obsahuje |
| --- | --- |
| [`docs/01-projektove-podklady.md`](docs/01-projektove-podklady.md) | celý projekt: problém v číslech, cílovky, aktivity, minihra, konference, partneři, konkurence, tým, harmonogram, rozpočet, KPI, rizika, další kroky |
| [`docs/02-partnersky-one-pager.md`](docs/02-partnersky-one-pager.md) | jednostránková nabídka pro partnery (podklad pro PDF) |
| [`docs/03-sablony-e-mailu.md`](docs/03-sablony-e-mailu.md) | e-maily pro partnery, lídry, školy, follow-up |
| [`web/01-brief-a-struktura-webu.md`](web/01-brief-a-struktura-webu.md) | cíle webu, mapa stránek, obsah sekcí, formuláře, fáze, co dodat |
| [`web/02-texty-webu.md`](web/02-texty-webu.md) | hotové texty všech stránek včetně meta tagů |
| [`web/03-design-brief.md`](web/03-design-brief.md) | vizuální identita: barvy (ověřené kontrasty), typografie, komponenty, logo, fotky, tokeny pro Tailwind |
| [`web/04-technicka-specifikace.md`](web/04-technicka-specifikace.md) | stack, struktura projektu, formuláře, GDPR, SEO, výkon, bezpečnost, akceptační kritéria |
| [`web/05-sablony.md`](web/05-sablony.md) | rešerše šablon pro web a Summit: licence, technologie, doporučení |
| [`web/supabase/migrations/`](web/supabase/migrations) | databázové schéma pro Supabase (formuláře, minihra, liga) – otestované na Postgres 16 |
| [`web/tools/contrast.py`](web/tools/contrast.py) | výpočet kontrastu barev podle WCAG |
| [`minihra/01-game-design.md`](minihra/01-game-design.md) | herní návrh minihry: pravidla, události, skóre, Junior režim, liga, metodika |
| [`minihra/tools/simulace.py`](minihra/tools/simulace.py) | simulace vyváženosti skóre pro různé styly hraní |

Živá verze projektového dokumentu (s grafem harmonogramu): https://claude.ai/artifact/UiGw8P3hrQK6o96wk6mtGF

## Stav a nejbližší kroky

Spuštění projektu: **září nebo říjen 2027** (přesný termín zatím otevřený).

- [ ] Jádro týmu a role – do 28. 2. 2027
- [ ] Doména a sociální sítě – do 28. 2. 2027
- [ ] Odborný garant a Rada patronů – do 31. 3. 2027
- [ ] One-pager deseti partnerům – do 31. 3. 2027
- [ ] Založení spolku – do 30. 6. 2027
- [ ] Test hry a workshopu s 1–2 třídami – červen 2027
- [ ] Web a MVP minihry – do 31. 8. 2027

## Konvence

- Vše česky. Údaje, které zatím chybí, jsou označené `[DOPLNIT]`.
- Každé číslo o světě má zdroj (odkaz). Odhady jsou jako odhady označené.
- Čísla v rozpočtu a partnerských balíčcích jsou návrh – měnit na jednom místě a pak upravit odkazující soubory.
- Při změně barev spusť `python3 web/tools/contrast.py`, při změně pravidel hry `python3 minihra/tools/simulace.py`.
