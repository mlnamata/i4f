import type { ReactNode } from "react";

export function PageHero({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="on-dark bg-ink text-bg">
      <div className="wrap pb-14 pt-10 md:pb-20 md:pt-16">
        <h1 className="h1 max-w-3xl">{title}</h1>
        {lead && <p className="mt-5 max-w-xl text-lg md:text-xl">{lead}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
