import { plural } from "../../../minihra/engine/format.ts";
import { PageHero } from "../components/PageHero";
import { MATERIALS } from "../content/materialy";
import { PAGES } from "../content/pages";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.keStazeni);

export default function Downloads() {
  return (
    <>
      <PageHero
        vec="tiskarna"
        title="Vytiskni si to"
        lead="Průvodci, pracovní listy a příručky. Všechno zdarma, bez zadávání e-mailu. Školy a spolky je můžou volně kopírovat."
      />
      {MATERIALS.map((group, g) => (
        <section key={group.id} id={group.id} className={g % 2 ? "bg-mark" : ""}>
          <div className="wrap sec">
            <div className="mb-10">
              <h2 className="h2">{group.title}</h2>
              <p className="lead mt-4 max-w-2xl">{group.lead}</p>
            </div>
            <ul
              className={
                group.items.length === 1
                  ? "max-w-3xl"
                  : "grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-10 lg:grid-cols-4"
              }
            >
              {group.items.map((m) => (
                <li key={m.file}>
                  <a
                    href={`/materialy/${m.file}`}
                    className={
                      group.items.length === 1
                        ? "group grid items-center gap-x-10 md:grid-cols-[2fr_3fr]"
                        : "group block"
                    }
                  >
                    <img
                      src={`/materialy/${m.file.replace(".pdf", ".webp")}`}
                      alt=""
                      width={288}
                      height={407}
                      loading="lazy"
                      className="w-full bg-paper ring-2 ring-ink transition-transform duration-200 group-hover:-rotate-2"
                    />
                    <span className="mt-4 block">
                      <span className="h3 tight block decoration-2 underline-offset-4 group-hover:underline">
                        {m.title}
                      </span>
                      <span className="mt-1.5 block leading-snug">{m.text}</span>
                      <span className="small mt-1.5 block font-semibold">
                        PDF, {plural(m.pages, "strana", "strany", "stran")}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
