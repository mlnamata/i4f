/** Wordmark pro použití v textu. Křivky pro tisk jsou ve web/public/brand. */
export function Logo() {
  return (
    <span className="font-display text-2xl font-extrabold leading-none tracking-tight" aria-label="I4F">
      <span aria-hidden>
        I<span className="text-lime">4</span>F
      </span>
    </span>
  );
}
