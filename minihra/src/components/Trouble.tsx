import { Component, type ReactNode } from "react";
import { saveGame } from "../lib/storage";
import type { Vec } from "../../../web/design/veci";
import { Bar } from "./Bar";
import { Shell, Split } from "./Screen";

/** Stav, kdy hra nemůže pokračovat: obrázek, co se stalo a dvě tlačítka, co s tím. */
export function Stop(props: { vec: Vec; title: string; text: string; children: ReactNode }) {
  return (
    <Shell header={<Bar />}>
      <Split vec={props.vec}>
        <h1 className="text-[clamp(3.1rem,7vw,5.5rem)]">{props.title}</h1>
        <p className="mt-5 max-w-prose text-lg">{props.text}</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">{props.children}</div>
      </Split>
    </Shell>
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
      <Stop
        vec="naplast"
        title="Hra se zasekla"
        text="Může za to náš kód, ne ty. Zkus ji načíst znovu. Když to nepomůže, začni novou hru, rozehraná se smaže."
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
      </Stop>
    );
  }
}
