import { useRef, useState } from "react";
import { kc } from "../../../minihra/engine/format.ts";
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
      className="absolute inset-y-0 -ml-[22px] flex w-11 cursor-ew-resize touch-none items-center justify-center"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.focus();
      }}
      onPointerMove={drag(kind)}
      onKeyDown={keys(kind)}
    >
      <span aria-hidden className="h-14 w-3 rounded-full border-2 border-ink bg-surface" />
    </div>
  );

  const { worth, reserveMonths } = decade(fun, invest);
  const share = (v: number) => (v / PAY.salary) * 100;
  const fixed = [
    { label: "Bydlení", value: PAY.housing },
    { label: "Jídlo, doprava, mobil", value: PAY.living },
  ];

  return (
    <div>
      <h2 className="h3">První výplata je {kc(PAY.salary)}. Rozděl, co zbyde.</h2>
      <div className="mt-5 flex h-14 gap-0.5">
        {fixed.map((f) => (
          <div
            key={f.label}
            style={{ width: `${share(f.value)}%` }}
            className="overflow-hidden bg-muted px-2 py-1.5 text-sm leading-tight first:rounded-l-field md:px-3"
          >
            <span className="block truncate">{f.label}</span>
            <span className="tnum block truncate font-semibold">{kc(f.value)}</span>
          </div>
        ))}
        <div className="flex-1 rounded-tr-field bg-bg px-2 py-1.5 text-sm leading-tight text-ink md:px-3">
          <span className="block truncate">Zbývá</span>
          <span className="tnum block truncate font-semibold">{kc(FREE)}</span>
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 100 10" preserveAspectRatio="none" className="block h-8 w-full fill-bg/15">
        <path d={`M${share(PAY.housing + PAY.living)},0 L100,0 L100,10 L0,10 Z`} />
      </svg>
      <div ref={track} className="relative flex h-32 select-none overflow-hidden rounded-b-field md:h-40">
        <Part label="Zábava" share={fun} className="bg-border text-ink" />
        <Part label="Rezerva" share={reserve} className="bg-primary text-white" />
        <Part label="Investice" share={invest} className="bg-lime text-ink" />
        {handle("fun", fun, fun, "Zábava")}
        {handle("invest", 100 - invest, invest, "Investice")}
      </div>
      <p aria-live="polite" className="mt-5 max-w-prose md:text-lg">
        Za deset let z toho je{" "}
        <strong className="tnum whitespace-nowrap font-display text-2xl font-extrabold md:text-3xl">
          {kc(worth)}
        </strong>{" "}
        a rezerva na {Math.round(reserveMonths)} {reserveMonths < 1.5 && reserveMonths >= 0.5 ? "měsíc" : reserveMonths >= 1.5 && reserveMonths < 4.5 ? "měsíce" : "měsíců"}.{" "}
        {verdict(fun, invest)}
      </p>
      <p className="small mt-3 max-w-prose text-border">
        Počítáno podle pravidel naší hry, s fiktivním trhem a bez nečekaných výdajů. Nejde o
        investiční doporučení.
      </p>
    </div>
  );
}

function Part({ label, share, className }: { label: string; share: number; className: string }) {
  return (
    <div style={{ width: `${share}%` }} className={`overflow-hidden ${className}`}>
      {share >= 15 && (
        <div className="px-3 py-3 leading-tight md:px-5 md:py-4">
          <span className="block truncate text-sm font-medium md:text-base">{label}</span>
          <span className="tnum mt-1 block truncate font-display text-lg font-extrabold md:text-3xl">
            {kc((FREE * share) / 100)}
          </span>
        </div>
      )}
    </div>
  );
}
