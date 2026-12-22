import { CONSENTS } from "../../supabase/functions/_shared/consents";
import { Form } from "./Form";

export function Newsletter({ title = "Nechceš nic propásnout?" }: { title?: string }) {
  return (
    <section id="novinky" className="on-dark bg-ink text-bg">
      <div className="wrap section grid gap-10 border-b border-muted lg:grid-cols-2">
        <div>
          <h2 className="h2">{title}</h2>
          <p className="mt-4 max-w-md">
            Jednou měsíčně: termíny, nové výzvy a kdy se otvírá registrace na Summit. Žádný spam.
          </p>
        </div>
        <Form
          dark
          form="newsletter"
          submit="Odebírat"
          consent={CONSENTS.newsletter}
          success="Skoro hotovo. Poslali jsme ti e-mail, klikni v něm na odkaz."
          fields={[
            { name: "email", label: "E-mail", type: "email", autoComplete: "email" },
            {
              name: "audience",
              label: "Jsem",
              type: "select",
              options: [
                { value: "student", label: "Student nebo studentka" },
                { value: "ucitel", label: "Učitel nebo učitelka" },
                { value: "partner", label: "Partner" },
                { value: "jine", label: "Někdo jiný" },
              ],
            },
          ]}
        />
      </div>
    </section>
  );
}
