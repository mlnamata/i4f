# Web I4F – brief a struktura

Zadání pro tvorbu webu Invest4Future. Navazuje na [projektové podklady](../docs/01-projektove-podklady.md). Texty jsou v [02-texty-webu.md](02-texty-webu.md), vizuální styl v [03-design-brief.md](03-design-brief.md) a technika v [04-technicka-specifikace.md](04-technicka-specifikace.md).

## 1. Cíl webu

Web má jednu hlavní práci: **dostat správného člověka ke správné akci do 10 sekund.**

| Návštěvník | Co hledá | Hlavní akce (CTA) |
| --- | --- | --- |
| Student SŠ/VŠ | o co jde, jestli je to pro něj, kdy je konference | Zahrát si minihru · Registrovat se na Summit |
| Žák 9. třídy | hru | Zahrát si (Junior) |
| Učitel / ředitel | hotová hodina zdarma, jak objednat workshop | Objednat workshop · Stáhnout materiály |
| Partner (banka, fond, firma) | proč podpořit, za kolik, co dostane | Stáhnout one-pager · Domluvit schůzku |
| Lídr / řečník | co se od něj čeká, kolik času | Stát se mentorem |
| Novinář | fakta, kontakt, loga | Kontakt pro média |

## 2. Měřitelné cíle webu (2027)

| Metrika | Cíl |
| --- | --- |
| Objednávky workshopů z webu | 20 |
| Spuštěné hry z webu | 3 000 |
| Registrace na Summit | 300 (kapacita) + 100 náhradníků |
| Partnerské poptávky (formulář nebo stažení one-pageru) | 25 |
| Odběratelé newsletteru | 500 |
| Lighthouse (mobil) – výkon, přístupnost, SEO | ≥ 90 ve všech |

## 3. Mapa webu

```
/                         Domů
├── /hra                  Minihra „Prvních 10 let“ (odkaz do aplikace + liga)
├── /summit               Konference I4F Summit (fáze 2: program, řečníci, registrace)
├── /skoly                Pro školy a učitele (workshopy, materiály, objednávka)
├── /partneri             Pro partnery (proč, balíčky, etický kodex, kontakt)
├── /zapoj-se             Ambasadoři, lektoři, dobrovolníci, mentoři
├── /o-projektu           Mise, tým, Rada patronů, zprávy
├── /kontakt              Kontakty, média, formulář
├── /ochrana-osobnich-udaju
├── /cookies              (jen pokud budou použity nepovinné cookies)
└── /404
```

Aplikace minihry běží zvlášť na `hra.<domena>` (viz [game design](../minihra/01-game-design.md)). Web na ni odkazuje.

## 4. Fáze

| Fáze | Termín | Stránky a funkce |
| --- | --- | --- |
| **MVP** | do 31. 8. 2027 (před spuštěním v září nebo říjnu) | Domů, Hra, Pro školy (objednávka workshopu), Pro partnery (one-pager ke stažení, formulář), O projektu, Kontakt, Ochrana osobních údajů, newsletter |
| **Fáze 2** | se spuštěním (září nebo říjen 2027) | Summit: program, řečníci, registrace jednotlivců i škol; Zapoj se; liga minihry na webu |
| **Fáze 3** | po Summitu | archiv ročníku (fotky, aftermovie, výsledky), články „Peníze za 60 sekund“, výroční zpráva |

## 5. Obsah stránek (sekce shora dolů)

### Domů `/`
1. **Hero** – nadpis, podnadpis, 2 CTA (Zahrát si · Summit 2027), fotka studentů (skutečná, ne stock).
2. **Problém v číslech** – 3 karty s čísly a zdroji (PISA 15 %, 30 % odpoví na 3 otázky, 3/4 chtějí víc).
3. **Co děláme** – 3 pilíře: Učit se · Hrát · Potkat se.
4. **Minihra** – náhled obrazovky hry, „10 minut, 10 let života“, CTA Zahrát si.
5. **Summit 2027** – datum, místo, „300 studentů, 20 lídrů“, odpočet, CTA (MVP: Chci vědět první → newsletter).
6. **Pro školy** – workshop zdarma, 45/90 min, CTA Objednat.
7. **Partneři** – loga (zatím prázdné: „Staňte se prvním partnerem“).
8. **FAQ** – 5 otázek.
9. **Newsletter** – e-mail + souhlas.
10. **Patička** – kontakty, sítě, odkazy na GDPR, „Projekt studentů z Plzeňského kraje“ [DOPLNIT ověřit formulaci].

