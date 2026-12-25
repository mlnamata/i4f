import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "./Form";
import { Pruh } from "./Obrazek";

interface Props {
  title?: string;
  lead?: string;
}

export function Newsletter({
  title = "Jednou měsíčně, a jen když je co říct",
  lead = "Nová lekce, výzva ve hře, pořadí tříd a termíny. Odhlásíš se jedním klikem.",
}: Props) {
  return (
    <Pruh id="novinky" vec="schranka">
      <h2 className="h2">{title}</h2>
      <p className="lead mb-8 mt-4 max-w-md">{lead}</p>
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
    </Pruh>
  );
}
