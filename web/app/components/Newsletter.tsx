import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "./Form";

interface Props {
  title?: string;
  lead?: string;
}

export function Newsletter({
  title = "Jednou měsíčně, a jen když je co říct",
  lead = "Nová lekce, výzva ve hře, pořadí tříd a termíny. Odhlásíš se jedním klikem.",
}: Props) {
  return (
    <section id="novinky" className="border-t border-border bg-mist">
      <div className="wrap sec grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="lead mt-4 max-w-md text-muted">{lead}</p>
        </div>
        <Form
          form="newsletter"
          submit="Odebírat novinky"
          consent={CONSENTS.newsletter}
          success={{
            title: "Teď se podívej do e-mailu",
            next: [
              "Přijde ti zpráva s odkazem.",
              "Klikni na něj, tím odběr potvrdíš.",
              "Nic nepřišlo? Zkus spam.",
            ],
          }}
          fields={[
            { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
            {
              name: "audience",
              label: "Kdo jsi",
              type: "select",
              options: [
                { value: "student", label: "Studuju" },
                { value: "ucitel", label: "Učím" },
                { value: "partner", label: "Jsem z firmy nebo organizace" },
                { value: "jine", label: "Něco jiného" },
              ],
            },
          ]}
        />
      </div>
    </section>
  );
}
