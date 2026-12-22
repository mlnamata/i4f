# Web I4F – design brief a vizuální identita

## 1. Nápad

Barvy projektu vycházejí z **českých bankovek** a peníze se na webu i ve hře kreslí v **přesném poměru**. Kdo jednou vidí výplatu rozdělenou na barevné plochy, pozná I4F i na plakátu.

- Celé plochy jedné barvy od kraje ke kraji, bez přechodů, stínů a zaoblených karet.
- Obří zúžené nadpisy, jaké by byly na plakátu na chodbě školy.
- Obrázky ukazují data: výplatu, třídu o dvaceti lavicích, 90 minut hodiny, den Summitu od 9 do 17. Délka vždycky odpovídá číslu.

## 2. Barvy

| Token | Hex | Bankovka | Význam v penězích | Kde na webu |
| --- | --- | --- | --- | --- |
| `orange` | `#F79321` | 200 Kč (Komenský) | investice | značka, úvod, partneři, Zapoj se |
| `green` | `#0F7364` | 100 Kč | rezerva | hra |
| `pink` | `#F2A9B8` | 500 Kč | zábava | školy, událost ve hře |
| `ink` | `#26174A` | 1 000 Kč | povinné výdaje | text, tlačítka, Summit, patička |
| `paper` | `#FFFFFF` | | | pozadí |
| `mist` | `#F1EEF6` | | | klidná sekce |
| `border` | `#CFC7DC` | | co zbývá | prázdné místo v grafech |
| `muted` | `#5C5270` | | | poznámky a zdroje |
| `error` | `#B42318` | | dluhy a splátky | chyby |

Odstíny jsou bankovkami inspirované, nejsou to jejich přesné barvy. Obrázky bankovek na webu nepoužíváme.

**Pravidla:** sousední sekce mají různou barvu. Stejná položka peněz má všude stejnou barvu. Oranžová a růžová na bílé nemají kontrast 3 : 1, proto u nich vždy stojí popisek přímo v ploše nebo vedle ní. **`ink` na `green` se nesmí použít** (2,8 : 1).

| Text / pozadí | Kontrast | Splňuje |
| --- | --- | --- |
| `ink` na `paper` | 16,11 : 1 | AAA |
| `ink` na `mist` | 14,04 : 1 | AAA |
| `ink` na `orange` | 7,02 : 1 | AAA |
| `ink` na `pink` | 8,55 : 1 | AAA |
| `ink` na `border` | 9,86 : 1 | AAA |
| `muted` na `paper` | 7,25 : 1 | AAA |
| `muted` na `mist` | 6,32 : 1 | AA |
| `paper` na `green` | 5,74 : 1 | AA |
| `paper` na `ink` | 16,11 : 1 | AAA |
| `error` na `paper`, `paper` na `error` | 6,57 : 1 | AA |

Hodnoty počítá `python3 web/tools/contrast.py`. Barvy jsou na jednom místě v [`design/tokens.ts`](design/tokens.ts), bere je web i hra.

## 3. Písmo

Jediná rodina **Archivo** (variabilní, licence SIL OFL) ve dvou šířkách.

| Role | Řez | Velikost | Řádkování |
| --- | --- | --- | --- |
| H1 na úvodu | 800, šířka 78 % | 56–96 px na mobilu, až 164 px na počítači | 0,94–0,98 |
| H1 na podstránkách | 800, šířka 78 % | 48–108 px | 0,95 |
| H2 | 800, šířka 78 % | 34–60 px | 1 |
| H3, velká čísla | 800, šířka 78 % | 24–28 px, čísla až 96 px | 1,2 |
| Perex | 400, šířka 100 % | 18–22 px | 1,375 |
| Text | 400, šířka 100 % | 17 px | 1,5 |
| Poznámka | 400 | 15 px, menší text nepoužíváme | 1,5 |

- Písmo je zmenšené na češtinu (42 kB dohromady) a leží u nás v [`design/fonts/`](design/fonts). Nové znaky přidá `python3 web/tools/fonts.py`.
- Řádkování nadpisů níž než 0,94 nejde, háčky a čárky by narážely do řádku nad nimi.
- Jednopísmenné předložky a čísla s jednotkou drží pohromadě [`design/nbsp.ts`](design/nbsp.ts). V textech se píšou obyčejné mezery.

