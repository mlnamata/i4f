# Web I4F – design brief a vizuální identita

## 1. Charakter značky

I4F je **sebevědomý student, ne banka**. Vypadá jako dobře udělaný studentský magazín o penězích: velká typografie, výrazná čísla, skutečné fotky lidí. Nesmí působit jako bankovní reklama ani jako web vygenerovaný AI.

| Ano | Ne |
| --- | --- |
| velká čísla a fakta jako vizuální prvek | grafy rostoucí šipkou nahoru, mince, prasátka |
| skutečné fotky studentů a lídrů | stock fotky podávání rukou a lidí v oblecích |
| jedna výrazná akcentová barva | duhové přechody, glassmorphism, rozmazané barevné bubliny |
| klidné plochy, jasná mřížka | emoji jako ikony, dekorativní 3D objekty |
| přímý a lehce vtipný tón | „revoluční“, „unikátní“, „zbohatni“ |

## 2. Barvy

Všechny kombinace textu a pozadí níže splňují WCAG 2.2 AA (kontrast ≥ 4,5 : 1 pro běžný text). Hodnoty jsou ověřené výpočtem, viz tabulka kontrastů.

| Token | Hex | Použití |
| --- | --- | --- |
| `ink` | `#0B1F1A` | hlavní text, tmavé sekce (hero, Summit) |
| `primary` | `#127A5A` | primární tlačítka, odkazy, aktivní stavy |
| `primary-hover` | `#0E6249` | hover primárních tlačítek |
| `lime` | `#C6F432` | akcent: zvýraznění čísel, tlačítko na tmavém pozadí, podtržení. **Nikdy jako barva textu na světlém pozadí.** |
| `bg` | `#F6F8F5` | pozadí stránky |
| `surface` | `#FFFFFF` | karty, formuláře |
| `muted` | `#4A5A55` | vedlejší text, popisky |
| `border` | `#D9E0DC` | okraje karet a polí |
| `error` | `#B42318` | chyby formulářů |
| `warning` | `#B54708` | upozornění |

**Pravidlo 60–30–10:** 60 % světlé plochy (`bg`, `surface`), 30 % `ink` (text, tmavé sekce), 10 % akcenty (`primary`, `lime`). Na jedné obrazovce je jen jeden výrazný lime prvek.

**Ověřené kontrasty (vypočteno podle WCAG):**

| Text / pozadí | Kontrast | Splňuje |
| --- | --- | --- |
| `ink` na `bg` | 16,05 : 1 | AAA |
| `muted` na `bg` | 6,82 : 1 | AA |
| `muted` na `surface` | 7,28 : 1 | AAA |
| bílá na `primary` | 5,31 : 1 | AA |
| bílá na `primary-hover` | 7,34 : 1 | AAA |
| `primary` na `surface` (odkaz) | 5,31 : 1 | AA |
| `primary` na `bg` (odkaz) | 4,97 : 1 | AA |
| `ink` na `lime` | 13,38 : 1 | AAA |
| `lime` na `ink` | 13,38 : 1 | AAA |
| `bg` na `ink` | 16,05 : 1 | AAA |
| `error` na `surface` | 6,57 : 1 | AA |
| `warning` na `surface` | 5,43 : 1 | AA |

(Přesné hodnoty generuje skript `web/tools/contrast.py`. Při změně barvy ho spusť znovu.)

## 3. Typografie

| Role | Písmo | Řez | Velikost desktop / mobil | Řádkování |
| --- | --- | --- | --- | --- |
| H1 | Manrope | 800 | 56 / 36 px | 1,05 |
| H2 | Manrope | 700 | 40 / 28 px | 1,15 |
| H3 | Manrope | 700 | 24 / 20 px | 1,25 |
| Velké číslo (statistika) | Manrope | 800 | 72 / 48 px | 1,0 |
| Tělo | Inter | 400 | 18 / 16 px | 1,6 |
| Malý text, popisky | Inter | 500 | 14 px | 1,5 |
| Tlačítko | Inter | 600 | 16 px | 1 |

