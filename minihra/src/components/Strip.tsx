import { kc } from "../../engine/index.ts";

export interface Segment {
  key: string;
  label: string;
  value: number;
  className: string;
}

/** Barvy položek jsou v celé hře i na webu stejné. */
export const SEGMENT = {
  costs: "bg-ink text-paper",
  payments: "bg-error text-paper",
  pension: "bg-border text-ink",
  fun: "bg-fun text-ink",
  reserve: "bg-reserve text-paper",
  invest: "bg-invest text-ink",
} as const;

/** Peníze jako pásek rozdělený v přesném poměru. */
export function Strip({ segments, label }: { segments: Segment[]; label: string }) {
  const visible = segments.filter((s) => s.value > 0);
  const total = visible.reduce((sum, s) => sum + s.value, 0);
  const summary = visible.map((s) => `${s.label} ${kc(s.value)}`).join(", ");
  return (
    <div
      role="img"
      aria-label={`${label}: ${summary}`}
      className="flex h-24 gap-0.5 overflow-hidden rounded-xl sm:h-28"
    >
      {visible.map((s) => (
        <div
          key={s.key}
          style={{ flexGrow: s.value, flexBasis: 0 }}
          className={`small min-w-1 overflow-hidden p-2 leading-tight sm:p-3 ${s.className}`}
        >
          {s.value / total > 0.2 && (
            <>
              <span className="block truncate">{s.label}</span>
              <span className="tight tnum block truncate text-xl leading-tight sm:text-2xl">
                {kc(s.value)}
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
