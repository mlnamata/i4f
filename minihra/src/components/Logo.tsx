/** Wordmark pro použití v textu. Křivky pro tisk jsou ve web/public/brand. */
export function Logo() {
  return (
    <span role="img" className="tight text-3xl leading-none" aria-label="I4F">
      <span aria-hidden>
        I<span className="mx-0.5 inline-block bg-orange px-1 py-1.5 text-ink">4</span>F
      </span>
    </span>
  );
}
