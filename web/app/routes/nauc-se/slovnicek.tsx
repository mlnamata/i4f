import { useState } from "react";
import { Link } from "react-router";
import { PageHero } from "../../components/PageHero";
import { lekce } from "../../content/lekce";
import { PAGES } from "../../content/pages";
import { TERMS } from "../../content/slovnicek";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.slovnicek);

/** Hledání nerozlišuje háčky, čárky ani velikost písmen. */
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export default function Glossary() {
  const [query, setQuery] = useState("");
  const found = TERMS.filter((t) => plain(`${t.term} ${t.text}`).includes(plain(query.trim())));
  return (
    <>
      <PageHero
        vec="lupa"
        title="Slova, která stojí peníze"
        lead="Když jim nerozumíš, nic nepodepisuj. Každé je tu vysvětlené tak, jak bychom ho řekli kamarádovi."
      />
      <section className="wrap sec">
        <label htmlFor="hledat" className="huge h2 block uppercase">
          Hledat slovo
        </label>
        <input
          id="hledat"
          type="search"
          value={query}
          autoComplete="off"
          onChange={(e) => setQuery(e.target.value)}
          className="mt-5 block h-16 w-full rounded-lg border-[3px] border-ink px-5 text-2xl"
        />
        <p role="status" className="mt-4">
          {found.length === 0 && (
            <>
              Tohle slovo tu nemáme.{" "}
              <Link to="/kontakt" className="link">
                Napiš nám ho
              </Link>
              , doplníme ho.
            </>
          )}
        </p>
        <dl className="mt-6 gap-x-14 md:columns-2">
          {found.map((t) => (
            <div key={t.term} className="break-inside-avoid pb-8">
              <dt className="tight text-3xl leading-tight">{t.term}</dt>
              <dd className="mt-1 text-lg">
                {t.text}{" "}
                {t.lesson && (
                  <Link to={`/nauc-se/${t.lesson}`} className="link small whitespace-nowrap font-bold">
                    Lekce {lekce(t.lesson).title}
                  </Link>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
