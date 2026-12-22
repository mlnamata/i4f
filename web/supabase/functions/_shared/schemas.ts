// Schémata formulářů. Používá je web (kontrola před odesláním) i Edge Function submit-form.
import * as z from "zod/mini";
import { AUDIENCES, GRADES, MODULE_KEYS, INTERESTS, ROLE_KEYS, TOPICS } from "./options.ts";

const REQUIRED = "Tohle pole potřebujeme vyplnit.";

const text = (max: number, min = 1) =>
  z
    .string(REQUIRED)
    .check(
      z.trim(),
      z.minLength(min, min > 1 ? "Napište prosím aspoň dva znaky." : REQUIRED),
      z.maxLength(max, `Text je moc dlouhý, vejde se sem ${max} znaků.`),
    );
const optional = (max: number) =>
  z.optional(z.string().check(z.trim(), z.maxLength(max, `Text je moc dlouhý, vejde se sem ${max} znaků.`)));
const email = z
  .string(REQUIRED)
  .check(
    z.trim(),
    z.toLowerCase(),
    z.email("V e-mailu něco chybí."),
    z.maxLength(200, "E-mail je moc dlouhý."),
  );
const pick = <const T extends readonly string[]>(values: T) => z.enum(values, "Vyberte jednu z možností.");
const consent = z.literal(true, "Bez souhlasu formulář nemůžeme přijmout.");

export const SCHEMAS = {
  newsletter: z.object({ email, audience: pick(AUDIENCES), consent }),
  workshop: z.object({
    school_name: text(200, 2),
    city: text(100, 2),
    contact_name: text(100, 2),
    contact_email: email,
    grade: pick(GRADES),
    student_count: z.coerce
      .number("Napište počet číslem.")
      .check(
        z.int("Napište počet číslem."),
        z.gte(1, "Napište počet číslem."),
        z.lte(200, "Nejvýš 200 žáků na jeden workshop."),
      ),
    module: pick(MODULE_KEYS),
    preferred_date: optional(200),
    note: optional(2000),
    consent,
  }),
  partner: z.object({
    company: text(200, 2),
    contact_name: text(100, 2),
    position: optional(100),
    email,
    phone: optional(30),
    interest: pick(INTERESTS),
    message: optional(3000),
    consent,
  }),
  volunteer: z.object({
    full_name: text(100, 2),
    email,
    school: optional(200),
    grade: optional(20),
    role: pick(ROLE_KEYS),
    motivation: optional(1000),
    is_adult: z.pipe(
      pick(["ano", "ne"]),
      z.transform((v) => v === "ano"),
    ),
    consent,
  }),
  contact: z.object({
    full_name: text(100, 2),
    email,
    topic: pick(TOPICS),
    message: text(5000, 2),
  }),
};

export type FormName = keyof typeof SCHEMAS;
export type FormData<T extends FormName> = z.output<(typeof SCHEMAS)[T]>;
