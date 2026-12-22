# Šablony pro hlavní web

Rešerše z 22. 12. 2026. Licence jsou ověřené přímo v repozitářích na GitHubu, kromě řádků označených `[DOPLNIT: ověřit]`.

**Doporučení: zůstat u vlastního webu v `web/`.** Běží na stejných technologiích jako hra a obsahuje věci, které žádná šablona nemá (výplata v poměru, událost z hry, objednávka workshopu). Šablona by navíc vrátila vzhled, kterému se chceme vyhnout. Ze šablon se vyplatí okoukat stavbu programu, řečníků a partnerů pro Summit.

## Konference (pro stránku Summit)

| Šablona | Technologie | Licence | Co umí | Háček |
| --- | --- | --- | --- | --- |
| [Cloudzyro template-event](https://github.com/Cloudzyro/template-event) | Astro 7, vlastní CSS | MIT, zdarma | program, řečníci, sponzoři, místo, FAQ, vstupenky | jiný framework než náš; **nejlepší volba, kdyby Summit měl vlastní web** |
| [Cloomba conference-template](https://github.com/cloomba/conference-template) ([ukázka](https://demo.cloomba.com)) | Astro nebo React, Tailwind | MIT, zdarma | program, řečníci, organizátoři, partneři, aktuality | závisí na službě Cloomba, ta vede i registrace |
| [Popular](https://github.com/InessaPawson/astro-theme-popular) | Astro, MDX | MIT, zdarma | akce, řečníci, místa, organizátoři | spíš pro srazy, chybí program a sponzoři |
| [Hoverboard](https://github.com/gdg-x/hoverboard) ([ukázka](https://hoverboard-master.web.app)) | LitElement, Firebase | MIT, zdarma | program, řečníci, vlastní rozvrh návštěvníka | zastaralý základ (Polymer 3), potřebuje Firebase |
| [Vercel Virtual Event Starter Kit](https://github.com/vercel/virtual-event-starter-kit) ([ukázka](https://demo.vercel.events)) | Next.js | MIT, zdarma | program, řečníci, stánky sponzorů | repozitář je od dubna 2026 archivovaný |
| [Keynote](https://tailwindcss.com/plus/templates/keynote) | Next.js, Tailwind | placená, 99 USD `[DOPLNIT: ověřit cenu a licenci]` | program, řečníci, sponzoři | používá ji hodně konferencí, vypadá stejně |

## Projekt nebo škola

| Šablona | Technologie | Licence | Co umí | Háček |
| --- | --- | --- | --- | --- |
| [AstroWind](https://github.com/arthelokyo/astrowind) ([ukázka](https://astrowind.vercel.app)) | Astro, Tailwind 4 | MIT, zdarma | úvod, tým, časová osa, blog | typický vzhled produktu na předplatné |
| [Astrogon](https://github.com/astrogon/astrogon) ([ukázka](https://astrogon.reednel.com)) | Astro, React, Tailwind | MIT, zdarma | úvod, o nás, portfolio, blog | bez akcí a řečníků |
| [Elementary](https://astro.build/themes/details/elementary/) | Astro | zdarma `[DOPLNIT: ověřit licenci]` | web školy | web základní školy, jiný účel |
