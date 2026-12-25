# Web I4F – technická specifikace

Specifikace pro web `invest4future.cz` [DOPLNIT doménu] a sdílený backend s minihrou. Cíl: rychlý, přístupný a levný web, který zvládne udržovat studentský tým.

## 1. Stack

| Vrstva | Volba | Proč |
| --- | --- | --- |
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS | stack, který tým už zná |
| Routing a předrenderování | React Router v7 (framework mode, `ssr: false` + `prerender`) | každá stránka je statické HTML → dobré SEO a rychlost bez serveru |
| Backend | Supabase (Postgres, Edge Functions, Auth jen pro admin a učitele) | formuláře, liga minihry, učitelské účty |
| Region dat | Supabase EU (Frankfurt) | GDPR |
| E-maily | Brevo (data v EU) přes Edge Function | potvrzení formulářů, double opt-in |
| Ochrana proti spamu | honeypot pole + Cloudflare Turnstile | bez otravných captcha obrázků |
| Analytika | bez cookies (Plausible nebo Vercel Web Analytics) | není potřeba cookie lišta |
| Písma | Archivo, zmenšené na češtinu v `web/design/fonts/` | žádné volání na Google, 42 kB |
| Hosting | Vercel (náhledy pro každý pull request) | |
| Kvalita | ESLint, Prettier, Vitest, Playwright (smoke testy) | |

## 2. Struktura projektu

```
web/
  app/
    routes/              # jedna stránka = jeden soubor
    components/
    content/             # texty a data: site (kontakty, tým), cisla (zákonná čísla), lekce, slovnicek, materialy, pages…
    lib/                 # formuláře, SEO, výpočty mzdy, půjček a spoření
  design/                # barvy, písma a společné styly, používá je i hra
  public/                # logo, náhledy pro sdílení, materiály v PDF
  tisk/                  # příručky, listy, plakát a šablony na sítě
  scripts/               # úpravy po sestavení, náhledy, PDF, texty, kontrola chybějících údajů
  supabase/
    migrations/          # databáze
    functions/           # submit-form, confirm-newsletter, submit-game a společné _shared
    tests/               # testy databáze
  tests/  e2e/           # testy funkcí a webu v prohlížeči
```

Texty jsou v `content/`, aby je mohl upravit i neprogramátor přes GitHub bez zásahu do komponent.

## 3. Routing a předrenderování

Seznam stránek je jen v `app/content/pages.ts`. Berou si z něj meta tagy, předrenderování, sitemap, náhledy pro sdílení i testy.

Hra je samostatná aplikace, ale běží na stejné doméně pod **`/hrat/`**. `npm run build -w web` ji sestaví jako první a zkopíruje do `build/client/hrat`, takže se nasazuje jediný projekt. Učitel se přihlašuje na `/hrat/#/ucitel`, žáci mají ligu na `/hrat/#/liga`.

**Údržba:** pro plánovaný výpadek přidej ve Vercelu do `vercel.json` přesměrování, které všechny adresy pošle na připravenou stránku, a po skončení ho smaž:

```json
{ "rewrites": [{ "source": "/((?!assets|brand|udrzba).*)", "destination": "/udrzba/index.html" }] }
```

**404:** `404.html` nemá žádný JavaScript, Vercel ho vrací na libovolné neznámé adrese.

## 4. Formuláře a data

Všechny formuláře posílají data na **jednu Edge Function `submit-form`**. Prohlížeč nikdy nezapisuje přímo do tabulek. Tabulky mají zapnuté RLS bez politik pro `anon`, takže zápis jde jen přes funkci se service role klíčem.

**Tok:**
1. Formulář odešle `{ form: "workshop", data: {...}, turnstileToken, website: "" }` (`website` je honeypot – musí být prázdné).
2. Funkce ověří Turnstile token, honeypot a limit (max. 5 odeslání z jedné IP za 10 minut).
3. Zvaliduje data podle schématu (Zod) – stejné schéma používá i frontend.
4. Uloží záznam do tabulky (viz [`init.sql`](supabase/migrations/20261224203950_init.sql)).
5. Pošle potvrzení odesílateli a upozornění týmu.
6. Vrátí `{ ok: true }` nebo `{ ok: false, error: "srozumitelná česká hláška" }`.

**Newsletter = double opt-in:** po odeslání přijde e-mail s odkazem na stránku `/newsletter?token=…&akce=potvrdit`. Odběr platí až po kliknutí na tlačítko na té stránce (`confirmed_at`), aby ho nepotvrdil antivirový program, který odkazy v e-mailech otevírá. Každý e-mail má odkaz na odhlášení.

**Tabulky** (detail v [`init.sql`](supabase/migrations/20261224203950_init.sql)):

