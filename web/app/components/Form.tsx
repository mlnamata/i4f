import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";
import type { FormName } from "../../supabase/functions/_shared/schemas";
import { site } from "../content/site";
import { hasForms } from "../lib/config";
import { callFunction, validate } from "../lib/submit";
import { Turnstile } from "./Turnstile";

export interface Field {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select" | "radio";
  options?: { value: string; label: string }[];
  optional?: boolean;
  hint?: string;
  autoComplete?: string;
  wide?: boolean;
}

interface Props {
  form: FormName;
  fields: Field[];
  /** Přesné znění souhlasu, bez něj se zaškrtávací pole neukáže */
  consent?: string;
  submit: string;
  /** Co se stane po odeslání, krok po kroku */
  success: { title: string; next: string[] };
  /** Studentům tykáme, učitelům a firmám vykáme */
  polite?: boolean;
}

const control =
  "mt-1.5 block w-full rounded-lg border-2 border-ink bg-paper px-3 text-lg text-ink aria-[invalid=true]:border-error";

export function Form({ form, fields, consent, submit, success, polite = false }: Props) {
  const id = useId();
  const element = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [touched, setTouched] = useState(false);
  const [round, setRound] = useState(0);
  const guard = useRef<{ token: string; waiting: ((token: string) => void) | null }>({
    token: "",
    waiting: null,
  });

  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  const say = (you: string, formal: string) => (polite ? formal : you);
  const mail = site.email ? say(`, nebo napiš na ${site.email}`, `, nebo napište na ${site.email}`) : "";
  const failed = say("Nepodařilo se to odeslat. Zkus to znovu", "Nepodařilo se to odeslat. Zkuste to znovu");
  const blocked = say(
    "Nenačetla se ochrana proti robotům. Vypni pro tuhle stránku blokování reklam a zkus to znovu",
    "Nenačetla se ochrana proti robotům. Vypněte pro tuhle stránku blokování reklam a zkuste to znovu",
  );

  const onToken = useCallback((token: string) => {
    guard.current.token = token;
    guard.current.waiting?.(token);
    guard.current.waiting = null;
  }, []);

  /** Ověření běží na pozadí. Když ještě není hotové, odeslání na něj chvíli počká. */
  function waitForToken(): Promise<string> {
    if (guard.current.token) return Promise.resolve(guard.current.token);
    return new Promise((resolve) => {
      guard.current.waiting = resolve;
      setTimeout(() => resolve(guard.current.token), 12_000);
    });
  }

  async function send() {
    const raw = new window.FormData(element.current!);
    const data: Record<string, unknown> = {};
    for (const f of fields) {
      const value = String(raw.get(f.name) ?? "").trim();
      if (value) data[f.name] = value;
    }
    if (consent) data.consent = raw.get("consent") === "on";

    setFailure(null);
    const found = await validate(form, data);
    setErrors(found);
    const first = [...fields.map((f) => f.name), "consent"].find((n) => found[n]);
    if (first) {
      element.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState("busy");
    const token = await waitForToken();
    const result = token
      ? await callFunction("submit-form", {
          form,
          data,
          turnstileToken: token,
          website: String(raw.get("website") ?? ""),
        })
      : { ok: false, error: `${blocked}${mail}.` };
    if (result.ok) return setState("done");
    // Ověření platí jen na jeden pokus, pro další se načte nové.
    guard.current.token = "";
    setRound((r) => r + 1);
    setState("idle");
    setFailure(result.error ?? `${failed}${mail}.`);
  }

  function forgive(e: React.FormEvent<HTMLFormElement>) {
    const { name } = e.target as HTMLInputElement;
    if (!errors[name]) return;
    const rest = { ...errors };
    delete rest[name];
    setErrors(rest);
  }

  if (!hasForms) return <FormClosed polite={polite} />;

  if (state === "done")
    return (
      <div
        ref={done}
        tabIndex={-1}
        role="status"
        className="panel on-light bg-paper p-6 text-ink outline-none md:p-10"
      >
        <p className="stamp text-reserve md:text-4xl">Přijato</p>
        <p className="h3 tight mt-6 ">{success.title}</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg">
          {success.next.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
      </div>
    );

  const errorClass = "mt-1.5 w-fit rounded bg-error px-2 py-1 text-[0.9375rem] font-semibold text-paper";

  return (
    <form
      ref={element}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onFocus={() => setTouched(true)}
      onInput={forgive}
      onSubmit={(e) => {
        e.preventDefault();
        if (state !== "busy") void send();
      }}
    >
      {fields.map((f) => {
        const fieldId = `${id}-${f.name}`;
        const error = errors[f.name];
        const described = [f.hint && `${fieldId}-hint`, error && `${fieldId}-error`]
          .filter(Boolean)
          .join(" ");
        const shared = {
          id: fieldId,
          name: f.name,
          required: !f.optional,
          "aria-invalid": Boolean(error),
          "aria-describedby": described || undefined,
        };
        const label = (
          <>
            {f.label}
            {f.optional && <span className="font-normal"> (nepovinné)</span>}
          </>
        );
        const notes = (
          <>
            {f.hint && (
              <span id={`${fieldId}-hint`} className="small mt-1.5 block">
                {f.hint}
              </span>
            )}
            {error && (
              <span id={`${fieldId}-error`} className={`block ${errorClass}`}>
                {error}
              </span>
            )}
          </>
        );

        if (f.type === "radio")
          return (
            <fieldset
              key={f.name}
              className={f.wide ? "sm:col-span-2" : ""}
              aria-describedby={described || undefined}
            >
              <legend className="font-bold">{label}</legend>
              <div className="mt-1 flex flex-wrap gap-x-6">
                {f.options!.map((o) => (
                  <label key={o.value} className="flex min-h-11 items-center gap-2">
                    <input type="radio" name={f.name} value={o.value} className="h-5 w-5 accent-brandtext" />
                    {o.label}
                  </label>
                ))}
              </div>
              {notes}
            </fieldset>
          );

        return (
          <div key={f.name} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={fieldId} className="font-bold">
              {label}
            </label>
            {f.type === "textarea" ? (
              <textarea {...shared} rows={5} className={`${control} py-3`} />
            ) : f.type === "select" ? (
              <select {...shared} defaultValue="" className={`${control} h-12`}>
                <option value="" disabled>
                  {say("Vyber", "Vyberte")}
                </option>
                {f.options!.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...shared}
                type={f.type ?? "text"}
                inputMode={f.type === "number" ? "numeric" : undefined}
                autoComplete={f.autoComplete}
                className={`${control} h-12`}
              />
            )}
            {notes}
          </div>
        );
      })}

      {/* Past na roboty: člověk pole nevidí a nechá ho prázdné. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Web
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {consent ? (
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
              className="mt-0.5 h-6 w-6 shrink-0 accent-brandtext"
            />
            <span>{consent}</span>
          </label>
          <PrivacyLink prefix="Podrobnosti:" />
          {errors.consent && (
            <span id={`${id}-consent-error`} className={`block ${errorClass}`}>
              {errors.consent}
            </span>
          )}
        </div>
      ) : (
        <div className="sm:col-span-2">
          <PrivacyLink prefix="Údaje použijeme jen k odpovědi:" />
        </div>
      )}

      {touched && (
        <div className="empty:hidden sm:col-span-2">
          <Turnstile key={round} onToken={onToken} />
        </div>
      )}

      <div className="sm:col-span-2">
        <button type="submit" aria-disabled={state === "busy"} className="btn btn-main w-full sm:w-auto">
          {state === "busy" ? "Odesílám…" : submit}
        </button>
        <p role="alert" className={failure ? `${errorClass} !mt-4` : ""}>
          {failure}
        </p>
      </div>
    </form>
  );
}

/** Dokud není nastavený server, formulář se vůbec neukáže, ať nikdo nepíše do prázdna. */
function FormClosed({ polite }: { polite: boolean }) {
  return (
    <div className="on-light self-start rounded-lg bg-paper p-6 text-ink ring-2 ring-ink md:p-10">
      <p className="stamp text-error">Ještě neotevřeno</p>
      <p className="h3 tight mt-6 ">Formulář spustíme se startem projektu</p>
      <p className="mt-3 max-w-prose text-lg">
        {polite
          ? "Do té doby můžete použít materiály ke stažení a hru, obojí funguje bez objednávky i registrace."
          : "Do té doby můžeš projít lekce a zahrát si hru, obojí funguje bez registrace."}
        {site.email && (
          <>
            {" "}
            {polite ? "Napište nám na" : "Napiš nám na"}{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
            .
          </>
        )}
      </p>
      <Link
        to={polite ? "/ke-stazeni" : "/nauc-se"}
        className="link mt-4 inline-flex min-h-11 items-center text-lg font-bold"
      >
        {polite ? "Materiály ke stažení" : "Projít lekce"}
      </Link>
    </div>
  );
}

function PrivacyLink({ prefix }: { prefix: string }) {
  return (
    <p className="small mt-1">
      {prefix}{" "}
      <Link to="/ochrana-osobnich-udaju" className="link">
        zásady ochrany osobních údajů
      </Link>
    </p>
  );
}
