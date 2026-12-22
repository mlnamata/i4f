import { createClient, type Session } from "@supabase/supabase-js";
import { useCallback, useEffect, useState } from "react";
import { EVENTS, JUNIOR_EVENTS, plural } from "../../engine/index.ts";
import { Logo } from "../components/Logo";
import { Page, Step } from "../components/Screen";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "../lib/config";

// PKCE vrací kód v adrese (?code=…), takže se neplete s hash adresou #/ucitel.
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { flowType: "pkce" } });

interface Klass {
  id: string;
  code: string;
  school_name: string;
  grade: string | null;
}

interface Overview {
  games: number;
  avg_score: number | null;
  /** Počty her v pásmech do 49, 50–69, 70–84, 85 a víc */
  bands: [number, number, number, number];
  /** Volby, které hráče stály peníze, od nejčastější */
  mistakes: { event: string; choice: string; count: number }[];
}

const field = "mt-1 h-12 w-full rounded-field border border-muted bg-surface px-4 text-base";

export default function Teacher() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <Page
      header={
        <div className="flex items-center justify-between">
          <Logo />
          <a href="#/" className="inline-flex min-h-11 items-center underline underline-offset-4">
            Zpět do hry
          </a>
        </div>
      }
    >
      {session === undefined ? <p>Načítám…</p> : session ? <Classes session={session} /> : <Login />}
    </Page>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "failed">("idle");

  async function send() {
    setStatus("busy");
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/#/ucitel` },
    });
    setStatus(error ? "failed" : "sent");
  }

  if (status === "sent")
    return (
      <Step title="Podívejte se do e-mailu">
        <p className="mt-3 max-w-prose">
          Na {email} jsme poslali přihlašovací odkaz. Otevřete ho v tomto prohlížeči.
        </p>
      </Step>
    );

  return (
    <Step title="Hra pro vaši třídu">
      <p className="mt-3 max-w-prose">
        Vytvoříte kód třídy, žáci ho zadají ve hře a vy uvidíte souhrnné výsledky. Jména ani přezdívky
        žáků neuvidíte.
      </p>
      <form
        className="mt-6 max-w-md space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        <label className="block text-sm font-medium">
          Váš e-mail
          <input
            type="email"
            required
            autoComplete="email"
            className={field}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        {status === "failed" && (
          <p role="alert" className="text-error">
            Odkaz se nepodařilo odeslat. Zkontrolujte e-mail a zkuste to znovu.
          </p>
        )}
        <button type="submit" disabled={status === "busy"} className="btn btn-primary">
          Poslat přihlašovací odkaz
        </button>
      </form>
    </Step>
  );
}

function Classes({ session }: { session: Session }) {
  const [classes, setClasses] = useState<Klass[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("classes")
      .select("id, code, school_name, grade")
      .order("created_at", { ascending: false });
    if (error) setError("Třídy se nepodařilo načíst. Obnovte stránku.");
    else setClasses(data);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function create(form: FormData) {
    setError(null);
    const { error } = await supabase.rpc("create_class", {
      p_school_name: String(form.get("school")).trim(),
      p_grade: String(form.get("grade")).trim(),
    });
    if (error) setError("Kód se nepodařilo vytvořit. Zkuste to znovu.");
    else await load();
  }

  return (
    <Step title="Vaše třídy">
      <p className="mt-2 text-sm text-muted">
        Přihlášení: {session.user.email}.{" "}
        <button type="button" className="underline underline-offset-4" onClick={() => supabase.auth.signOut()}>
          Odhlásit se
        </button>
      </p>
      <form
        className="mt-6 grid gap-4 sm:grid-cols-[2fr_1fr_auto] sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          void create(new FormData(form)).then(() => form.reset());
        }}
      >
        <label className="text-sm font-medium">
          Škola
          <input name="school" required minLength={2} maxLength={200} className={field} />
        </label>
        <label className="text-sm font-medium">
          Třída
          <input name="grade" required maxLength={20} placeholder="3. B" className={field} />
        </label>
        <button type="submit" className="btn btn-primary">
          Vytvořit kód
        </button>
      </form>
      <p role="alert" className="mt-3 text-error empty:hidden">
        {error}
      </p>
      {classes?.length === 0 && (
        <p className="mt-8">Zatím tu žádná třída není. Vytvořte kód a napište ho na tabuli.</p>
      )}
      <ul className="mt-8 space-y-6">
        {classes?.map((c) => (
          <li key={c.id}>
            <ClassCard klass={c} />
          </li>
        ))}
      </ul>
    </Step>
  );
}

const BANDS = ["pod 50 bodů", "50 až 69", "70 až 84", "85 a víc"];

function choiceLabel(eventId: string, choiceId: string) {
  const event = { ...EVENTS, ...JUNIOR_EVENTS }[eventId as keyof typeof EVENTS];
  const choice = event?.choices.find((c) => c.id === choiceId);
  return event && choice ? `${event.title}: ${choice.label}` : null;
}

function ClassCard({ klass }: { klass: Klass }) {
  const [data, setData] = useState<Overview | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.rpc("class_overview", { p_class_id: klass.id });
    setFailed(Boolean(error));
    if (!error) setData(data as Overview);
  }, [klass.id]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <article className="rounded-card border border-border bg-surface p-6">
      <h3 className="text-xl font-bold">
        {klass.school_name}
        {klass.grade && `, ${klass.grade}`}
      </h3>
      <p className="mt-4 text-sm text-muted">Kód pro žáky</p>
      <p className="font-display text-5xl font-extrabold tracking-widest">{klass.code}</p>
      {failed && <p className="mt-4 text-error">Výsledky se nepodařilo načíst.</p>}
      {data && data.games === 0 && <p className="mt-4">Zatím nikdo nedohrál.</p>}
      {data && data.games > 0 && (
        <>
          <p className="mt-4">
            {plural(data.games, "hra", "hry", "her")}, průměrné skóre{" "}
            <strong>{data.avg_score?.toLocaleString("cs-CZ")}</strong>
          </p>
          <dl className="mt-4 space-y-2">
            {BANDS.map((label, i) => (
              <div key={label} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3 text-sm">
                <dt>{label}</dt>
                <dd aria-hidden className="h-3">
                  <div
                    className="h-full rounded-r-sm bg-primary"
                    style={{ width: `${(data.bands[i] / Math.max(...data.bands)) * 100}%` }}
                  />
                </dd>
                <dd className="tnum text-right">{data.bands[i]}</dd>
              </div>
            ))}
          </dl>
          {data.mistakes.length > 0 && (
            <>
              <h4 className="mt-6 font-semibold">O čem si promluvit</h4>
              <ul className="mt-2 space-y-1">
                {data.mistakes.map((m) => {
                  const label = choiceLabel(m.event, m.choice);
                  return label && <li key={label}>{`${m.count}× ${label}`}</li>;
                })}
              </ul>
            </>
          )}
        </>
      )}
      <button type="button" className="btn btn-outline mt-6" onClick={() => void load()}>
        Aktualizovat výsledky
      </button>
    </article>
  );
}
