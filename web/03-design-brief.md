# Web I4F – design brief a vizuální identita

Zkrácená verze pro grafiky a partnery je [design manuál v PDF](public/materialy/design-manual.pdf).

## 1. Nápad: doklady a mince

S penězi se člověk potkává na papírech: výplatní páska, smlouva, účtenka, výpis, reklama na půjčku. Jsou schválně nečitelné. I4F je bere vážně, **zvýrazní v nich to důležité** a zbytek nechá být.

- **Doklad** je základní obrázek webu. Každá lekce má svůj, chybové stránky taky: 404 je účtenka, pád webu platební terminál, údržba bankomat, potvrzení novinek trvalý příkaz.
- **Mince** znamená rozhodnutí. Na úvodu padají na účet a návštěvník z nich platí nájem.
- **Délky odpovídají číslům.** Pruh výplaty, dvacet lavic, 90 minut hodiny i skóre hry se kreslí v přesném poměru.
- Celé barevné plochy od kraje ke kraji a obří zúžené nadpisy verzálkami.

Inspirace: energie studentských volebních webů, hlavně [sppk-five.vercel.app](https://sppk-five.vercel.app). Obsah, barvy, tvary i fotky jsou vlastní.

## 2. Barvy

| Token | Hex | Význam v penězích | Kde na webu |
| --- | --- | --- | --- |
| `green` | `#00694C` | rezerva | hlavička, úvod, hra, kvíz |
| `yellow` | `#FFE033` | zvýrazněné místo, mince | hlavní tlačítko, zvýrazňovač, lekce, novinky |
| `orange` | `#FF7A1A` | investice | Summit, partneři |
| `pink` | `#F9A8C6` | zábava | školy |
| `ink` | `#10231C` | nutné výdaje | text, patička, tmavé sekce |
| `paper` | `#FFFFFF` | | pozadí, doklady |
| `mist` | `#EAF3E4` | | klidná sekce, proužky v tabulkách |
| `border` | `#B7CBBB` | co zbývá | prázdné místo v grafech |
| `muted` | `#465A4F` | | poznámky a zdroje |
| `error` | `#BF2418` | dluhy | chyby, reklama na půjčku |

**Pravidla:** sousední sekce mají různou barvu. Stejná položka peněz má všude stejnou barvu, na webu, ve hře i v tisku. Barva nikdy nestojí bez popisku. Bílý doklad na bílé ploše má obrys `ink`.

| Text / pozadí | Kontrast | Splňuje |
| --- | --- | --- |
| `ink` na `paper` | 16,42 : 1 | AAA |
| `ink` na `mist` | 14,41 : 1 | AAA |
| `ink` na `yellow` | 12,48 : 1 | AAA |
| `ink` na `orange` | 6,29 : 1 | AA |
| `ink` na `pink` | 8,95 : 1 | AAA |
| `ink` na `border` | 9,59 : 1 | AAA |
| `muted` na `paper` | 7,41 : 1 | AAA |
| `muted` na `mist` | 6,50 : 1 | AA |
| `paper` na `ink` | 16,42 : 1 | AAA |
| `yellow` na `ink` | 12,48 : 1 | AAA |
| `pink` na `ink` | 8,95 : 1 | AAA |
| `paper` na `green`, `green` na `paper` | 6,72 : 1 | AA |
| `yellow` na `green` | 5,11 : 1 | AA |
| `green` na `mist` | 5,90 : 1 | AA |
| `error` na `paper`, `paper` na `error` | 6,03 : 1 | AA |
| `error` na `mist` | 5,30 : 1 | AA |
| `error` na `yellow` | 4,59 : 1 | AA |

**Zakázané dvojice:** `ink`, `orange` a `pink` na `green`, `muted` na `border`.

Hodnoty počítá `python3 web/tools/contrast.py` a skončí chybou, když některá klesne pod 4,5 : 1. Barvy jsou na jednom místě v [`design/tokens.ts`](design/tokens.ts), bere je web i hra. Tisk je má v [`tisk/styl.css`](tisk/styl.css) a shodu hlídá test.

## 3. Písmo

Jediná rodina **Archivo** (variabilní, licence SIL OFL), tučnost 400–900 a šířka 62–100 %.

| Role | Řez | Velikost | Řádkování |
| --- | --- | --- | --- |
| H1 | 900, šířka 62–66 %, verzálky | od 50 px na mobilu do 116 px na počítači | 1,02–1,1 |
| H2 | 900, šířka 66 %, verzálky | 38–72 px | 1 |
| H3, částky | 800, šířka 72 % | 24–48 px | 1 |
| Perex | 400 | 18–22 px | 1,375 |
| Text | 400 | 17–18 px | 1,5 |
| Poznámka | 400 | 15 px, menší text nepoužíváme | 1,5 |

- Písmo je zmenšené na češtinu a leží u nás v [`design/fonts/`](design/fonts). Nové znaky přidá `python3 web/tools/fonts.py`.
- Nadpis se zvýrazňovačem potřebuje řádkování 1,1, jinak do něj narazí háčky.
- Jednopísmenné předložky a čísla s jednotkou drží pohromadě [`design/nbsp.ts`](design/nbsp.ts). V textech se píšou obyčejné mezery.

## 4. Tvary

| Tvar | Třída | Použití |
| --- | --- | --- |
| Zvýrazňovač | `<mark>` | jedno až dvě slova v nadpisu nebo výsledná částka |
| Proužkovaný papír | `.bars` | řádky s částkami |
| Utržený okraj | `.tear` | účtenky, karta události, výsledek |
| Razítko | `.stamp` | stav: hotovo, přijato, ještě neotevřeno |
| List na stole | `.sheet` | doklady lekcí, mírně natočené |
| Mince | `.coin-in` | úvod a hra |

- Šířka obsahu 1320 px, vše zarovnané vlevo. Barevné plochy mají ostré rohy.
- Tlačítko je ovál, na sekci jen jedno. Další akce je podtržený odkaz.
- Natočení nejvýš 3° a jen u papírů, nikdy u textu ke čtení.
- Sekce se liší rozvržením. Stejné nesmí být dvakrát za sebou.

## 5. Komponenty

| Komponenta | Popis |
| --- | --- |
| `CoinJar` | 26 mincí, které odejdou na nájem a jídlo |
| `PayStrip` | volné peníze v přesném poměru, předěly se dají táhnout i ovládat šipkami |
| `Desk`, `Cover` | sedm lekcí jako doklady na stole, hotové mají razítko |
| `LessonPage`, `Lab`, `Quiz` | stavba lekce: doklad, zkoušení s posuvníkem, vysvětlení, tři otázky, úkol na dnešek, zdroje |
| `TryEvent` | skutečná událost z herního enginu |
| `ClassSeats` | podíl z průzkumu přepočtený na dvacet lavic, pod ním zdroj |
| `AskTable` | stůl na Summitu, šest otázek a jeden host |
| `Receipt` | účtenka pro 404 a novinky |
| `Terminal` | platební terminál pro pád stránky |
| `Form` | popisek nad polem, chyba bíle na `error`, po odeslání razítko a tři další kroky |

Ikony nepoužíváme. Když význam nejde říct slovem nebo tvarem, je potřeba přepsat text.

## 6. Stavy, na které se zapomíná

| Stav | Co návštěvník uvidí |
| --- | --- |
| Adresa neexistuje | účtenku č. 404 s nulovou částkou a radu k reklamaci |
| Stránka spadla | platební terminál, zelená klávesa ji načte znovu |
| Údržba | bankomat mimo provoz a radu, co dělat, když peníze nevydá skutečný |
| Formuláře ještě neběží | razítko Ještě neotevřeno a cestu k lekcím |
| Nenačetla se ochrana proti robotům | vysvětlení, vyplněný text zůstane |
| Starý odkaz z e-mailu | trvalý příkaz a možnost přihlásit se znovu |
| Hra: poškozená uložená hra | začne se nová, nic nespadne |
| Hra: liga bez serveru | vysvětlení, že se spustí s projektem |

Každý stav říká, co se stalo, co dělat dál, a přidá jednu užitečnou věc o penězích.

## 7. Co nesmíme, aby web nevypadal jako vygenerovaný

| Chyba | Co děláme místo toho |
| --- | --- |
| skoro černá s neonem, fialové přechody | barvy, z nichž každá něco znamená |
| Inter a Manrope | jedna výrazná rodina ve dvou šířkách |
| tři sloupce ikona, nadpis, věta | doklad, stůl nebo graf v měřítku |
| štítek nad každým nadpisem | nadpis stačí |
| tři obří procenta vedle sebe | dvacet lavic, čtenář si podíl spočítá očima |
| všechno v kartách se stínem | barevné plochy a papíry |
| obrázek mobilu s ukázkou aplikace | kousek hry, který jde rovnou hrát |
| otázky schované v rozbalovacím seznamu | otázky i odpovědi na stránce |
| hesla typu „Tři kroky, žádná nuda“ nebo „X, ne Y“ | co přesně děláme, pro koho a kdy |

Dál nepoužíváme: přechody, rozmazané bubliny, stíny, skleněné panely, emoji, stock fotky, postupné vyjíždění sekcí při posouvání.

**Test textu:** kdyby větu mohl mít na webu kdokoli jiný, přepsat ji. Každé tvrzení má číslo, jméno, místo nebo příklad. Co nevíme (datum Summitu, garant), napíšeme na rovinu.

## 8. Fotky

- Jen skutečné fotky z workshopů, hry a Summitu. Dokud nejsou, web je bez fotek.
- U každé fotky s lidmi písemný souhlas, u nezletilých souhlas zákonného zástupce.
- WebP nebo AVIF do 200 kB, vždy `alt`, ostré rohy, bez filtrů.

## 9. Přístupnost a pohyb

- Cíl **WCAG 2.2 AA**. Fokus je výrazný obrys, klikací plochy mají aspoň 44 × 44 px.
- Barva nikdy nenese význam sama, vždy je u ní text.
- Pohyb jen jako odpověď na akci nebo jednou při načtení (mince, účtenka). S `prefers-reduced-motion` žádný.
- Web funguje od šířky 320 px bez vodorovného posunu.

## 10. Tisk a sítě

Příručky, pracovní listy, plakát, prezentaci, jmenovky a šablony na sítě vyrábí `npm run pdf -w web`. Texty příruček jsou v `docs/`, vysázené stránky v [`tisk/`](tisk). Když text přeteče stránku, příkaz skončí chybou.
