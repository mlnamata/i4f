# Invest4Future (I4F)

**Tvoje peníze. Tvoje budoucnost.**

Studentský projekt, který učí mladé lidi (15–25 let) hospodařit s penězi a propojuje je se světem financí a byznysu. Workshopy ve školách, sedm interaktivních lekcí, online minihra „Prvních 10 let“ a vrchol roku: konference **I4F Summit** s řediteli a majiteli bank, investičních fondů a velkých firem.

Hlavní cílovka: 3.–4. ročník SŠ a VŠ. Vstupní brána: 9. třídy ZŠ.

## Obsah repozitáře

| Soubor | Co obsahuje |
| --- | --- |
| [`docs/01-projektove-podklady.md`](docs/01-projektove-podklady.md) | celý projekt: problém v číslech, cílovky, aktivity, minihra, konference, partneři, konkurence, tým, harmonogram, rozpočet, KPI, rizika, další kroky |
| [`docs/02-partnersky-one-pager.md`](docs/02-partnersky-one-pager.md) | jednostránková nabídka pro partnery (podklad pro PDF) |
| [`docs/03-sablony-e-mailu.md`](docs/03-sablony-e-mailu.md) | e-maily pro partnery, lídry, školy, follow-up |
| [`docs/04-scenar-workshopu.md`](docs/04-scenar-workshopu.md) | scénář workshopu na 90 a 45 minut, aktivity k sedmi tématům, pravidla pro lektora |
| [`docs/05-test-znalosti.md`](docs/05-test-znalosti.md) | pět otázek před workshopem a po něm, s řešením |
| [`docs/06-eticky-kodex-partnera.md`](docs/06-eticky-kodex-partnera.md) | kodex k podpisu pro partnery |
| [`docs/07-souhlasy.md`](docs/07-souhlasy.md) | souhlas zákonného zástupce a souhlas s focením |
| [`docs/08-prirucka-lektora.md`](docs/08-prirucka-lektora.md) | příručka lektora: příprava, první minuty, co dělat, když se to zasekne ([PDF](web/public/materialy/prirucka-lektora.pdf)) |
| [`docs/09-prirucka-ambasadora.md`](docs/09-prirucka-ambasadora.md) | příručka ambasadora: první čtyři týdny, vzory zpráv, nápady ([PDF](web/public/materialy/prirucka-ambasadora.pdf)) |
| [`docs/10-pruvodce-pro-hosty.md`](docs/10-pruvodce-pro-hosty.md) | průvodce pro hosty a mentory ([PDF](web/public/materialy/prirucka-mentora.pdf)) |
| [`docs/11-provozni-prirucka-summitu.md`](docs/11-provozni-prirucka-summitu.md) | Summit po minutách: role, registrace, mentoring, plán B, kontrolní seznamy |
| [`docs/pdf/`](docs/pdf) | interní dokumenty v PDF k tisku: one-pager, scénář, test, souhlasy, příručka Summitu, jmenovky |
| [`docs/sablony/`](docs/sablony) | šablony příspěvků a příběhů na Instagram |
| [`web/public/materialy/`](web/public/materialy) | veřejné materiály v PDF: průvodce první výplatou, pracovní listy, prezentace, plakát A3, příručky, etický kodex, design manuál |
| [`web/01-brief-a-struktura-webu.md`](web/01-brief-a-struktura-webu.md) | cíle webu, mapa stránek, obsah sekcí, formuláře, fáze, co dodat |
| [`web/02-texty-webu.md`](web/02-texty-webu.md) | texty všech stránek, vypsané z hotového webu |
| [`web/03-design-brief.md`](web/03-design-brief.md) | vizuální identita: barvy, písmo, obrázky, komponenty a seznam, co nedělat |
| [`web/04-technicka-specifikace.md`](web/04-technicka-specifikace.md) | stack, struktura projektu, formuláře, GDPR, SEO, výkon, bezpečnost, akceptační kritéria |
| [`web/05-sablony.md`](web/05-sablony.md) | rešerše šablon pro web a Summit: licence, technologie, doporučení |
| [`web/app/`](web/app) | hotový web: stránky, lekce, komponenty, texty |
| [`web/tisk/`](web/tisk) | vysázené tiskoviny a šablony na sítě, z nich vzniká PDF |
| [`web/design/`](web/design) | barvy, písma, společné styly a obrázky předmětů (`veci/`) pro web, hru i tisk |
| [`web/supabase/`](web/supabase) | databáze a serverové funkce: formuláře, newsletter, výsledky hry, liga |
| [`web/tools/`](web/tools) | kontrast barev, logo, zmenšení písma |
| [`minihra/01-game-design.md`](minihra/01-game-design.md) | herní návrh: pravidla, události, skóre, Junior režim, liga |
| [`minihra/02-metodika-pro-ucitele.md`](minihra/02-metodika-pro-ucitele.md) | metodika na jednu vyučovací hodinu ([PDF](web/public/materialy/metodika-prvnich-10-let.pdf)) |
| [`minihra/engine/`](minihra/engine), [`minihra/src/`](minihra/src) | hotová hra: pravidla a obrazovky |
| [`minihra/tools/`](minihra/tools) | simulace vyváženosti skóre |

