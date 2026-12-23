import { Link } from "react-router";
import { Barcode, Receipt, ReceiptRow } from "../components/Receipt";
import { PAGES } from "../content/pages";
import { GAME_PATH } from "../lib/config";
import { pageMeta } from "../lib/seo";

export const meta = () => pageMeta(PAGES.notFound);

const link = "link inline-flex min-h-11 items-center text-lg font-bold";

/** Účtenka za stránku, která neexistuje. Funguje i bez JavaScriptu, protože 404.html ho nemá. */
export default function NotFound() {
  return (
    <section className="on-green overflow-hidden bg-green text-paper">
      <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16">
        <div>
          <h1 className="h1">
            Tohle jsme ti <mark>nenamarkovali</mark>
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
        </div>
        <div>
          <div aria-hidden className="mx-auto h-5 max-w-lg rounded-full bg-ink" />
          <div className="receipt-out overflow-hidden px-2">
            <div className="receipt-slip -mt-2.5">
              <Receipt title="Invest4Future" note="účtenka č. 404">
                <dl>
                  <ReceiptRow label="Hledaná stránka" value="0 ks" />
                  <ReceiptRow label="Překlep v adrese" value="možná 1 ks" />
                  <ReceiptRow label="Omluva" value="zdarma" />
                  <ReceiptRow strong label="Celkem" value="0 Kč" />
                </dl>
                <p className="mt-4 border-t-2 border-dashed border-ink pt-4">
                  <strong>Když už ji držíš:</strong> vadnou novou věc můžeš reklamovat dva roky od nákupu. I
                  bez účtenky, stačí nákup doložit jinak, třeba výpisem z účtu.
                </p>
                <Barcode value="404-I4F" />
              </Receipt>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
