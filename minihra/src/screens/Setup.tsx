import { useState } from "react";
import {
  JUNIOR,
  kc,
  STANDARD,
  type Career,
  type Goal,
  type Housing,
  type JuniorSetup,
  type SavingPlace,
  type StandardSetup,
} from "../../engine/index.ts";
import { Logo } from "../components/Logo";
import { OptionGroup } from "../components/OptionGroup";
import { Page, Step } from "../components/Screen";
import { GOALS } from "../lib/goals";
import { newSeed } from "../lib/storage";

function SetupHeader({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <Logo />
      <button type="button" className="min-h-11 px-2 underline underline-offset-4" onClick={onBack}>
        Zpět
      </button>
    </div>
  );
}

const PLACES: Record<Housing, string> = {
  rodice: "U rodičů",
  spolubydleni: "Spolubydlení",
  najem: "Vlastní nájem",
};

export function StandardSetupScreen(props: {
  onBack: () => void;
  onStart: (setup: StandardSetup) => void;
}) {
  const [career, setCareer] = useState<Career>("prace");
  const [housing, setHousing] = useState<Housing>("spolubydleni");
  const { careers, livingCost } = STANDARD;
  const c = careers[career];
  const first = c.studyYears > 0 ? c.studySalary : c.salary;
  const left = first - STANDARD.housing[housing] - livingCost;

  return (
    <Page header={<SetupHeader onBack={props.onBack} />}>
      <Step title="Je ti 18. Co dál?">
        <form
          className="mt-6 space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            props.onStart({ seed: newSeed(), career, housing });
          }}
        >
          <OptionGroup
            legend="Cesta"
            name="career"
            value={career}
            onChange={setCareer}
            options={[
              {
                value: "prace",
                label: "Jdu pracovat",
                detail: `${kc(careers.prace.salary)} čistého měsíčně, každý rok o 4 % víc`,
              },
              {
                value: "vs",
                label: "Jdu na vysokou",
                detail: `3 roky ${kc(careers.vs.studySalary)} z brigády, pak ${kc(careers.vs.salary)} a každý rok o 5 % víc`,
              },
            ]}
          />
          <OptionGroup
            legend="Bydlení"
            name="housing"
            value={housing}
            onChange={setHousing}
            options={(Object.keys(PLACES) as Housing[]).map((h) => ({
              value: h,
              label: PLACES[h],
              detail: `${kc(STANDARD.housing[h])} měsíčně`,
            }))}
          />
          <p aria-live="polite" className="rounded-card bg-ink px-5 py-4 text-bg">
            {left >= 0
              ? `Po bydlení a jídle, dopravě a mobilu (${kc(livingCost)}) ti první rok zbyde ${kc(left)} měsíčně.`
              : `Pozor: s jídlem, dopravou a mobilem (${kc(livingCost)}) ti první rok bude chybět ${kc(-left)} měsíčně. Co chybí, si půjčuješ s úrokem 25 % ročně.`}
          </p>
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Začít první rok
          </button>
        </form>
      </Step>
    </Page>
  );
}

export function JuniorSetupScreen(props: {
  onBack: () => void;
  onStart: (setup: JuniorSetup) => void;
}) {
  const [goal, setGoal] = useState<Goal>("kolo");
  const [place, setPlace] = useState<SavingPlace>("ucet");
  return (
    <Page header={<SetupHeader onBack={props.onBack} />}>
      <Step title={`Na co si našetříš ${kc(JUNIOR.goal)}?`}>
        <p className="mt-3 max-w-prose text-lg">
          Máš na to jeden školní rok. Kapesné je {kc(JUNIOR.allowance)} měsíčně, v červenci a srpnu
          přibyde brigáda za {kc(JUNIOR.summerJob)}.
        </p>
        <form
          className="mt-6 space-y-8"
          onSubmit={(e) => {
            e.preventDefault();
            props.onStart({ seed: newSeed(), goal, place });
          }}
        >
          <OptionGroup
            legend="Cíl"
            name="goal"
            value={goal}
            onChange={setGoal}
            options={(Object.keys(GOALS) as Goal[]).map((g) => ({
              value: g,
              label: GOALS[g].label,
              detail: kc(JUNIOR.goal),
            }))}
          />
          <OptionGroup
            legend="Kam budeš peníze odkládat"
            name="place"
            value={place}
            onChange={setPlace}
            options={[
              { value: "ucet", label: "Spořicí účet", detail: "úrok 3 % ročně, připisuje se každý měsíc" },
              { value: "prasatko", label: "Prasátko", detail: "peníze doma, bez úroku" },
            ]}
          />
          <button type="submit" className="btn btn-primary w-full sm:w-auto">
            Začít v září
          </button>
        </form>
      </Step>
    </Page>
  );
}
