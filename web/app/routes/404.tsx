import { Link } from "react-router";
import { Student } from "../components/Student";
import { PAGES } from "../content/pages";
import { GAME_PATH } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.notFound);

const link = "link inline-flex min-h-11 items-center text-lg font-bold";

/** Účtenka za stránku, která neexistuje. Funguje i bez JavaScriptu, protože 404.html ho nemá. */
export default function NotFound() {
  return (
    <section className="on-brand overflow-hidden bg-brand text-onbrand">
      <div className="wrap grid gap-x-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="pb-8 pt-10 md:pt-16 lg:self-center lg:pb-20">
          <h1 className="huge text-[clamp(2.6rem,13.5vw,5.5rem)] lg:text-[clamp(5rem,7.7vw,7.7rem)] uppercase !leading-[0.96]">
            Tohle jsme ti nenamarkovali
          </h1>
          <p className="lead mt-6 max-w-lg">
            Stránka na téhle adrese není. Buď je v ní překlep, nebo jsme ji přesunuli. Nic tě to nestálo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link to="/" className="btn btn-main">
              Zpátky na úvod
            </Link>
            <Link to="/nauc-se" className={link}>
              Lekce
            </Link>
            <a href={GAME_PATH} className={link}>
              Hra
            </a>
            <Link to="/kontakt" className={link}>
              Napsat nám
            </Link>
          </div>
          <p className="mt-10 max-w-lg text-lg">
            <strong>Když už držíš účtenku:</strong> vadnou novou věc můžeš reklamovat dva roky od nákupu. I
            bez ní, stačí nákup doložit jinak, třeba výpisem z účtu.
          </p>
        </div>
        <Student
          className="mx-auto w-[88%] max-w-md self-end lg:-ml-6 lg:w-[112%] lg:max-w-none"
          head="Chyba 404"
          rows={[
            ["Hledaná stránka", "0 ks"],
            ["Překlep v adrese", "možná 1"],
            ["Celkem", "0 Kč"],
          ]}
        />
      </div>
    </section>
  );
}
