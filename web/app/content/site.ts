// Jediné místo pro údaje, které se teprve doplní. null = web údaj nezobrazí nebo ukáže náhradní text.
// Přehled chybějících údajů vypíše `npm run chybi -w web`.

export interface Person {
  name: string;
  role: string;
  school?: string;
  /** Soubor v public/img, fotka jen s písemným souhlasem */
  photo?: string;
}

export interface Site {
  email: string | null;
  schoolsEmail: string | null;
  partnersEmail: string | null;
  phone: string | null;
  instagram: string | null;
  tiktok: string | null;
  linkedin: string | null;
  /** Den a začátek Summitu, např. "2027-11-19T09:00:00+01:00". Vyplnit až po potvrzení. */
  summitDate: string | null;
  summitVenue: string | null;
  /** Název spolku, IČO a sídlo po zápisu do rejstříku */
  association: { name: string; ico: string; address: string; accountUrl: string | null } | null;
  guarantor: Person | null;
  /** 3–4 věty zakladatele: kdy a proč ho napadlo, že se o penězích ve škole učí málo */
  founderStory: string | null;
  team: Person[];
  patrons: Person[];
  /** Cesta k PDF, až budou potvrzené ceny a kontakt, např. "/materialy/i4f-one-pager.pdf" */
  onePager: string | null;
}

export const site: Site = {
  email: null,
  schoolsEmail: null,
  partnersEmail: null,
  phone: null,
  instagram: null,
  tiktok: null,
  linkedin: null,
  summitDate: null,
  summitVenue: null,
  association: null,
  guarantor: null,
  founderStory: null,
  team: [],
  patrons: [],
  onePager: null,
};

export const LESSON_PLAN = "/materialy/metodika-prvnich-10-let.pdf";
