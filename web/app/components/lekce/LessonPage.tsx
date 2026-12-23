import { useCallback, type ReactNode } from "react";
import { Link } from "react-router";
import { plural } from "../../../../minihra/engine/format.ts";
import { CISLA } from "../../content/cisla";
import { LEKCE, lekce, type LessonSlug } from "../../content/lekce";
import { useProgress } from "../../lib/progress";
import { PageHero } from "../PageHero";
import { PlayLink } from "../PlayLink";
import { Cover } from "./Cover";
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
      <PageHero
        tone="yellow"
        title={title}
        lead={lead}
        art={
          <div aria-hidden className="mx-auto hidden w-full max-w-sm rotate-2 lg:block">
            <Cover slug={slug} />
          </div>
        }
      >
        <Link to="/nauc-se" className="link inline-flex min-h-11 items-center font-bold">
          Všechny lekce
        </Link>
        <span>
          Lekce {index + 1} ze {LEKCE.length}, asi {plural(lesson.minutes, "minuta", "minuty", "minut")}
        </span>
      </PageHero>

      {children}

      <section className="on-green bg-green text-paper">
        <div className="wrap sec">
          <h2 className="h2 mb-10">Zkus si to bez nápovědy</h2>
          <Quiz questions={quiz} onDone={onDone} />
        </div>
      </section>

      <section className="on-yellow bg-yellow">
        <div className="wrap grid gap-6 py-12 md:py-16 lg:grid-cols-[4fr_8fr] lg:gap-16">
          <h2 className="h2">Udělej dneska</h2>
          <div className="lead max-w-prose space-y-4">{today}</div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[8fr_4fr] lg:gap-16">
        <div>
          {next ? (
            <Link
              to={`/nauc-se/${next.slug}`}
              className="group grid items-center gap-6 sm:grid-cols-[13rem_1fr]"
            >
              <span aria-hidden className="block">
                <span className="sheet block [--tilt:-2deg]">
                  <Cover slug={next.slug} />
                </span>
              </span>
              <span>
                <span className="block">Další lekce</span>
                <span className="h2 tight block uppercase leading-none underline-offset-8 group-hover:underline">
                  {next.title}
                </span>
                <span className="lead mt-2 block">{next.question}</span>
              </span>
            </Link>
          ) : (
            <div>
              <h2 className="h2">Teď si to zahraj</h2>
              <p className="lead mt-4 max-w-prose">
                Ve hře Prvních 10 let použiješ všech sedm lekcí najednou. Každý rok rozdělíš výplatu a pak se
                něco stane.
              </p>
              <PlayLink className="btn btn-main mt-6">Zahrát si hru</PlayLink>
            </div>
          )}
        </div>
        <Sources slug={slug} />
      </section>
    </article>
  );
}

function Sources({ slug }: { slug: LessonSlug }) {
  return (
    <div className="small border-t-2 border-ink pt-4">
      <h2 className="tight text-xl normal-case">Odkud to víme</h2>
      <ul className="mt-2 space-y-1.5">
        {lekce(slug).sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} className="link decoration-1">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-muted">
        Zákonná čísla platí pro rok {CISLA.rok}, zkontrolovali jsme je {CISLA.overeno}. Lekce vysvětluje, jak
        věci fungují. Není to daňové ani investiční poradenství.
      </p>
    </div>
  );
}

/** Odstavec lekce: nadpis vlevo, text vpravo. */
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="wrap grid gap-4 py-10 md:py-14 lg:grid-cols-[4fr_8fr] lg:gap-16">
      <h2 className="h3 max-w-xs">{title}</h2>
      <div className="max-w-prose space-y-4 text-lg">{children}</div>
    </section>
  );
}

/** Místo, kde se něco zkouší: světlý pruh přes celou šířku. */
export function Lab({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-mist">
      <div className="wrap py-12 md:py-20">
        <h2 className="h2 max-w-4xl">{title}</h2>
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
        <label htmlFor={props.id} className="font-bold">
          {props.label}
        </label>
        <output htmlFor={props.id} className="tight tnum whitespace-nowrap text-2xl">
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
        className="mt-0.5 h-6 w-6 shrink-0 accent-green"
      />
      <span>
        <span className="font-bold">{props.label}</span>
        {props.note && <span className="small block text-muted">{props.note}</span>}
      </span>
    </label>
  );
}