| Tabulka | Obsah | Doba uchování |
| --- | --- | --- |
| `newsletter_subscribers` | e-mail, typ publika, text souhlasu, potvrzení | do odhlášení; nepotvrzené smazat po 30 dnech |
| `workshop_requests` | škola, kontakt na učitele, ročník, modul, termín | 2 roky |
| `partner_leads` | firma, kontakt, zájem | 3 roky |
| `volunteers` | jméno, e-mail, škola, role, 18+ | do konce ročníku + 1 rok |
| `summit_registrations` | účastník, škola, 18+, souhlas zákonného zástupce, souhlas s focením | 6 měsíců po akci, pak jen anonymní statistika |
| `contact_messages` | zprávy z kontaktního formuláře | 1 rok |
| `classes`, `game_results` | minihra (kód třídy, přezdívka, skóre, rozhodnutí) | výsledky 2 roky, pak agregace |
| `rate_limits` | otisk IP adresy kvůli limitům | nejvýš 1 den |

Mazání po uplynutí lhůty: naplánovaná úloha (Supabase `pg_cron`) jednou týdně.

## 5. Ochrana osobních údajů (GDPR)

Shrnutí pro vývoj. Nejde o právní radu – texty zásad nechat před spuštěním zkontrolovat (ideálně odborník přes partnera nebo univerzitu).

- **Minimum dat.** Sbírat jen pole z tabulky výše. Žádné datum narození – stačí „je mi 18 let“ (ano/ne).
- **Nezletilí.** Hra pro mladší 15 let jen bez účtu (kód třídy + přezdívka). V ČR je věková hranice pro souhlas se službami informační společnosti 15 let (zákon č. 110/2019 Sb., § 7) [DOPLNIT ověřit právníkem]. Na Summit pod 18 let jen se školou nebo se souhlasem zákonného zástupce.
- **Souhlasy** nikdy předvyplněné, každý zvlášť (newsletter, focení). Ukládat přesné znění souhlasu (`consent_text`) a čas.
- **Zpracovatelé:** Supabase (EU region), Vercel, e-mailová služba, Cloudflare Turnstile, analytika. Se všemi uzavřít zpracovatelské podmínky (DPA, u těchto služeb bývají součástí obchodních podmínek).
- **Partneři nedostávají žádná osobní data studentů.** Jen anonymní statistiky.
- **Stránka `/ochrana-osobnich-udaju`:** správce (spolek, IČO, kontakt), účely a právní základy, příjemci, doby uchování, práva subjektů, kontakt.
- **Cookies:** při bezcookie analytice a self-hostovaných písmech nejsou potřeba nepovinné cookies → bez cookie lišty. Pokud se přidá cokoli s cookies (např. vložené YouTube video), použít `youtube-nocookie.com` a načíst až po kliknutí.

## 6. SEO

- Každá stránka: unikátní `<title>` a `meta description` (texty v [02-texty-webu.md](02-texty-webu.md)), `lang="cs"`, canonical URL.
- Open Graph a Twitter karty, OG obrázek 1200 × 630 pro každou stránku.
- JSON-LD: `Organization` na úvodní stránce, `Event` na `/summit` (po zveřejnění data a místa), `FAQPage` u FAQ.
- `sitemap.xml` generovat při buildu ze seznamu `prerender`, `robots.txt` s odkazem na sitemap.
- Jeden H1 na stránku, hierarchie nadpisů bez přeskakování.
- Klíčová slova (přirozeně v textech): finanční gramotnost pro studenty, workshop finanční gramotnosti zdarma, konference pro studenty finance, hra o penězích pro školy.

## 7. Výkon a přístupnost

- Lighthouse (mobil) ≥ 90 ve všech čtyřech kategoriích; LCP < 2,5 s, CLS < 0,1.
- Obrázky WebP/AVIF, `width`/`height` vždy uvedené, lazy loading mimo první obrazovku.
- Písma: jen potřebné řezy, `font-display: swap`, preload hlavního řezu.
- JS na úvodní stránce do 100 kB (gzip). Odpočet a FAQ fungují i bez JS.
- WCAG 2.2 AA: kontrasty viz [design brief](03-design-brief.md), viditelný fokus, ovládání klávesnicí, popisky u všech polí, chyby oznámené čtečce (`aria-live`), `prefers-reduced-motion`.

## 8. Bezpečnost

- `Content-Security-Policy` vkládá do každé stránky `scripts/postbuild.mjs` (vlastní doména, Supabase, Turnstile), i do hry. Ostatní hlavičky jsou ve `vercel.json`: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- Service role klíč Supabase jen v Edge Functions, nikdy ve frontendu ani v repu. Tajné hodnoty v proměnných prostředí Vercel a Supabase.
- Zapnuté RLS na všech tabulkách, ověřit přes Supabase Advisors před spuštěním.
- Admin přístup (tým) přes Supabase Auth s magic linkem, role uložená v tabulce `admins`.

## 9. Proměnné prostředí

