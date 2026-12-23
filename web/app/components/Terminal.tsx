/**
 * Chyba aplikace jako platební terminál. Barevné klávesy jsou skutečná tlačítka
 * a chovají se jako na terminálu: červená odejde, zelená to zkusí znovu.
 */
export function Terminal() {
  return (
    <main className="on-dark flex min-h-dvh items-center bg-ink py-12 text-paper">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <h1 className="h1">
            Transakce <span className="text-pink">zamítnuta</span>
          </h1>
          <p className="lead mt-6 max-w-lg">
            Stránka se zasekla a může za to náš kód, ne ty. Zelená klávesa ji načte znovu, červená tě vrátí na
            úvod.
          </p>
          <p className="mt-6 max-w-lg border-t-2 border-muted pt-5">
            Stalo se ti to v obchodě a částka v aplikaci přesto zmizela? Většinou je jen zablokovaná a banka
            ji za pár dní sama uvolní. Účtenku se zamítnutím si nech.
          </p>
        </div>
        <div className="mx-auto w-full max-w-xs rounded-[2rem] bg-border p-5 text-ink">
          <div className="rounded-xl bg-green p-5 text-paper">
            <p>Invest4Future</p>
            <p className="tight mt-3 text-4xl uppercase leading-none">Zkuste kartu znovu</p>
            <p className="mt-3">kód: rozbitá stránka</p>
          </div>
          <div aria-hidden className="mt-5 grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
              <span
                key={n}
                className="tight flex h-12 items-center justify-center rounded-lg bg-paper text-2xl"
              >
                {n}
              </span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <a
              href="/"
              className="flex min-h-14 items-center justify-center rounded-lg bg-error text-lg font-bold text-paper"
            >
              Na úvod
            </a>
            <button
              type="button"
              onClick={() => location.reload()}
              className="min-h-14 rounded-lg bg-green text-lg font-bold text-paper"
            >
              Načíst znovu
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