Živá verze projektového dokumentu (s grafem harmonogramu): https://claude.ai/artifact/UiGw8P3hrQK6o96wk6mtGF

## Jak to spustit

Potřebuješ Node 22 nebo novější.

```bash
npm install
```

```bash
npm run dev:web
```

```bash
npm run dev:hra
```

| Příkaz | Co udělá |
| --- | --- |
| `npm run check` | lint, typy, testy a sestavení, pustit před každým pushem |
| `npm run e2e -w web`, `npm run e2e -w minihra` | testy v prohlížeči (před webem spusť `npm run build -w web`) |
| `npm run test:db -w web` | testy databáze, potřebuje běžící Postgres |
| `npm run sync:engine` | po změně pravidel zkopíruje engine pro server |
| `npm run texty -w web`, `npm run pdf -w web`, `npm run og -w web` | vygeneruje přehled textů, tiskoviny a náhledy pro sdílení |
| `npm run chybi -w web` | vypíše údaje, které před spuštěním chybí |

Nasazení krok za krokem je v [technické specifikaci](web/04-technicka-specifikace.md#11-spuštění-krok-za-krokem).

## Stav a nejbližší kroky

Web, hra i serverová část jsou naprogramované a otestované na počítači. Vercel nasazuje web z `main` na https://web-jrwc.vercel.app, hra běží pod `/hrat/`. Databáze běží v Supabase (projekt `invest4future`, Frankfurt). Formuláře a liga jsou zavřené, dokud nebude spolek, e-mail a účty u Cloudflare a Brevo. Web se bez vlastní domény neindexuje. Postup otevření je v [technické specifikaci](web/04-technicka-specifikace.md#11-spuštění-krok-za-krokem).

Spuštění projektu: **září nebo říjen 2027** (přesný termín zatím otevřený).

- [ ] Jádro týmu a role – do 28. 2. 2027
- [ ] Doména a sociální sítě – do 28. 2. 2027
- [ ] Odborný garant a Rada patronů – do 31. 3. 2027
- [ ] One-pager deseti partnerům – do 31. 3. 2027
- [ ] Založení spolku – do 30. 6. 2027
- [ ] Test hry a workshopu s 1–2 třídami – červen 2027
- [x] Web s lekcemi, hra, příručky a tiskoviny hotové
- [ ] Každý prosinec: nová zákonná čísla v `web/app/content/cisla.ts` a nové PDF
- [ ] Nasazení webu a hry, doplnění údajů – do 31. 8. 2027

## Konvence

- Vše česky. Údaje, které zatím chybí, jsou označené `[DOPLNIT]`.
- Každé číslo o světě má zdroj (odkaz). Odhady jsou jako odhady označené.
- Čísla v rozpočtu a partnerských balíčcích jsou návrh – měnit na jednom místě a pak upravit odkazující soubory.
- Texty webu se mění v `web/app/`, ne ve `web/02-texty-webu.md`.
- Barevnou variantu přepne `npm run barvy -- <název>`, seznam vypíše `npm run barvy`. Při změně palety spusť `python3 web/tools/contrast.py`, při změně pravidel hry `python3 minihra/tools/simulace.py`.
