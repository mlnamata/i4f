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
        title="Vytiskni si to"
        lead="Průvodci, pracovní listy a příručky. Všechno zdarma, bez zadávání e-mailu. Školy a spolky je můžou volně kopírovat."
      />
      {MATERIALS.map((group, g) => (
        <section key={group.id} id={group.id} className={g % 2 ? "border-y border-border bg-mist" : ""}>
          <div className="wrap sec grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <div>
              <h2 className="h2">{group.title}</h2>
              <p className="lead mt-4 max-w-sm text-muted">{group.lead}</p>
            </div>
            <ul className="grid gap-x-10 gap-y-10 xl:grid-cols-2">
              {group.items.map((m) => (
                <li key={m.file}>
                  <a
                    href={`/materialy/${m.file}`}
                    className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:grid-cols-[7.5rem_1fr] sm:gap-6"
                  >
                    <img
                      src={`/materialy/${m.file.replace(".pdf", ".webp")}`}
                      alt=""
                      width={288}
                      height={407}
                      loading="lazy"
                      className="w-full rounded-xl border border-border bg-paper transition-transform duration-200 group-hover:-rotate-2"
                    />
                    <span>
                      <span className="h3 tight block decoration-2 underline-offset-4 group-hover:underline">
                        {m.title}
                      </span>
                      <span className="mt-1.5 block leading-snug text-muted">{m.text}</span>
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
