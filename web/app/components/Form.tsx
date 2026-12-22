import { useEffect, useId, useRef, useState } from "react";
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
  success: string;
  dark?: boolean;
}

const control =
  "mt-1.5 block w-full rounded-field border border-muted bg-surface px-4 text-base text-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-error";

export function Form({ form, fields, consent, submit, success, dark = false }: Props) {
  const id = useId();
  const element = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [touched, setTouched] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    if (state === "done") done.current?.focus();
  }, [state]);

  const fallback = `Něco se nepovedlo. Zkuste to prosím znovu${site.email ? `, nebo nám napište na ${site.email}` : ""}.`;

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
    if (!hasForms) return setFailure("Formulář zatím není spuštěný. Otevřeme ho před startem projektu.");
    if (!token) return setFailure("Ještě ověřujeme, že nejste robot. Zkuste to za pár vteřin znovu.");

    setState("busy");
    const result = await callFunction("submit-form", {
      form,
      data,
      turnstileToken: token,
      website: String(raw.get("website") ?? ""),
    });
    if (result.ok) return setState("done");
    setState("idle");
    setToken("");
    setFailure(result.error ?? fallback);
  }

  if (state === "done")
    return (
      <p
        ref={done}
        tabIndex={-1}
        role="status"
        className="rounded-card border-2 border-primary bg-surface p-6 text-lg font-semibold text-ink"
      >
        {success}
      </p>
    );

  const errorClass = dark ? "mt-1.5 text-sm font-semibold text-bg" : "mt-1.5 text-sm text-error";

  return (
    <form
      ref={element}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onFocus={() => setTouched(true)}
      onSubmit={(e) => {
        e.preventDefault();
        if (state !== "busy") void send();
      }}
    >
      {fields.map((f) => {
        const fieldId = `${id}-${f.name}`;
        const error = errors[f.name];
        const described = [f.hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(" ");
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
              <span id={`${fieldId}-hint`} className={`mt-1.5 block text-sm ${dark ? "text-border" : "text-muted"}`}>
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
            <fieldset key={f.name} className={f.wide ? "sm:col-span-2" : ""} aria-describedby={described || undefined}>
              <legend className="text-sm font-medium">{label}</legend>
              <div className="mt-1 flex flex-wrap gap-x-6">
                {f.options!.map((o) => (
                  <label key={o.value} className="flex min-h-11 items-center gap-2">
                    <input type="radio" name={f.name} value={o.value} className="h-5 w-5 accent-primary" />
                    {o.label}
                  </label>
                ))}
              </div>
              {notes}
            </fieldset>
          );

        return (
          <div key={f.name} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={fieldId} className="text-sm font-medium">
              {label}
            </label>
            {f.type === "textarea" ? (
              <textarea {...shared} rows={5} className={`${control} py-3`} />
            ) : f.type === "select" ? (
              <select {...shared} defaultValue="" className={`${control} h-12`}>
                <option value="" disabled>
                  Vyberte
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
              className="mt-0.5 h-6 w-6 shrink-0 accent-primary"
            />
            <span className="text-base">{consent}</span>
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

      {hasForms && touched && (
        <div className="sm:col-span-2">
          <Turnstile key={failure} onToken={setToken} />
        </div>
      )}

      <div className="sm:col-span-2">
        <button type="submit" aria-disabled={state === "busy"} className={`btn ${dark ? "btn-lime" : "btn-primary"} w-full sm:w-auto`}>
          {state === "busy" ? "Odesílám…" : submit}
        </button>
        <p role="alert" className={failure ? errorClass : ""}>
          {failure}
        </p>
      </div>
    </form>
  );
}

function PrivacyLink({ prefix }: { prefix: string }) {
  return (
    <p className="mt-1 text-sm">
      {prefix}{" "}
      <Link to="/ochrana-osobnich-udaju" className="link">
        zásady ochrany osobních údajů
      </Link>
    </p>
  );
}
