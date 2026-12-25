import { Component, type ReactNode } from "react";
import { saveGame } from "../lib/storage";
import { Bar } from "./Bar";

/**
 * Stavy, kdy hra nemůže pokračovat, vypadají jako bankomat: displej s hlášením
 * a po stranách tlačítka, která opravdu něco dělají.
 */
export function Atm(props: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="on-brand flex min-h-dvh flex-col bg-brand px-4 py-4 text-onbrand sm:px-6">
      <header className="mx-auto w-full max-w-2xl">
        <Bar />
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 items-center py-10">
        <div className="w-full rounded-2xl bg-mist p-4 text-ink sm:p-8">
          <div className="on-dark rounded-xl bg-ink p-6 text-paper sm:p-10">
            <h1 className="text-3xl sm:text-5xl">{props.title}</h1>
            <p className="mt-4 max-w-prose text-lg">{props.text}</p>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{props.children}</div>
          <div aria-hidden className="mx-auto mt-6 h-3 w-2/3 rounded-full bg-ink" />
        </div>
      </main>
    </div>
  );
}

export class Trouble extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Atm
        title="Automat spolkl kartu"
        text="Hra se zasekla a může za to náš kód. Zkus ji načíst znovu. Když to nepomůže, začni novou hru, rozehraná se smaže."
      >
        <button type="button" className="btn btn-main" onClick={() => location.reload()}>
          Načíst znovu
        </button>
        <button
          type="button"
          className="btn btn-line"
          onClick={() => {
            saveGame(null);
            location.reload();
          }}
        >
          Začít novou hru
        </button>
      </Atm>
    );
  }
}
