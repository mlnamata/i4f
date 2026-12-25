import { useRef, useState } from "react";
import { kc, plural } from "../../../minihra/engine/format.ts";
import { OBALKY } from "../../design/veci";
import { decade, FREE, PAY, verdict } from "../lib/decade";

const STEP = 5;
const clamp = (v: number, max: number) => Math.max(0, Math.min(max, Math.round(v / STEP) * STEP));

/**
 * První výplata v měřítku. Horní pásek ukazuje celý plat, spodní zvětšuje to, co z něj
 * zbyde; hranice mezi položkami jde táhnout myší, prstem i šipkami.
 */
export function PayStrip() {
  const [fun, setFun] = useState(35);
  const [invest, setInvest] = useState(30);
  const reserve = 100 - fun - invest;
  const track = useRef<HTMLDivElement>(null);

  const moveFun = (v: number) => setFun(clamp(v, 100 - invest));
  const moveInvest = (v: number) => setInvest(clamp(v, 100 - fun));

  function drag(kind: "fun" | "invest") {
    return (e: React.PointerEvent) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const box = track.current!.getBoundingClientRect();
      const at = ((e.clientX - box.left) / box.width) * 100;
      if (kind === "fun") moveFun(at);
      else moveInvest(100 - at);
    };
  }

  function keys(kind: "fun" | "invest") {
    return (e: React.KeyboardEvent) => {
      const value = kind === "fun" ? fun : invest;
      const move = kind === "fun" ? moveFun : moveInvest;
      // Investice jsou vpravo, takže šipka doleva posouvá hranici doleva a částka roste.
      const right = kind === "fun" ? STEP : -STEP;
      const next = {
        ArrowRight: value + right,
        ArrowLeft: value - right,
        ArrowUp: value + STEP,
        ArrowDown: value - STEP,
        Home: 0,
        End: 100,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      move(next);
    };
  }

  const handle = (kind: "fun" | "invest", left: number, value: number, label: string) => (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={kind === "fun" ? 100 - invest : 100 - fun}
      aria-valuenow={value}
      aria-valuetext={kc((FREE * value) / 100)}
      style={{ left: `${left}%` }}
      className="group absolute inset-y-0 -ml-[22px] flex w-11 cursor-ew-resize touch-none justify-center"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus();
      }}
      onPointerMove={drag(kind)}
      onKeyDown={keys(kind)}
    >
      <span aria-hidden className="h-full w-1 bg-paper transition-[width] duration-150 group-hover:w-1.5" />
      {/* Úchyty jsou v různé výšce, aby se při nulové rezervě nepřekryly. */}
      <span
        aria-hidden
        className={`absolute h-10 w-10 rounded-full border-[6px] border-ink bg-paper transition-transform duration-150 group-hover:scale-110 ${kind === "fun" ? "bottom-3" : "bottom-[3.75rem] md:bottom-16"}`}
      />
    </div>
  );

  const { worth, reserveMonths } = decade(fun, invest);
  const months = plural(Math.round(reserveMonths), "měsíc", "měsíce", "měsíců");
  const share = (v: number) => (v / PAY.salary) * 100;
  const fixed = [
    { label: "Bydlení", value: PAY.housing },
    { label: "Běžný život", value: PAY.living },
  ];

  return (
    <div>
      <div className="flex h-14 overflow-hidden md:h-20">
        {fixed.map((f) => (
          <div
            key={f.label}
            style={{ width: `${share(f.value)}%` }}
            className="overflow-hidden border-r-2 border-mark bg-ink px-2 py-2 text-[0.9375rem] leading-tight text-paper md:px-5 md:py-3"
          >
            <span className="block truncate">{f.label}</span>
            <span className="tnum block truncate font-bold">{kc(f.value)}</span>
          </div>
        ))}
        <div className="flex-1 bg-paper px-2 py-2 text-[0.9375rem] leading-tight md:px-5 md:py-3">
          <span className="block truncate">Zbývá</span>
          <span className="tnum block truncate font-bold">{kc(FREE)}</span>
        </div>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="block h-10 w-full fill-paper md:h-14"
      >
        <path d={`M${share(PAY.housing + PAY.living)},0 L100,0 L100,10 L0,10 Z`} />
      </svg>
      <div ref={track} className="relative flex h-64 select-none overflow-hidden md:h-[26rem]">
        <Part id="fun" label="Zábava" share={fun} className="bg-fun text-ink" />
        <Part id="reserve" label="Rezerva" share={reserve} className="bg-reserve text-paper" />
        <Part id="invest" label="Investice" share={invest} className="bg-invest text-ink" />
        {handle("fun", fun, fun, "Zábava")}
        {handle("invest", 100 - invest, invest, "Investice")}
      </div>
      <div className="mt-6 grid gap-x-12 gap-y-3 md:grid-cols-2">
        <p aria-live="polite" className="lead">
          Po deseti letech máš <strong className="tnum whitespace-nowrap">{kc(worth)}</strong>, z toho rezervu
          na {months}. {verdict(fun, invest)}
        </p>
        <p className="small max-w-prose">
          Táhni za předěly mezi barvami. Počítáme podle pravidel naší hry, s vymyšleným trhem a bez nečekaných
          výdajů. Nejde o investiční doporučení.
        </p>
      </div>
    </div>
  );
}

/** Část výplaty. Obálka stojí na spodní hraně a roste s podílem. */
function Part(props: { id: keyof typeof OBALKY; label: string; share: number; className: string }) {
  const { id, label, share, className } = props;
  return (
    <div style={{ width: `${share}%` }} className={`relative overflow-hidden ${className}`}>
      {share >= 15 && (
        <div className="px-2.5 py-3 leading-tight md:px-5 md:py-4">
          <span className="block truncate md:text-2xl">{label}</span>
          <span className="tight tnum block truncate text-2xl md:text-6xl md:leading-none">
            {kc((FREE * share) / 100)}
          </span>
        </div>
      )}
      <img
        src={OBALKY[id]}
        alt=""
        width={300}
        height={433}
        loading="lazy"
        draggable={false}
        style={{ transform: `translateX(-50%) scale(${0.5 + 0.5 * Math.sqrt(share / 100)})` }}
        className="pointer-events-none absolute -bottom-3 left-1/2 h-[62%] w-auto max-w-none origin-bottom transition-transform duration-200"
      />
    </div>
  );
}
