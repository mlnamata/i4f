import { useState } from "react";
import { plural } from "../../../../minihra/engine/format.ts";
import { Block, Lab, LessonPage } from "../../components/lekce/LessonPage";
import { PAGES } from "../../content/pages";
import { pageMeta } from "../../lib/seo";

export const meta = () => pageMeta(PAGES.lekcePodvody);

export default function ScamLesson() {
  return (
    <LessonPage
      slug="podvody"
      title={
        <>
          Osm zpráv a&nbsp;<mark>tvoje peníze</mark>
        </>
      }
      lead="Podvodníci nehackují banku. Napíšou ti a počkají, až peníze pošleš ty. Projdi osm zpráv a rozhodni, které jsou v pořádku."
      quiz={[
        {
          q: "Volá ti „bankéř“, že někdo krade z tvého účtu, a chce peníze převést do bezpečí. Co uděláš?",
          options: [
            "Převedu je, dokud je čas",
            "Zavěsím a zavolám na číslo z karty nebo aplikace",
            "Nadiktuju mu kód z SMS",
          ],
          right: 1,
          why: "Žádný bezpečný účet neexistuje. Číslo na displeji jde podvrhnout, proto zavěs a zavolej na číslo, které znáš.",
        },
        {
          q: "Na inzerát se ozval kupec a poslal odkaz, kde máš zadat kartu, aby ti přišly peníze.",
          options: [
            "Zadám ji, prodávám přece já",
            "Nezadám, na příjem peněz stačí číslo účtu",
            "Pošlu fotku karty",
          ],
          right: 1,
          why: "Karta se zadává, když platíš. Kdo ti chce peníze poslat, potřebuje jen číslo účtu.",
        },
        {
          q: "Přišel ti kód z SMS a ty nic neplatíš. Co to znamená?",
          options: ["Banka něco testuje", "Někdo se právě snaží dostat do tvého účtu", "Přišla výplata"],
          right: 1,
          why: "Kód nikomu neříkej a zavolej do banky. Přečti si i text zprávy, často v něm stojí, co kódem potvrzuješ.",
        },
      ]}
      today={
        <p>
          Ulož si do telefonu číslo na zablokování karty, najdeš ho na její zadní straně. V aplikaci si nastav
          nízký denní limit pro platby na internetu. A s rodinou si domluvte otázku, na kterou zná odpověď jen
          skutečný člověk.
        </p>
      }
    >
      <Lab title="Máš osm nových zpráv">
        <Inbox />
      </Lab>
      <Block title="Čtyři věci, které mají společné">
        <p>
          <strong>Spěch.</strong> Balík se vrátí, účet se zablokuje, sleva skončí do večera.
        </p>
        <p>
          <strong>Odkaz nebo cizí číslo.</strong> Skutečnou adresu poznáš podle toho, co stojí těsně před
          koncovkou. V <em>ceskaposta.doplatek-29.info</em> je majitelem někdo, kdo si koupil{" "}
          <em>doplatek-29.info</em>.
        </p>
        <p>
          <strong>Tajemství.</strong> „Nikomu to neříkejte, ani v bance.“ Tohle po tobě nikdo poctivý nechce.
        </p>
        <p>
          <strong>Snadný výdělek.</strong> Půjčit účet, přeposlat peníze, dávat lajky za tisícovku denně.
        </p>
      </Block>
      <section className="on-dark bg-ink text-paper">
        <div className="wrap sec">
          <h2 className="h2 max-w-4xl">
            Už se to stalo? <span className="text-yellow">Rozhodují minuty.</span>
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {FIRST_AID.map((s, i) => (
              <li key={s.title}>
                <p className="tight text-7xl leading-none text-yellow">{i + 1}</p>
                <h3 className="mt-2 text-2xl">{s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="lead mt-10 max-w-prose">
            A řekni to doma. Podvodníci spoléhají na to, že se budeš stydět. Naletět může kdokoli.
          </p>
        </div>
      </section>
      <Block title="Nepůjčuj svůj účet">
        <p>
          Nabídka „přijmeš peníze, pošleš je dál a deset procent je tvých“ je praní peněz z podvodů. Říká se
          tomu <strong>bílý kůň</strong> a trestá se to, i když netušíš, odkud peníze jsou.
        </p>
        <p>Když už se to stalo, přestaň peníze posílat, nic nemaž a jdi na policii.</p>
      </Block>
    </LessonPage>
  );
}

const FIRST_AID = [
  {
    title: "Zavolej do banky",
    text: "Číslo je na kartě. Banka zablokuje kartu i účet a zkusí platbu zastavit.",
  },
  {
    title: "Zavolej policii",
    text: "Na 158, když se to děje právě teď. Oznámení pak přijmou na kterékoli služebně.",
  },
  { title: "Nic nemaž", text: "Vyfoť si zprávy, čísla, odkazy a potvrzení o platbě. Zapiš si čas." },
  {
    title: "Změň hesla",
    text: "Nejdřív do banky a e-mailu, z jiného zařízení než z toho, kam se někdo dostal.",
  },
];

const MESSAGES = [
  {
    from: "Česká pošta",
    text: "Vaše zásilka čeká na doručení. Doplaťte clo 29 Kč: ceskaposta.doplatek-29.info",
    scam: true,
    why: "Adresa nepatří poště. Dvacet devět korun je návnada, jde jim o číslo tvojí karty.",
  },
  {
    from: "Banka",
    text: "Platba 389 Kč kartou, Potraviny Plzeň, 17:42. Pokud jste ji nezadali, zavolejte na číslo na své kartě.",
    scam: false,
    why: "Běžné oznámení. Nechce po tobě kód ani klik a odkazuje na číslo, které už máš.",
  },
  {
    from: "+420 7•• ••• •••",
    text: "Ahoj mami, rozbil se mi mobil, tohle je nové číslo. Můžeš mi prosím poslat 8 000 na účet? Vrátím večer.",
    scam: true,
    why: "Chodí to i dětem jako „táta“. Zavolej na staré číslo, nebo se zeptej na něco, co ví jen ten pravý.",
  },
  {
    from: "Kupec z inzerátu",
    text: "Dobrý den, mám zájem o kolo. Platbu jsem poslal přes dopravce, stačí tady zadat kartu a peníze přijdou.",
    scam: true,
    why: "Na přijetí peněz kartu nikdy nezadáváš. Pošli číslo účtu a čekej, až peníze opravdu přijdou.",
  },
  {
    from: "Škola",
    text: "Lyžák: záloha 2 500 Kč do 15. ledna na školní účet uvedený v systému Bakaláři. Dotazy tělocvikáři.",
    scam: false,
    why: "Zpráva neposílá číslo účtu ani odkaz, jen tě pošle do systému, který škola používá.",
  },
  {
    from: "Finanční svoboda",
    text: "Z 5 000 Kč udělali naši klienti za měsíc 40 000 Kč. Garantovaný zisk, volná jen 3 místa!",
    scam: true,
    why: "Garantovaný zisk, tlak na čas a výsledky bez důkazu. Ověř jméno firmy v seznamu České národní banky.",
  },
  {
    from: "Brigáda z domova",
    text: "Stačí mít účet. Přijmeš platbu, pošleš ji dál a 10 % si necháš. Bez pohovoru, začít můžeš dneska.",
    scam: true,
    why: "Dělali by z tebe bílého koně. Přes tvůj účet by tekly peníze ukradené jiným lidem.",
  },
  {
    from: "Dopravce",
    text: "Balík od e-shopu, kde jste nakupovali, doručíme zítra 9–11 h. PIN k výdejnímu boxu najdete v naší aplikaci.",
    scam: false,
    why: "Nic nechce a balík čekáš. Když žádný nečekáš, zprávu nech být a nikam neklikej.",
  },
];

function Inbox() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const done = i >= MESSAGES.length;
  const answered = answers.length > i;
  const right = answers.filter((a, k) => a === MESSAGES[k].scam).length;

  if (done)
    return (
      <div className="tear max-w-2xl bg-paper p-6 md:p-10">
        <h3 className="h3">
          Poznáno {right} z {MESSAGES.length}
        </h3>
        <p className="lead mt-3">
          {right === MESSAGES.length
            ? "Neprošlo nic. Ukaž to doma, hlavně prarodičům."
            : "Ve skutečnosti stačí naletět jednou. Projdi si je znovu a všímej si odkazů, spěchu a toho, co po tobě chtějí."}
        </p>
        <button
          type="button"
          className="btn btn-main mt-6"
          onClick={() => {
            setI(0);
            setAnswers([]);
          }}
        >
          Projít znovu
        </button>
      </div>
    );

  const m = MESSAGES[i];
  const ok = answered && answers[i] === m.scam;
  return (
    <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div className="on-dark min-h-64 self-start rounded-[2rem] bg-ink p-5 text-paper md:p-7">
        <p className="flex justify-between gap-4">
          <strong>{m.from}</strong>
          <span className="tnum">
            {i + 1} z {MESSAGES.length}
          </span>
        </p>
        <p className="mt-4 rounded-2xl rounded-bl-none bg-paper p-4 text-lg leading-snug text-ink [overflow-wrap:anywhere]">
          {m.text}
        </p>
      </div>
      <div>
        {!answered ? (
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="btn flex-1 bg-error text-paper hover:bg-ink"
              onClick={() => setAnswers([...answers, true])}
            >
              Podvod
            </button>
            <button
              type="button"
              className="btn flex-1 bg-green text-paper hover:bg-ink"
              onClick={() => setAnswers([...answers, false])}
            >
              V pořádku
            </button>
          </div>
        ) : (
          <div>
            <p className={`stamp text-3xl md:text-4xl ${m.scam ? "text-error" : "text-green"}`}>
              {m.scam ? "Podvod" : "V pořádku"}
            </p>
            <button type="button" className="btn btn-main mt-8 w-full sm:w-auto" onClick={() => setI(i + 1)}>
              {i + 1 === MESSAGES.length ? "Ukázat výsledek" : "Další zpráva"}
            </button>
          </div>
        )}
        <p aria-live="polite" className="lead mt-6 max-w-prose">
          {answered && (
            <>
              <strong>{ok ? "Dobře." : m.scam ? "Pozor, tohle byl podvod." : "Tahle byla v pořádku."}</strong>{" "}
              {m.why}
            </>
          )}
        </p>
        {!answered && answers.length > 0 && (
          <p className="small mt-4 text-muted">
            Zatím poznáno: {plural(right, "zpráva", "zprávy", "zpráv")}.
          </p>
        )}
      </div>
    </div>
  );
}
