import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Receipt, ReceiptRow } from "../components/Receipt";
import { PAGES } from "../content/pages";
import { hasForms } from "../lib/config";
import { pageMeta } from "../lib/seo";
import { callFunction } from "../lib/submit";

export const meta = () => pageMeta(PAGES.newsletter);

const TEXT = {
  potvrdit: {
    title: "Ještě jeden klik",
    lead: "Potvrď trvalý příkaz: jednou měsíčně jeden e-mail, za nula korun.",
    button: "Potvrdit odběr",
    stamp: "Potvrzeno",
    done: "První novinky přijdou začátkem příštího měsíce. Zrušíš je odkazem dole v každém z nich.",
  },
  odhlasit: {
    title: "Zrušit trvalý příkaz",
    lead: "Zruš ho a nic dalšího ti nepošleme. Lekce i hra ti fungují dál.",
    button: "Odhlásit se",
    stamp: "Zrušeno",
    done: "Hotovo, adresu jsme smazali ze seznamu.",
  },
};

/**
 * Odkaz z e-mailu vede sem a změnu udělá až tlačítko. Samotné otevření odkazu by totiž
 * spustily i antivirové programy, které odkazy v e-mailech procházejí.
 */
export default function NewsletterAction() {
  const [params] = useSearchParams();
  // Stránka je předem vykreslená bez parametrů, proto se odkaz čte až v prohlížeči.
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done" | "failed">("idle");
  useEffect(() => setReady(true), []);

  const token = params.get("token");
  const action = params.get("akce") === "odhlasit" ? "odhlasit" : "potvrdit";
  const text = TEXT[ready ? action : "potvrdit"];
  const broken = ready && (!token || !hasForms);

  async function confirm() {
    setState("busy");
    const { ok } = await callFunction("confirm-newsletter", { token, action });
    setState(ok ? "done" : "failed");
  }

  return (
    <section className="on-yellow bg-yellow">
      <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[6fr_5fr] lg:items-center lg:gap-16">
        <div>
          <h1 className="h1">{broken ? "Odkaz se cestou utrhl" : text.title}</h1>
          <div aria-live="polite" className="lead mt-6 max-w-lg">
            {broken ? (
              <p>
                Otevři ho znovu přímo z e-mailu. Když to nepomůže,{" "}
                <Link to="/#novinky" className="link">
                  přihlas se k odběru ještě jednou
                </Link>
                .
              </p>
            ) : state === "done" ? (
              <p>{text.done}</p>
            ) : (
              <p>{text.lead}</p>
            )}
            {state === "failed" && (
              <p className="mt-3 font-bold text-error">
                Odkaz už neplatí, nebo vypadlo připojení. Zkus to za chvíli znovu.
              </p>
            )}
          </div>
          {ready && !broken && state !== "done" && (
            <button
              type="button"
              className="btn btn-main mt-8"
              disabled={state === "busy"}
              onClick={() => void confirm()}
            >
              {state === "busy" ? "Odesílám…" : text.button}
            </button>
          )}
          {(broken || state === "done") && (
            <Link to="/nauc-se" className="btn btn-main mt-8">
              Projít lekce
            </Link>
          )}
        </div>
        <div className="relative">
          <Receipt title="Trvalý příkaz" note="Invest4Future, novinky">
            <dl>
              <ReceiptRow label="Od koho" value="I4F" />
              <ReceiptRow label="Komu" value="tvoje schránka" />
              <ReceiptRow label="Jak často" value="1× měsíčně" />
              <ReceiptRow strong label="Částka" value="0 Kč" />
            </dl>
            <p className="mt-4 border-t-2 border-dashed border-ink py-4">
              <strong>Tip:</strong> skutečný trvalý příkaz na spořicí účet nastav na den po výplatě. Peníze,
              které nevidíš, neutratíš.
            </p>
          </Receipt>
          {state === "done" && (
            <p className="stamp absolute left-1/2 top-1/3 -translate-x-1/2 bg-paper text-4xl text-green md:text-5xl">
              {text.stamp}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
