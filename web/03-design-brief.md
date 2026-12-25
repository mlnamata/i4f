# Web I4F – design brief a vizuální identita

Zkrácená verze pro grafiky a partnery je [design manuál v PDF](public/materialy/design-manual.pdf).

## 1. Nápad: jedna věc na plné barvě

O penězích se mluví těžko, o rozbitém mobilu lehce. Web, hra i tisk proto stojí na předmětech, které má každý doma, vyfocených na plné barvě.

- **Jeden předmět, jedna barva, obří nadpis.** Půjčka je bankovka na háčku, rezerva deštník nad mincemi, podvod balík v pasti na myši. Obrázek má říct pointu dřív, než si člověk přečte větu.
- **Plochy jdou od kraje ke kraji.** Stránka je složená z barevných políček vedle sebe, bez karet, rámečků a mezer.
- **Nadpisy mají řez loga.** Nejtučnější a nejužší Archivo, velká písmena.
- **Tvář značky** je student, který si dlouhou účtenkou zakrývá obličej. Je na úvodu a na 404, na účtence jsou skutečná čísla.
- **Délky odpovídají číslům.** Pruh výplaty, dvacet lavic i skóre hry se kreslí v přesném poměru.

Inspirace na začátku projektu: [sppk-five.vercel.app](https://sppk-five.vercel.app). Obsah, barvy, tvary i obrázky jsou vlastní.

## 2. Barvy

Hlavní barva je **oranžová s tmavým textem**. Barvy mají jméno podle role, ne podle odstínu, takže jde celá paleta vyměnit jedním příkazem.

| Token | Hex | Kde |
| --- | --- | --- |
| `brand` | `#FF7F1F` | první plocha: úvod, titulní strany, obrázky na oranžové |
| `onbrand` | `#1B2230` | text a linky na `brand` |
| `brandtext` | `#AD4200` | oranžový text a linky na světlé ploše |
| `button` | `#FF7F1F` | hlavní tlačítko, text `onbutton` |
| `accent` | `#FFFFFF` | tlačítko a zvýraznění na `brand` |
| `spark` | `#FF7F1F` | čtyřka v logu, tlačítko a obrys fokusu na tmavé ploše |
| `mark` | `#FFDDBF` | broskvová plocha pro text a formuláře, `<mark>` |
| `ink` | `#1B2230` | plocha, text, hlavička a patička; v grafech **nutné výdaje** |
| `reserve` | `#0F5E4A` | plocha; v grafech **rezerva**, dobrý výsledek, stav hotovo |
| `invest` | `#FF9A4D` | v grafech **investice** |
| `fun` | `#F3BFD0` | plocha; v grafech **zábava** |
| `error` | `#B01235` | v grafech **dluhy**, chyby, reklama na půjčku |
| `paper` | `#FFFFFF` | pozadí pod delší text, panely |
| `mist` | `#FFF0E2` | světlejší broskvová, pozadí e-mailů |
| `border` | `#CFD4DD` | jen prázdné místo v grafech |
| `muted` | `#565E6C` | drobné poznámky na bílé |

**Pravidla:** plochy jsou čtyři (oranžová, růžová, zelená, inkoust) a střídají se s bílou a broskvovou. Dvě stejné nestojí pod sebou. Na oranžové, růžové a broskvové je text tmavý, na zelené a inkoustové bílý. Text nikdy není šedý na barvě. Stejná položka peněz má všude stejnou barvu, na webu, ve hře i v tisku. Barva nikdy nestojí bez popisku.

Barva plochy patří k obrázku: ke každému předmětu ji určuje [`design/veci.ts`](design/veci.ts), aby snímek plynule navázal na okolí.

Výjimka v tisku: jmenovky na Summit mají pevné barvy, protože říkají souhlas s focením. Žlutá smí na fotku, růžová ne, oranžová je tým.

| Text / pozadí | Kontrast | Splňuje |
| --- | --- | --- |
| `ink` na `paper` | 15,93 : 1 | AAA |
| `ink` na `mist` | 14,27 : 1 | AAA |
| `ink` na `mark` | 12,40 : 1 | AAA |
| `ink` na `invest` | 7,57 : 1 | AAA |
| `ink` na `fun` | 9,99 : 1 | AAA |
| `muted` na `paper` | 6,54 : 1 | AA |
| `muted` na `mist` | 5,86 : 1 | AA |
| `onbrand` na `brand` | 6,30 : 1 | AA |
| `onbutton` na `button` | 6,30 : 1 | AA |
| `brandtext` na `paper` | 5,91 : 1 | AA |
| `brandtext` na `mist` | 5,29 : 1 | AA |
| `brandtext` na `mark` | 4,60 : 1 | AA |
| `paper` na `ink` | 15,93 : 1 | AAA |
| `spark` na `ink` | 6,30 : 1 | AA |
| `paper` na `reserve` | 7,72 : 1 | AAA |
| `paper` na `error` | 7,04 : 1 | AAA |
| `error` na `mist` | 6,31 : 1 | AA |

### Varianty

Platí `pomeranc`. Ostatní palety zůstávají v souboru jako záloha. Předměty jsou vyfocené na barvách Pomeranče, takže přepnutí znamená nechat udělat obrázky znovu.

| Název | Vzhled |
| --- | --- |
| `pomeranc` | **Pomeranč.** Plná oranžová s tmavým textem. Nejvýraznější. |
| `noc` | **Oranžová a noční modrá.** Velké plochy tmavě modré, tlačítka a částky oranžové. Nejvíc připomíná banku. |
| `les` | **Oranžová a tmavě zelená.** Dosavadní zelené plochy, oranžová místo žluté a na tlačítkách. Nejmenší změna. |
| `cihla` | **Pálená oranžová.** Tmavší cihlová oranžová s bílým textem. Vážnější, méně křiklavá. |
| `zelena` | **Dosavadní zelená.** Tmavě zelená a žlutá, vzhled z prosince 2026. |

```bash
npm run barvy -- noc
```

Příkaz přepne web, hru, logo, ikony, náhledy na sítě, PDF i e-maily a ověří kontrast. Bez názvu varianty vypíše. Potom ještě `npm run check` a znovu nahrát funkci `submit-form` do Supabase.

Všechny palety jsou v [`design/barvy.json`](design/barvy.json). Kontrast počítá `python3 web/tools/contrast.py` a skončí chybou, když některá dvojice kterékoli varianty klesne pod 4,5 : 1.

## 3. Písmo

Jediná rodina **Archivo** (variabilní, licence SIL OFL).

| Role | Řez | Velikost | Řádkování |
| --- | --- | --- | --- |
| H1 | 900, šířka 62 %, velká písmena | 56–132 px | 0,98 |
| H2 | 900, šířka 62 %, velká písmena | 46–88 px | 0,98 |
| H3 | 800, šířka 68 %, malá písmena | 28–32 px | 1,08 |
| Obří číslo (`.huge`) | 900, šířka 62 % | podle významu, klidně 200 px | 0,85 |
| Částka v řádku (`.tight`) | 800, šířka 66 % | podle významu | 1 |
| Tlačítko | 800, šířka 70 % | 22 px | 1 |
| Perex | 400 | 18–20 px | 1,5 |
| Text | 400 | 17–18 px | 1,55 |
| Poznámka | 400 | 15 px, menší text nepoužíváme | 1,5 |

- Písmo je zmenšené na češtinu a leží u nás v [`design/fonts/`](design/fonts). Nové znaky přidá `python3 web/tools/fonts.py`.
- Háčky a čárky na velkých písmenech potřebují místo, řádkování nadpisu nejde pod 0,95. V tisku mají nadpisy o kousek větší mezery mezi slovy.
- V nadpisu se nic nezvýrazňuje barvou ani podkladem.
- Jednopísmenné předložky a čísla s jednotkou drží pohromadě [`design/nbsp.ts`](design/nbsp.ts). V textech se píšou obyčejné mezery.

## 4. Tvary

| Tvar | Kde | Použití |
| --- | --- | --- |
| Políčka | `Zed`, `Dlazdice` | mřížka ploch od kraje ke kraji, celé políčko je odkaz |
| Pruh | `Pruh` | půlka obrázek, půlka text, strany se střídají |
| Výpis | `.bars` | řádky s částkami, linka 2 px v barvě textu |
| Zvýrazněná částka | `<mark>` | výsledek výpočtu nebo údaj v dokladu |
| Stav | `.stamp` | hotovo, přijato, ještě neotevřeno |

- Plochy mají ostré rohy, tlačítka a pole 8 px. Nic nemá stín, stín je jen na snímku pod předmětem.
- Přechod je povolený jediný: hrana snímku se ztratí v barvě plochy.
- Na sekci jen jedno tlačítko. Další akce je podtržený odkaz.
- Sekce se liší rozvržením. Stejné nesmí být dvakrát za sebou.

## 5. Komponenty

| Komponenta | Popis |
| --- | --- |
| `Student` | student s účtenkou, řádky účtenky se zadávají jako text |
| `Ruka` | ruka s mobilem, na displeji je skutečná obrazovka hry |
| `Obrazek`, `Pruh` | předmět na barvě a pruh přes celou šířku |
| `Zed`, `Dlazdice` | mřížka políček |
| `Photo` | snímek lidí, popisy jsou v `app/content/foto.ts` |
| `PageHero` | úvod stránky: vlevo slib a jedna akce, vpravo předmět nebo fotka |
| `PayStrip` | výplata v pěti obálkách a pruh v přesném poměru, předěly jdou táhnout i ovládat šipkami |
| `Desk` | sedm lekcí, každá se svým předmětem, hotové mají štítek |
| `LessonPage`, `Lab`, `Quiz` | stavba lekce: předmět, zkoušení s posuvníkem, vysvětlení, tři otázky, úkol na dnešek, zdroje |
| `TryEvent` | skutečná událost z herního enginu |
| `ClassSeats` | podíl z průzkumu přepočtený na dvacet lavic, pod ním zdroj |
| `AskTable` | stůl na Summitu, šest otázek a jeden host |
| `Terminal` | platební terminál pro pád stránky |
| `Form` | popisek nad polem, chyba bíle na `error`, po odeslání stav a tři další kroky |

**Hra** používá stejné styly. Každá událost má vlastní snímek přes celou plochu, rozdělování výplaty obálky a výsledek obrázek podle toho, jak hra dopadla.

Ikony nepoužíváme. Když význam nejde říct slovem nebo předmětem, je potřeba přepsat text.

## 6. Stavy, na které se zapomíná

| Stav | Co návštěvník uvidí |
| --- | --- |
| Adresa neexistuje | studenta s účtenkou č. 404 a nulovou částkou |
| Stránka spadla | platební terminál, zelená klávesa ji načte znovu |
| Údržba | prasátko s náplastí a radu, co dělat, když peníze nevydá skutečný |
| Formuláře ještě neběží | štítek Ještě neotevřeno a cestu k lekcím |
| Nenačetla se ochrana proti robotům | vysvětlení, vyplněný text zůstane |
| Starý odkaz z e-mailu | trvalý příkaz a možnost přihlásit se znovu |
| Hra: poškozená uložená hra | začne se nová, nic nespadne |
| Hra: liga bez serveru | vysvětlení, že se spustí s projektem |

Každý stav říká, co se stalo, co dělat dál, a přidá jednu užitečnou věc o penězích.

## 7. Co nesmíme, aby web nevypadal jako vygenerovaný

| Chyba | Co děláme místo toho |
| --- | --- |
| skoro černá s neonem, fialové přechody, béžová s patkovým písmem | čtyři plné barvy od kraje ke kraji |
| Inter a Manrope | jedna rodina v řezu loga |
| tři sloupce ikona, nadpis, věta | políčka s předměty, které vtipně řeknou pointu |
| štítek nad každým nadpisem | nadpis stačí |
| tři obří procenta vedle sebe | dvacet lavic, čtenář si podíl spočítá očima |
| všechno v zaoblených kartách se stínem | plochy vedle sebe, dělí je jen barva |
| obrázek mobilu s vymyšlenou aplikací | skutečná obrazovka hry a kousek, který jde rovnou hrát |
| otázky schované v rozbalovacím seznamu | otázky i odpovědi na stránce |
| usměvaví lidé z fotobanky | předměty, a když lidé, tak bez tváře a s nadsázkou |
| hesla typu „Tři kroky, žádná nuda“ nebo „X, ne Y“ | co přesně děláme, pro koho a kdy |

Dál nepoužíváme: rozmazané bubliny, stíny, skleněné panely, tenké šedé linky, emoji, postupné vyjíždění sekcí při posouvání.

**Test textu:** kdyby větu mohl mít na webu kdokoli jiný, přepsat ji. Každé tvrzení má číslo, jméno, místo nebo příklad. Co nevíme (datum Summitu, garant), napíšeme na rovinu.

## 8. Obrázky

**Předměty** jsou v [`design/veci/`](design/veci) ve velikostech 640 a 1248 px, poměr 3 : 2. Přidání nového: uložit oba soubory a zapsat barvu do [`design/veci.ts`](design/veci.ts).

- Jeden předmět uprostřed, plné pozadí v barvě z palety, světlo zleva shora, měkký stín.
- Na papírech, displejích a obalech není žádný text ani cizí logo. Bankovky jsou vymyšlené.
- Obrázek má mít nápad: co se s penězi děje, ne jen hromádka mincí.

**Lidé** jsou v [`public/img/`](public/img), popisy ve [`foto.ts`](app/content/foto.ts).

- Než vzniknou vlastní, používáme **ilustrační obrázky vytvořené umělou inteligencí**. V patičce to na každé stránce přiznáváme a nikdy je nevydáváme za naši akci, ani na sítích.
- Nikomu na nich není vidět do tváře.
- Po prvním workshopu je nahradíme skutečnými. U skutečné fotky s lidmi písemný souhlas, u nezletilých souhlas zákonného zástupce.
- WebP ve velikostech 800, 1600 a 2400 px, vždy `alt`, bez filtrů.

## 9. Přístupnost a pohyb

- Cíl **WCAG 2.2 AA**. Fokus je výrazný obrys, klikací plochy mají aspoň 44 × 44 px.
- Barva nikdy nenese význam sama, vždy je u ní text.
- Pohyb jen jako odpověď na akci. S `prefers-reduced-motion` žádný.
- Web funguje od šířky 320 px bez vodorovného posunu.

## 10. Tisk a sítě

Příručky, pracovní listy, plakát, prezentaci, jmenovky a šablony na sítě vyrábí `npm run pdf -w web`. Texty příruček jsou v `docs/`, vysázené stránky v [`tisk/`](tisk). Když text přeteče stránku, příkaz skončí chybou. Pozor: `prispevek` a `pribeh` se vyrábí jen s předměty, fotku z akce si do příběhu vložíš sám nebo sama.
