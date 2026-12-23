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
├── /nauc-se              Sedm lekcí: vyplatni-paska, brigada, rozpocet, pujcka, sporeni, investovani, podvody
│   └── /slovnicek        Pojmy jednou větou
├── /hra                  O hře „Prvních 10 let“
├── /hrat/                Samotná hra (vlastní aplikace na stejné doméně)
├── /summit               Konference I4F Summit (fáze 2: program, řečníci, registrace)
├── /skoly                Pro školy a učitele (workshopy, objednávka)
├── /partneri             Pro partnery (proč, balíčky, etický kodex, poptávka)
├── /zapoj-se             Ambasadoři, lektoři, dobrovolníci, mentoři
├── /ke-stazeni           Průvodce, pracovní listy, prezentace, plakát, příručky
├── /o-projektu           Mise, tým, zprávy
├── /kontakt              Kontakty, média, formulář
├── /ochrana-osobnich-udaju
├── /newsletter           potvrzení a zrušení odběru z e-mailu
├── /udrzba               stránka pro plánovaný výpadek
└── /404
```

## 4. Fáze

| Fáze | Termín | Stránky a funkce |
| --- | --- | --- |
| **MVP** | do 31. 8. 2027 (před spuštěním v září nebo říjnu) | Domů, Hra, Pro školy (objednávka workshopu), Pro partnery (one-pager ke stažení, formulář), O projektu, Kontakt, Ochrana osobních údajů, newsletter, sedm lekcí, Ke stažení |
| **Fáze 2** | se spuštěním (září nebo říjen 2027) | Summit: program, řečníci, registrace jednotlivců i škol; Zapoj se; liga minihry na webu |
| **Fáze 3** | po Summitu | archiv ročníku (fotky, aftermovie, výsledky), články „Peníze za 60 sekund“, výroční zpráva |

## 5. Obsah stránek (sekce shora dolů)

### Domů `/`
1. **Úvod** – „Na pásce 26 tisíc. Zbyde ti devět.“ Návštěvník zaplatí z mincí nájem a jídlo. Tlačítko Zahrát si hru.
2. **Rozcestník** – Studuju, Učím, Jsem z firmy.
3. **Co s těmi devíti tisíci** – tažením předělů rozdělí peníze a vidí jmění po deseti letech.
4. **Sedm papírů** – lekce jako doklady na stole.
5. **Ukázka hry** – jedna událost, hratelná přímo na stránce.
6. **Třída o dvaceti lidech** – tři čísla z průzkumů jako lavice, u každého zdroj, odkaz na workshop.
7. **Summit** – stůl s jedním hostem a šesti otázkami.
8. **Otázky a novinky** – pět otázek s odpověďmi, odběr novinek.

### Lekce `/nauc-se/*`
Každá má stejnou stavbu: skutečný doklad, místo na vyzkoušení (posuvník, obálky, třídění zpráv), krátké vysvětlení, tři otázky, úkol na dnešek a zdroje. Hotové lekce si pamatuje jen prohlížeč. Zákonná čísla jsou na jednom místě v `app/content/cisla.ts`, kontrolují se každý prosinec.

### Hra `/hra`
Ukázka události, jak vypadá jedno kolo, z čeho se počítá skóre (přímo z enginu), tři režimy, metodika pro učitele, upozornění „nejde o investiční doporučení“.

### Summit `/summit`
MVP: stůl s hostem, den v měřítku, jak se dostat dovnitř, odběr novinek. Fáze 2: datum a místo, řečníci, registrace, mapa.

### Pro školy `/skoly`
90 minut v měřítku, moduly, co škola potřebuje, objednávka, materiály.

### Pro partnery `/partneri`
Proč I4F, co partner dostane, balíčky (ceny jen v one-pageru), etický kodex, poptávka.

### Zapoj se `/zapoj-se`
Čtyři role podle času, u každé co dělá a co z toho má. Jeden formulář.

### Ke stažení `/ke-stazeni`
Tři skupiny: studenti, učitelé, tým a mentoři. Náhled první strany, bez zadávání e-mailu.

### O projektu `/o-projektu`, Kontakt `/kontakt`
Proč vznikl, tým, garant a právní forma (po založení spolku). E-mail, sítě, média, formulář.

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
- [x] Logo ve SVG, světlá, tmavá a jednobarevná verze, favicon
- [ ] Fotky týmu a studentů (s písemným souhlasem; u nezletilých souhlas zákonného zástupce)
- [ ] Datum a místo Summitu
- [ ] Jména a fotky lídrů (až po potvrzení a jejich souhlasu)
- [ ] Loga partnerů (po podpisu smlouvy)
- [x] Metodika, pracovní listy, prezentace, plakát a příručky (PDF)
- [ ] Partnerský one-pager: PDF je v `docs/pdf/`, chybí potvrdit ceny a doplnit kontakt
- [ ] Údaje spolku (název, IČO, sídlo) do patičky a zásad GDPR – po zápisu do rejstříku
- [ ] Odkazy na Instagram, TikTok, LinkedIn
