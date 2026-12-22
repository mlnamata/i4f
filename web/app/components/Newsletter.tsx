import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "./Form";

export function Newsletter() {
  return (
    <section id="novinky" className="bg-orange text-ink">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h2">Napíšeme ti, až otevřeme registraci</h2>
          <p className="lead mt-4 max-w-md">
            Jednou měsíčně přijde e-mail s termíny, novou výzvou a pořadím ligy.
          </p>
        </div>
        <Form
          form="newsletter"
          submit="Odebírat novinky"
          consent={CONSENTS.newsletter}
          success="Poslali jsme ti e-mail. Klikni v něm na odkaz, tím odběr potvrdíš."
          fields={[
            { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
            {
              name: "audience",
              label: "Kdo jsi",
              type: "select",
              options: [
                { value: "student", label: "Student nebo studentka" },
                { value: "ucitel", label: "Učitel nebo učitelka" },
                { value: "partner", label: "Z firmy nebo organizace" },
                { value: "jine", label: "Někdo jiný" },
              ],
            },
          ]}
        />
      </div>
    </section>
  );
}
