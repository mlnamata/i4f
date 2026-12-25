import { PageHero } from "../components/PageHero";
import { PAGES } from "../content/pages";
import { site } from "../content/site";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.udaje);

// Doby uchování musí odpovídat funkci purge_expired_data v databázi.
const PURPOSES = [
  {
    what: "Novinky e-mailem",
    data: "e-mail a to, jestli jste student, učitel nebo partner",
    basis: "váš souhlas",
    keep: "do odhlášení; nepotvrzený odběr smažeme do 30 dnů",
  },
  {
    what: "Objednávka workshopu",
    data: "škola, město, jméno a e-mail učitele, ročník, počet žáků a termín",
    basis: "jednání o workshopu na vaši žádost a váš souhlas",
    keep: "2 roky",
  },
  {
    what: "Partnerská poptávka",
    data: "firma, jméno, pozice, e-mail, případně telefon a zpráva",
    basis: "jednání o spolupráci na vaši žádost a váš souhlas",
    keep: "3 roky",
  },
  {
    what: "Přihláška do týmu",
    data: "jméno, e-mail, škola, ročník, role a to, jestli je vám 18",
    basis: "váš souhlas",
    keep: "do konce ročníku projektu a 1 rok poté",
  },
  {
    what: "Kontaktní formulář",
    data: "jméno, e-mail a text zprávy",
    basis: "oprávněný zájem odpovědět na váš dotaz",
    keep: "1 rok",
  },
  {
    what: "Minihra",
    data: "průběh hry a skóre; s kódem třídy navíc přezdívka a náhodné číslo zařízení, které hlídá férovost ligy",
    basis: "oprávněný zájem na výuce a měření dopadu",
    keep: "2 roky, potom jen souhrnná čísla",
  },
  {
    what: "Učitelský přehled ve hře",
    data: "e-mail učitele, škola a třída",
    basis: "poskytnutí služby, o kterou jste požádali",
    keep: "do zrušení účtu",
  },
];

export default function Privacy() {
  const { association } = site;
  return (
    <>
      <PageHero
        vec="dira"
        title="Co o vás víme"
        lead="Sbíráme jen to, co potřebujeme. Partneři od nás žádné údaje studentů nedostávají."
      />
      <div className="wrap sec">
        <div className="max-w-prose space-y-12">
          <section>
            <h2 className="h3">Kdo za údaje odpovídá</h2>
            {association && site.email ? (
              <p className="mt-3">
                Správcem je {association.name}, IČO {association.ico}, {association.address}. Kontakt:{" "}
                {site.email}.
              </p>
            ) : (
              <p className="mt-3">
                Formuláře a hra za třídu jsou zatím zavřené, takže od vás žádné údaje nechceme ani neukládáme.
                Než je otevřeme, bude tady jméno, sídlo a e-mail správce. Web běží u služby Vercel, která
                stejně jako každý hosting při načtení stránky zpracuje vaši IP adresu.
              </p>
            )}
          </section>

          <section>
            <h2 className="h3">
              {association ? "Jaké údaje, proč a jak dlouho" : "Co si uložíme, až formuláře otevřeme"}
            </h2>
            <ul className="mt-4 space-y-6">
              {PURPOSES.map((p) => (
                <li key={p.what} className="bg-mark p-5 md:p-7">
                  <h3 className="text-2xl">{p.what}</h3>
                  <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-[11rem_1fr]">
                    <dt className="font-bold">Údaje</dt>
                    <dd>{p.data}</dd>
                    <dt className="font-bold">Proč je smíme mít</dt>
                    <dd>{p.basis}</dd>
                    <dt className="font-bold">Jak dlouho</dt>
                    <dd>{p.keep}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="h3">Děti a studenti</h2>
            <p className="mt-3">
              Hra funguje bez účtu a bez jména. Kdo hraje za třídu, zadá jen kód a přezdívku. Učitel vidí
              souhrn za třídu, ne výsledky jednotlivých žáků. Prosíme, nepoužívejte jako přezdívku celé jméno.
            </p>
          </section>

          <section>
            <h2 className="h3">Kdo nám s provozem pomáhá</h2>
            <p className="mt-3">
              Databáze a formuláře běží u služby Supabase v datovém centru ve Frankfurtu, web u služby Vercel,
              e-maily posílá Brevo a proti robotům nás chrání Cloudflare Turnstile. Abychom zabránili zneužití
              formulářů, ukládáme na nejvýš jeden den otisk IP adresy, ze kterého ji nejde běžně přečíst.
            </p>
          </section>

          <section>
            <h2 className="h3">Cookies</h2>
            <p className="mt-3">
              Web nepoužívá reklamní ani analytické cookies, proto tu není lišta. V prohlížeči si pamatujeme
              hotové lekce, rozehranou hru, kód třídy a přihlášení učitele. Hotové lekce a hra bez kódu třídy
              se nikam neposílají.
            </p>
          </section>

          <section>
            <h2 className="h3">Vaše práva</h2>
            <p className="mt-3">
              Můžete chtít přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování nebo přenos,
              můžete vznést námitku a kdykoli odvolat souhlas. Napište nám a odpovíme do jednoho měsíce.
              Stížnost můžete podat i u{" "}
              <a href="https://uoou.gov.cz" className="link">
                Úřadu pro ochranu osobních údajů
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
