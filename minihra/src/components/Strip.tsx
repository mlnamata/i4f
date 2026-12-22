import { kc } from "../../engine/index.ts";

export interface Segment {
  key: string;
  label: string;
  value: number;
  className: string;
}

/** Barvy položek jsou v celé hře i na webu stejné. */
export const SEGMENT = {
  costs: "bg-ink text-bg",
  payments: "bg-error text-white",
  pension: "bg-primary-hover text-white",
  fun: "bg-border text-ink",
  reserve: "bg-primary text-white",
  invest: "bg-lime text-ink",
} as const;

/** Peníze jako pásek rozdělený v přesném poměru. */
export function Strip({ segments, label }: { segments: Segment[]; label: string }) {
  const visible = segments.filter((s) => s.value > 0);
  const total = visible.reduce((sum, s) => sum + s.value, 0);
  const summary = visible.map((s) => `${s.label} ${kc(s.value)}`).join(", ");
  return (
    <div role="img" aria-label={`${label}: ${summary}`} className="flex h-16 gap-0.5 sm:h-20">
      {visible.map((s) => (
        <div
          key={s.key}
          style={{ flexGrow: s.value, flexBasis: 0 }}
          className={`min-w-1 overflow-hidden p-2 text-sm font-medium leading-tight first:rounded-l-field last:rounded-r-field ${s.className}`}
        >
          {s.value / total > 0.2 && (
            <>
              <span className="block truncate">{s.label}</span>
              <span className="tnum block truncate">{kc(s.value)}</span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
