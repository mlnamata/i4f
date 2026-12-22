import { Plus } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-border">
      {items.map((i) => (
        <details key={i.q} className="group border-b border-border">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-bold md:text-xl [&::-webkit-details-marker]:hidden">
            {i.q}
            <Plus
              aria-hidden
              strokeWidth={1.5}
              className="shrink-0 transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-prose pb-6">{i.a}</p>
        </details>
      ))}
    </div>
  );
}
