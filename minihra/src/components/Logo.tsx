/** Wordmark pro použití v textu. Křivky pro tisk jsou ve web/public/brand. */
export function Logo() {
  return (
    <span
      role="img"
      className="text-[2.1rem] font-black leading-none tracking-tight [font-stretch:66%]"
      aria-label="I4F"
    >
      <span aria-hidden>
        I
        <span className="mx-0.5 inline-block rounded bg-spark px-1.5 py-1 text-ink [.on-brand_&]:bg-accent">
          4
        </span>
        F
      </span>
    </span>
  );
}
