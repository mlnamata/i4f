import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { PAGES } from "../content/pages";
import { hasForms } from "../lib/config";
import { pageMeta } from "../lib/seo";
import { callFunction } from "../lib/submit";

export const meta = () => pageMeta(PAGES.newsletter);

const TEXT = {
  potvrdit: { title: "Potvrď odběr novinek", button: "Potvrdit odběr", done: "Hotovo, odběr je potvrzený." },
  odhlasit: { title: "Odhlášení z novinek", button: "Odhlásit se", done: "Hotovo, už ti nic nepošleme." },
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

  async function confirm() {
    setState("busy");
    const { ok } = await callFunction("confirm-newsletter", { token, action });
    setState(ok ? "done" : "failed");
  }

  return (
    <section className="wrap py-14 md:py-24">
      <h1 className="h1">{text.title}</h1>
      <div aria-live="polite" className="mt-6">
        {ready && (!token || !hasForms) && (
          <p>
            Odkaz není úplný. Otevři ho znovu z e-mailu, nebo se{" "}
            <Link to="/#novinky" className="link">
              přihlas k odběru
            </Link>
            .
          </p>
        )}
        {ready && token && hasForms && state !== "done" && (
          <button
            type="button"
            className="btn btn-main"
            disabled={state === "busy"}
            onClick={() => void confirm()}
          >
            {text.button}
          </button>
        )}
        {state === "done" && <p className="lead font-bold">{text.done}</p>}
        {state === "failed" && (
          <p className="mt-3 text-error">Odkaz už neplatí, nebo vypadlo spojení. Zkus to znovu.</p>
        )}
      </div>
    </section>
  );
}
