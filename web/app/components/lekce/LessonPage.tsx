import { useCallback, type ReactNode } from "react";
import { Link } from "react-router";
import { plural } from "../../../../minihra/engine/format.ts";
import { CISLA } from "../../content/cisla";
import { LEKCE, lekce, type LessonSlug } from "../../content/lekce";
import { useProgress } from "../../lib/progress";
import { LEKCE_VEC } from "../../lib/obrazky";
import { Pruh } from "../Obrazek";
import { PageHero } from "../PageHero";
import { PlayLink } from "../PlayLink";
import { Quiz, type Question } from "./Quiz";

interface Props {
  slug: LessonSlug;
  title: ReactNode;
  lead: ReactNode;
  children: ReactNode;
  quiz: Question[];
  /** Jedna věc, která jde udělat hned dneska */
  today: ReactNode;
}

export function LessonPage({ slug, title, lead, children, quiz, today }: Props) {
  const lesson = lekce(slug);
  const index = LEKCE.findIndex((l) => l.slug === slug);
  const next = LEKCE[index + 1];
  const { finish } = useProgress();
  const onDone = useCallback(() => finish(slug), [finish, slug]);

  return (
    <article>
      <PageHero title={title} lead={lead} vec={LEKCE_VEC[slug]}>
        <Link to="/nauc-se" className="link inline-flex min-h-11 items-center text-lg font-bold">
          Všechny lekce
        </Link>
        <span className="text-lg">
          Lekce {index + 1} ze {LEKCE.length}, asi {plural(lesson.minutes, "minuta", "minuty", "minut")}
        </span>
      </PageHero>

      {children}

      <section className="on-brand bg-brand text-onbrand">
        <div className="wrap sec">
          <h2 className="h2 mb-10">Zkus si to bez nápovědy</h2>
          <Quiz questions={quiz} onDone={onDone} />
        </div>
      </section>

      <section className="wrap sec">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[5fr_7fr]">
          <h2 className="h2">Udělej dneska</h2>
          <div className="space-y-4 text-xl leading-snug md:text-2xl md:leading-snug">{today}</div>
        </div>
        <Sources slug={slug} />
      </section>

      <Pruh vec={next ? LEKCE_VEC[next.slug] : "auto"}>
        <h2 className="h2">{next ? next.title : "Teď si to zahraj"}</h2>
        <p className="lead mt-4 max-w-lg">
          {next
            ? next.question
            : "Ve hře Prvních 10 let použiješ všech sedm lekcí najednou. Každý rok rozdělíš výplatu a pak se něco stane."}
        </p>
        <div className="mt-8">
          {next ? (
            <Link to={`/nauc-se/${next.slug}`} className="btn btn-main">
              Další lekce
            </Link>
          ) : (
            <PlayLink className="btn btn-main">Zahrát si hru</PlayLink>
          )}
        </div>
      </Pruh>
    </article>
  );
}

function Sources({ slug }: { slug: LessonSlug }) {
  return (
    <div className="small mt-16 grid gap-x-16 gap-y-3 lg:grid-cols-[5fr_7fr]">
      <h2 className="tight !normal-case text-2xl">Odkud to víme</h2>
      <ul className="space-y-1.5">
        {lekce(slug).sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="link decoration-1">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="lg:col-start-2">
        Zákonná čísla platí pro rok {CISLA.rok}, zkontrolovali jsme je {CISLA.overeno}. Lekce vysvětluje, jak
        věci fungují. Není to daňové ani investiční poradenství.
      </p>
    </div>
  );
}

/** Odstavec lekce: nadpis vlevo, text vpravo. */
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="wrap grid gap-x-16 gap-y-4 py-14 md:py-20 lg:grid-cols-[5fr_7fr]">
      <h2 className="text-[clamp(2.5rem,4.2vw,4rem)]">{title}</h2>
      <div className="max-w-prose space-y-4 text-xl leading-relaxed">{children}</div>
    </section>
  );
}

/** Místo, kde se něco zkouší: světlý pruh přes celou šířku. */
export function Lab(props: { title: string; intro?: ReactNode; pink?: boolean; children: ReactNode }) {
  const { title, intro, pink, children } = props;
  return (
    <section className={pink ? "on-pink bg-fun" : "bg-mark"}>
      <div className="wrap sec">
        <h2 className="h2 max-w-5xl">{title}</h2>
        {intro && <p className="lead mt-4 max-w-prose">{intro}</p>}
        <div className="mt-8 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

/** Popsaný posuvník s hodnotou vpravo. */
export function Slider(props: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  shown: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={props.id} className="text-lg font-bold">
          {props.label}
        </label>
        <output htmlFor={props.id} className="huge tnum whitespace-nowrap text-4xl">
          {props.shown}
        </output>
      </div>
      <input
        id={props.id}
        type="range"
        className="money-range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        aria-valuetext={props.shown}
        onChange={(e) => props.onChange(Number(e.target.value))}
      />
    </div>
  );
}

/** Zaškrtávátko s vysvětlením. */
export function Check(props: {
  label: string;
  note?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
        className="mt-0.5 h-6 w-6 shrink-0 accent-brandtext"
      />
      <span>
        <span className="font-bold">{props.label}</span>
        {props.note && <span className="small block">{props.note}</span>}
      </span>
    </label>
  );
}