- Obě písma jsou zdarma (Google Fonts) a podporují češtinu – načítat **subset latin-ext**, self-hostovat přes `@fontsource` (rychlost + GDPR, žádné volání na Google).
- Max. šířka odstavce 68 znaků. Max. 2 řezy na obrazovce v jednom písmu.

## 4. Prostor, tvary, stíny

- **Mřížka:** 12 sloupců, max. šířka obsahu 1200 px, okraje 24 px (mobil 16 px).
- **Rozestupy:** násobky 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96). Mezi sekcemi 96 px (mobil 64 px).
- **Zaoblení:** 8 px (pole, malé karty), 16 px (velké karty, obrázky), 999 px (tlačítka a štítky).
- **Stíny:** skoro žádné. Hloubku dělá okraj `border` 1 px. Jediný stín: `0 1px 2px rgb(11 31 26 / 0.06)` u karet při hoveru.

## 5. Komponenty

| Komponenta | Popis |
| --- | --- |
| Tlačítko primární | `primary` pozadí, bílý text, pill, výška 48 px; hover `primary-hover` |
| Tlačítko na tmavém pozadí | `lime` pozadí, `ink` text |
| Tlačítko sekundární | průhledné, okraj 1,5 px `ink`, text `ink` |
| Karta statistiky | velké číslo (Manrope 800) + jedna věta + zdroj (malý text, odkaz) |
| Karta pilíře | ikona (Lucide, tah 1,5), nadpis H3, 2 věty |
| Tabulka modulů | řádky s ano/ne jako štítky, na mobilu se mění na karty |
| Odpočet do Summitu | dny · hodiny, bez sekund (zbytečně neruší) |
| Logo wall partnerů | loga v šedé (`muted`), barevně na hover; prázdný stav s CTA |
| FAQ | akordeon (`<details>`), jedna otevřená otázka naráz není nutná |
| Formulářové pole | výška 48 px, popisek nad polem (ne placeholder místo popisku), chyba pod polem v `error` |
| Patička | tmavá (`ink`), text `bg`, odkazy podtržené |

**Ikony:** [Lucide](https://lucide.dev), tah 1,5 px, velikost 24 px. Žádné emoji.

## 6. Logo (zadání pro grafika)

- Wordmark **I4F** v Manrope 800, číslice **4** zvýrazněná `lime` (na tmavém) nebo `primary` (na světlém).
- Plná verze: „I4F“ + pod ním „Invest4Future“ (Inter 600, prostrkané +4 %).
- Varianty: světlá, tmavá, jednobarevná; favicon jen „4“ v kruhu.
- Logo musí fungovat i černobíle a v 16 px.

## 7. Fotky

- Skuteční studenti při workshopu, na Summitu, při hraní hry. Přirozené světlo, lidé v pohybu, ne pózování.
- Do spuštění webu: fotky týmu z testovacího workshopu v červnu 2027. Žádné stock fotky lidí.
- U každé fotky s lidmi písemný souhlas (u nezletilých souhlas zákonného zástupce).
- Formát WebP/AVIF, max. 200 kB, vždy `alt` text.

## 8. Přístupnost a pohyb

- Cíl **WCAG 2.2 AA**.
- Viditelný fokus: obrys 2 px `primary` s odsazením 2 px (na tmavém `lime`).
- Klikací plochy min. 44 × 44 px.
- Animace jen krátké (150–250 ms) a jen `opacity`/`transform`. Respektovat `prefers-reduced-motion` (pak bez animací).
- Web funguje od šířky 360 px bez vodorovného posunu.

## 9. Tokeny pro Tailwind

```ts
// tailwind.config.ts – výřez
import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F1A",
        primary: { DEFAULT: "#127A5A", hover: "#0E6249" },
        lime: "#C6F432",
        bg: "#F6F8F5",
        surface: "#FFFFFF",
        muted: "#4A5A55",
        border: "#D9E0DC",
        error: "#B42318",
        warning: "#B54708",
      },
      fontFamily: {
        display: ['"Manrope Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
      },
      borderRadius: { card: "16px", field: "8px" },
      maxWidth: { content: "1200px", prose: "68ch" },
    },
  },
  plugins: [],
} satisfies Config;
```