| Proměnná | Kde | Poznámka |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | frontend | veřejná |
| `VITE_SUPABASE_ANON_KEY` | frontend | veřejná, chráněná RLS |
| `VITE_TURNSTILE_SITE_KEY` | frontend | veřejná |
| `SUPABASE_SERVICE_ROLE_KEY` | Edge Functions | **tajná** |
| `TURNSTILE_SECRET_KEY` | Edge Functions | **tajná** |
| `EMAIL_API_KEY` | Edge Functions | **tajná** |
| `EMAIL_FROM` | Edge Functions | odesílatel s ověřenou doménou |
| `TEAM_NOTIFY_EMAIL` | Edge Functions | kam chodí upozornění |
| `ALLOWED_ORIGINS` | Edge Functions | adresa webu, víc adres oddělit čárkou. Když chybí, platí adresa na Vercelu. |
| `HASH_SALT` | Edge Functions | **tajná**, nepovinná sůl pro otisky IP adres. Když chybí, poslouží service role klíč. |
| `VITE_SITE_URL` | frontend | adresa webu bez lomítka na konci. Dokud chybí, web se neindexuje. |
| `VITE_OTEVRENO` | frontend | `1` otevře formuláře a hru za třídu, jinak jsou zavřené |

Vzory jsou v `web/.env.example` a `web/supabase/.env.example`, veřejné hodnoty produkce ve `web/.env.production` (proměnná ve Vercelu má přednost). Hra si bere stejné proměnné jako web.

## 10. Vývojový postup

- Větev `main` = produkce. Hotové změny jdou rovnou do `main` (rozhodnutí z 22. 12. 2026), předtím musí projít `npm run check`.
- GitHub Actions při každém pushi: `lint`, `typecheck`, `test`, `build`.
- Playwright: každá stránka na počítači i mobilu (stav, konzole, přístupnost podle axe, přetékání od 320 px), odkazy a kotvy, menu, všech sedm lekcí, 404, hra. Formuláře se testují na druhém sestavení s vymyšlenými klíči a napodobeným serverem.

## 11. Spuštění krok za krokem

Hotovo (24. 12. 2026): projekt Supabase `invest4future` ve Frankfurtu, tabulky, RLS, pravidelné mazání a serverové funkce. Veřejné klíče jsou ve [`web/.env.production`](.env.production), web běží na Vercelu.

Zbývá v tomhle pořadí:

1. **Údaje:** do `app/content/site.ts` doplnit spolek (název, IČO, sídlo) a hlavní e-mail. Zásady ochrany osobních údajů dát zkontrolovat právníkovi.
2. **Doména:** připojit ve Vercelu a zapsat do `VITE_SITE_URL`. Tím se web začne indexovat. Stejnou adresu dát do `ALLOWED_ORIGINS` v Supabase.
3. **Turnstile:** založit web v Cloudflare. Site Key patří do `VITE_TURNSTILE_SITE_KEY`, Secret Key do `TURNSTILE_SECRET_KEY`.
4. **Brevo:** ověřit doménu odesílatele (SPF, DKIM). Do Supabase (Edge Functions → Secrets) zapsat `EMAIL_API_KEY`, `EMAIL_FROM` a `TEAM_NOTIFY_EMAIL`.
5. **Přihlášení učitelů:** v Supabase nastavit vlastní SMTP (Brevo) a v Auth → URL Configuration povolit `https://<doména>/hrat/**`.
6. **Otevření:** nastavit `VITE_OTEVRENO=1`. Bez kroků 1 a 3 sestavení schválně skončí chybou. Potom odeslat každý formulář a dohrát jednu hru s kódem třídy.

Bezplatný projekt Supabase se po delší nečinnosti uspí. Před spuštěním ho v nástěnce probudit a na ostrý provoz zvážit placený tarif.

`npm run chybi -w web` vypíše, co ještě chybí. Změnu databáze přidat jako novou migraci (`npx supabase db push`), funkce po úpravě nahrát přes `npx supabase functions deploy`.

## 12. Akceptační kritéria MVP (do 31. 8. 2027)

- [ ] Stránky Domů, Hra, Pro školy, Pro partnery, O projektu, Kontakt, Ochrana osobních údajů, 404
- [ ] Formuláře: newsletter (double opt-in), objednávka workshopu, partnerská poptávka, kontakt – data v Supabase, e-mail týmu odchází
- [ ] Hra běží na `/hrat/`
- [ ] Lighthouse mobil ≥ 90 ve všech kategoriích na úvodní stránce
- [ ] Bez vodorovného posunu od 320 px, ovladatelné klávesnicí
- [ ] Všechna čísla na webu mají odkaz na zdroj
- [ ] Meta tagy, OG obrázky, sitemap, robots
- [ ] RLS zapnuté, žádný tajný klíč ve frontendu, Supabase Advisors bez kritických nálezů
- [ ] Zásady ochrany osobních údajů zkontrolované odborníkem