### Hra `/hra`
Popis hry, 3 kroky „jak se hraje“, režimy (Junior, Standard, Liga), CTA Hrát, sekce Pro učitele (kód třídy, metodika ke stažení), upozornění „nejde o investiční doporučení“.

### Summit `/summit`
MVP: teaser + odběr novinek. Fáze 2: datum a místo, pro koho, program (tabulka), řečníci a lídři (karty), jak se dostat na Summit (škola / liga / Challenge / registrace), registrační formulář, pravidla (žádný prodej, souhlasy nezletilých), FAQ, mapa.

### Pro školy `/skoly`
Moduly workshopů (tabulka z podkladů), jak workshop probíhá, kdo ho vede, co škola potřebuje (projektor, 45/90 min), formulář objednávky, materiály ke stažení (metodika k minihře), reference (až budou).

### Pro partnery `/partneri`
Proč I4F (čísla + cílovka), co partner dostane, balíčky (bez cen na webu – ceny jen v one-pageru), etický kodex, CTA Stáhnout one-pager a Domluvit schůzku (formulář).

### Zapoj se `/zapoj-se`
Role: ambasador na škole, student-lektor, dobrovolník na Summit, mentor (pro lídry). Každá role: co dělá, kolik času, co získá. Jeden formulář s výběrem role.

### O projektu `/o-projektu`
Příběh (proč vzniklo), mise a vize, tým (foto + role), Rada patronů, odborný garant, právní forma a IČO (po založení spolku), transparentní účet.

### Kontakt `/kontakt`
E-mail, sítě, kontakt pro média, formulář, fakturační údaje (po založení spolku).

## 6. Formuláře

| Formulář | Pole | Kam jde |
| --- | --- | --- |
| Newsletter | e-mail, typ (student / učitel / partner / jiné), souhlas | tabulka `newsletter_subscribers` + potvrzovací e-mail (double opt-in) |
| Objednávka workshopu | škola, město, jméno a e-mail učitele, ročník, počet žáků, preferovaný modul, termín, poznámka | `workshop_requests` + e-mail týmu |
| Partnerská poptávka | firma, jméno, pozice, e-mail, telefon (nepovinné), zájem o balíček, zpráva | `partner_leads` + e-mail týmu |
| Zapoj se | jméno, e-mail, škola, ročník, role, motivace (krátce), 18+ ano/ne | `volunteers` |
| Registrace na Summit (fáze 2) | jméno, e-mail, škola, ročník, 18+ ano/ne, souhlas zákonného zástupce (pokud ne 18+), souhlas s focením, dietní omezení (nepovinné) | `summit_registrations` |

Všechny formuláře: ochrana proti spamu (honeypot + limit odeslání), srozumitelná chybová hláška, potvrzení po odeslání, odkaz na zásady ochrany osobních údajů. Žádné předvyplněné souhlasy.

## 7. Co je potřeba dodat (checklist)

- [ ] Doména (invest4future.cz nebo i4f.cz – ověřit dostupnost) a e-mail (např. ahoj@…)
- [ ] Logo (wordmark I4F) ve SVG, světlá a tmavá verze, favicon
- [ ] Fotky týmu a studentů (s písemným souhlasem; u nezletilých souhlas zákonného zástupce)
- [ ] Datum a místo Summitu
- [ ] Jména a fotky lídrů (až po potvrzení a jejich souhlasu)
- [ ] Loga partnerů (po podpisu smlouvy)
- [ ] Metodika k minihře (PDF) pro učitele
- [ ] Partnerský one-pager jako PDF (zdroj: [docs/02-partnersky-one-pager.md](../docs/02-partnersky-one-pager.md))
- [ ] Údaje spolku (název, IČO, sídlo) do patičky a zásad GDPR – po zápisu do rejstříku
- [ ] Odkazy na Instagram, TikTok, LinkedIn
