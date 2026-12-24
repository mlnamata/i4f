# Web I4F – design brief a vizuální identita

Zkrácená verze pro grafiky a partnery je [design manuál v PDF](public/materialy/design-manual.pdf).

## 1. Nápad: klidný web, na kterém jsou vidět doklady

O penězích mluvíme se školami, bankami a rodiči, takže web musí působit klidně a přesně. Zajímavý je obsah, ne ozdoby.

- **Doklad** je základní obrázek webu: výplatní páska, smlouva, výpis z účtu. Každá lekce má svůj, chybové stránky taky: 404 je účtenka, pád webu platební terminál, údržba bankomat, potvrzení novinek trvalý příkaz.
- **Úvod** ukazuje první výplatu jako výpis přes fotku z prvního bytu.
- **Fotky** mají jeden styl: denní světlo, skutečné prostředí, ruce a papíry.
- **Délky odpovídají číslům.** Pruh výplaty, dvacet lavic, 90 minut hodiny i skóre hry se kreslí v přesném poměru.

Inspirace na začátku projektu: [sppk-five.vercel.app](https://sppk-five.vercel.app). Obsah, barvy, tvary i fotky jsou vlastní.

## 2. Barvy

| Token | Hex | Význam v penězích | Kde na webu |
| --- | --- | --- | --- |
| `green` | `#0B4F3C` | rezerva | tlačítka, jedna hlavní plocha na stránce, kvíz |
| `yellow` | `#FFD84D` | výsledná částka | tlačítko na zelené a tmavé, `<mark>` v dokladu, logo |
| `orange` | `#EE8A3C` | investice | jen grafy a pruhy s penězi |
| `pink` | `#EFB4C6` | zábava | jen grafy a pruhy s penězi |
| `ink` | `#14221C` | nutné výdaje | text, patička |
| `paper` | `#FFFFFF` | | pozadí, panely |
| `mist` | `#F2F5F1` | | úvod stránky a každá druhá sekce |
| `border` | `#CBD5CD` | co zbývá | tenké linky, prázdné místo v grafech |
| `muted` | `#55645C` | | perex, poznámky, okraje polí |
| `error` | `#B3261E` | dluhy | chyby, reklama na půjčku |

**Pravidla:** stránku drží bílá a `mist`, plná zelená je na ní nejvýš jednou a k tomu kvíz nebo patička. Růžová a oranžová nikdy netvoří pozadí sekce. Stejná položka peněz má všude stejnou barvu, na webu, ve hře i v tisku. Barva nikdy nestojí bez popisku. Výjimka v tisku: jmenovky na Summit jsou barevné, protože barva říká souhlas s focením.

| Text / pozadí | Kontrast | Splňuje |
| --- | --- | --- |
| `ink` na `paper` | 16,47 : 1 | AAA |
| `ink` na `mist` | 14,98 : 1 | AAA |
| `ink` na `yellow` | 11,90 : 1 | AAA |
| `ink` na `orange` | 6,54 : 1 | AA |
| `ink` na `pink` | 9,42 : 1 | AAA |
| `ink` na `border` | 10,93 : 1 | AAA |
| `muted` na `paper` | 6,24 : 1 | AA |
| `muted` na `mist` | 5,68 : 1 | AA |
| `paper` na `ink` | 16,47 : 1 | AAA |
| `yellow` na `ink` | 11,90 : 1 | AAA |
| `pink` na `ink` | 9,42 : 1 | AAA |
| `paper` na `green`, `green` na `paper` | 9,55 : 1 | AAA |
| `yellow` na `green` | 6,91 : 1 | AA |
| `green` na `mist` | 8,69 : 1 | AAA |
| `error` na `paper`, `paper` na `error` | 6,54 : 1 | AA |
| `error` na `mist` | 5,95 : 1 | AA |
| `error` na `yellow` | 4,73 : 1 | AA |

**Zakázané dvojice:** `ink`, `orange` a `pink` na `green`, `muted` na `border`.

Hodnoty počítá `python3 web/tools/contrast.py` a skončí chybou, když některá klesne pod 4,5 : 1. Barvy jsou na jednom místě v [`design/tokens.ts`](design/tokens.ts), bere je web i hra. Tisk je má v [`tisk/styl.css`](tisk/styl.css) a shodu hlídá test.

## 3. Písmo

Jediná rodina **Archivo** (variabilní, licence SIL OFL). Nadpisy píšeme běžnou velikostí písmen, verzálky nepoužíváme.

| Role | Řez | Velikost | Řádkování |
| --- | --- | --- | --- |
| H1 | 700, šířka 88 % | 40–68 px, na úvodu až 84 px | 1,08 |
| H2 | 700, šířka 88 % | 30–46 px | 1,08 |
| H3 | 700, šířka 88 % | 22 px | 1,2 |
| Částky | 700, šířka 86 % | podle významu | 1 |
| Perex | 400, `muted` | 18–20 px | 1,5 |
| Text | 400 | 17–18 px | 1,5 |
| Poznámka | 400 | 15 px, menší text nepoužíváme | 1,5 |

- Písmo je zmenšené na češtinu a leží u nás v [`design/fonts/`](design/fonts). Nové znaky přidá `python3 web/tools/fonts.py`.
- V nadpisu se nic nezvýrazňuje barvou ani podkladem.
- Jednopísmenné předložky a čísla s jednotkou drží pohromadě [`design/nbsp.ts`](design/nbsp.ts). V textech se píšou obyčejné mezery.

## 4. Tvary

| Tvar | Třída | Použití |
| --- | --- | --- |
| Panel | `.panel` | bílá plocha s tenkou linkou, doklad, formulář |
| Výpis | `.bars` | řádky s částkami oddělené linkou |
| Zvýrazněná částka | `<mark>` | výsledek výpočtu nebo údaj v dokladu |
| Stav | `.stamp` | hotovo, přijato, ještě neotevřeno |
| Utržený okraj | `.tear` | jen účtenka na 404 a v novinkách |

- Šířka obsahu 1320 px, vše zarovnané vlevo.
- Zaoblení: tlačítka a pole 8 px, panely a fotky 12 px. Linky 1 px. Nic se nenaklání a nic nemá stín.
- Na sekci jen jedno tlačítko. Další akce je podtržený odkaz.
- Sekce se liší rozvržením. Stejné nesmí být dvakrát za sebou.

## 5. Komponenty

| Komponenta | Popis |
| --- | --- |
| `Payday` | první výplata jako výpis z účtu, částky bere z hry |
| `Photo` | ilustrační snímek ve dvou velikostech, popisy jsou v `app/content/foto.ts` |
| `PageHero` | úvod stránky: vlevo slib a jedna akce, vpravo fotka nebo doklad |
| `PayStrip` | volné peníze v přesném poměru, předěly se dají táhnout i ovládat šipkami |
| `Desk`, `Cover` | sedm lekcí v mřížce, každá se svým dokladem, hotové mají štítek |
| `LessonPage`, `Lab`, `Quiz` | stavba lekce: doklad, zkoušení s posuvníkem, vysvětlení, tři otázky, úkol na dnešek, zdroje |
| `TryEvent` | skutečná událost z herního enginu |
| `ClassSeats` | podíl z průzkumu přepočtený na dvacet lavic, pod ním zdroj |
| `AskTable` | stůl na Summitu, šest otázek a jeden host |
| `Receipt` | účtenka pro 404 a novinky |
| `Terminal` | platební terminál pro pád stránky |
| `Form` | popisek nad polem, chyba bíle na `error`, po odeslání stav a tři další kroky |

Ikony nepoužíváme. Když význam nejde říct slovem nebo tvarem, je potřeba přepsat text.

## 6. Stavy, na které se zapomíná

| Stav | Co návštěvník uvidí |
| --- | --- |
| Adresa neexistuje | účtenku č. 404 s nulovou částkou a radu k reklamaci |
| Stránka spadla | platební terminál, zelená klávesa ji načte znovu |
| Údržba | bankomat mimo provoz a radu, co dělat, když peníze nevydá skutečný |
| Formuláře ještě neběží | štítek Ještě neotevřeno a cestu k lekcím |
| Nenačetla se ochrana proti robotům | vysvětlení, vyplněný text zůstane |
| Starý odkaz z e-mailu | trvalý příkaz a možnost přihlásit se znovu |
| Hra: poškozená uložená hra | začne se nová, nic nespadne |
| Hra: liga bez serveru | vysvětlení, že se spustí s projektem |

Každý stav říká, co se stalo, co dělat dál, a přidá jednu užitečnou věc o penězích.

## 7. Co nesmíme, aby web nevypadal jako vygenerovaný

| Chyba | Co děláme místo toho |
| --- | --- |
| skoro černá s neonem, fialové přechody | bílá a jedna tmavě zelená, další barvy jen v grafech |
| Inter a Manrope | jedna rodina, mírně zúžené nadpisy |
| tři sloupce ikona, nadpis, věta | doklad, fotka nebo graf v měřítku |
| štítek nad každým nadpisem | nadpis stačí |
| tři obří procenta vedle sebe | dvacet lavic, čtenář si podíl spočítá očima |
| všechno v kartách se stínem | tenké linky a bílé místo |
| obrázek mobilu s ukázkou aplikace | kousek hry, který jde rovnou hrát |
| otázky schované v rozbalovacím seznamu | otázky i odpovědi na stránce |
| hesla typu „Tři kroky, žádná nuda“ nebo „X, ne Y“ | co přesně děláme, pro koho a kdy |

Dál nepoužíváme: přechody, rozmazané bubliny, stíny, skleněné panely, emoji, postupné vyjíždění sekcí při posouvání.

**Test textu:** kdyby větu mohl mít na webu kdokoli jiný, přepsat ji. Každé tvrzení má číslo, jméno, místo nebo příklad. Co nevíme (datum Summitu, garant), napíšeme na rovinu.

## 8. Fotky

- Než vzniknou vlastní, používáme **ilustrační obrázky vytvořené umělou inteligencí**. V patičce to na každé stránce přiznáváme a nikdy je nevydáváme za naši akci.
- Nikomu na nich není vidět do tváře, není na nich čitelný text ani cizí logo.
- Styl: denní světlo zboku, přirozené barvy, skutečná česká třída, byt nebo sál. Žádné úsměvy do kamery.
- Po prvním workshopu je nahradíme skutečnými. Stačí uložit soubory pod stejným jménem do [`public/img/`](public/img) a upravit popis ve [`foto.ts`](app/content/foto.ts).
- U skutečné fotky s lidmi písemný souhlas, u nezletilých souhlas zákonného zástupce.
- WebP ve velikostech 800 a 1600 px, do 200 kB, vždy `alt`, bez filtrů.

## 9. Přístupnost a pohyb

- Cíl **WCAG 2.2 AA**. Fokus je výrazný obrys, klikací plochy mají aspoň 44 × 44 px.
- Barva nikdy nenese význam sama, vždy je u ní text.
- Pohyb jen jako odpověď na akci nebo jednou při načtení (účtenka na 404). S `prefers-reduced-motion` žádný.
- Web funguje od šířky 320 px bez vodorovného posunu.

## 10. Tisk a sítě

Příručky, pracovní listy, plakát, prezentaci, jmenovky a šablony na sítě vyrábí `npm run pdf -w web`. Texty příruček jsou v `docs/`, vysázené stránky v [`tisk/`](tisk). Když text přeteče stránku, příkaz skončí chybou.