## 4. Tvary a rozvržení

- Šířka obsahu 1280 px, okraj 32 px, na mobilu 16 px. Vše zarovnané vlevo.
- Barevné plochy mají ostré rohy. Tlačítka a pole mají zaoblení 4 px.
- Výčet je seznam s linkou 2 px nad položkou. Karty nepoužíváme.
- Sekce se liší rozvržením: 5 : 7, 7 : 5, pruh přes celou šířku, seznam. Stejné rozvržení nesmí být dvakrát za sebou.

## 5. Komponenty

| Komponenta | Popis |
| --- | --- |
| Tlačítko | `ink` s bílým textem, na tmavém `orange` s `ink`, na zelené bílé. Na sekci jen jedno, další akce je podtržený odkaz. |
| `PayStrip` | výplata v přesném poměru, předěly se dají táhnout i ovládat šipkami |
| `TryEvent` | skutečná událost z herního enginu, dá se rozhodnout přímo na webu |
| Třída o dvaceti lavicích | podíl z průzkumu přepočtený na lavice, pod ním zdroj |
| Průběh workshopu, den Summitu | výška nebo šířka bloku odpovídá minutám |
| Časté otázky | všechny odpovědi rovnou vidět, bez rozbalování |
| Formulář | popisek nad polem, okraj 2 px `ink`, chyba bíle na `error` pod polem |

Ikony nepoužíváme. Když význam nejde říct slovem nebo tvarem, je potřeba přepsat text.

## 6. Logo

- Písmena **I** a **F**, mezi nimi čtyřka v bankovce na výšku. Verze světlá, tmavá a jednobarevná, plná verze má pod značkou název.
- Favicon je jen bankovka se čtyřkou, čitelná i v 16 px.
- Soubory jsou v [`public/brand/`](public/brand), generuje je `python3 web/tools/logo.py`, PNG ikony `npm run icons -w web`.

## 7. Co nesmíme (aby web nevypadal jako vygenerovaný)

Tohle měla první verze a kvůli tomu působila jako z generátoru:

| Chyba | Co děláme místo toho |
| --- | --- |
| skoro černá s neonovou limetkou | barvy z bankovek, každá něco znamená |
| Inter a Manrope | jedna výrazná rodina ve dvou šířkách |
| tři sloupce ikona, nadpis, věta | seznam, časová osa nebo graf v měřítku |
| dvojice oválných tlačítek vedle sebe | jedno tlačítko a podtržený odkaz |
| tři obří procenta vedle sebe | dvacet lavic, čtenář si podíl spočítá očima |
| všechno v kartách se zaoblením 16 px | barevné plochy a linky |
| obrázek mobilu s ukázkou aplikace | kousek hry, který jde rovnou hrát |
| otázky schované v rozbalovacím seznamu | otázky i odpovědi na stránce |
| hesla typu „Tři kroky, žádná nuda“ nebo „X, ne Y“ | co přesně děláme, pro koho a kdy |

Dál nepoužíváme: přechody, rozmazané bubliny, stíny, skleněné panely, štítky nad nadpisy, emoji, stock fotky, postupné vyjíždění sekcí při posouvání.

**Test textu:** kdyby větu mohl mít na webu kdokoli jiný, přepsat ji. Každé tvrzení má číslo, jméno, místo nebo příklad. Co nevíme (datum Summitu, garant), napíšeme na rovinu.

## 8. Fotky

- Jen skutečné fotky z workshopů, hry a Summitu. Dokud nejsou, web je bez fotek.
- U každé fotky s lidmi písemný souhlas, u nezletilých souhlas zákonného zástupce.
- WebP nebo AVIF do 200 kB, vždy `alt`, ostré rohy, bez filtrů.

## 9. Přístupnost a pohyb

- Cíl **WCAG 2.2 AA**. Fokus je obrys 3 px, klikací plochy mají aspoň 44 × 44 px.
- Barva nikdy nenese význam sama, vždy je u ní text.
- Pohyb jen jako odpověď na akci, 150–250 ms. S `prefers-reduced-motion` žádný.
- Web funguje od šířky 360 px bez vodorovného posunu.
