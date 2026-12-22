// Povolené hodnoty výběrů ve formulářích. Musí sedět s omezeními v databázi.
export const AUDIENCES = ["student", "ucitel", "partner", "jine"] as const;
export const GRADES = ["9. ZŠ", "1. SŠ", "2. SŠ", "3. SŠ", "4. SŠ", "VŠ"] as const;
export const MODULE_KEYS = [
  "rozpocet",
  "rezerva",
  "investovani",
  "dluhy",
  "podvody",
  "dane",
  "kariera",
  "poradte",
] as const;
export const INTERESTS = ["financni", "lidr_mentoring", "vecne_plneni", "media", "jine"] as const;
export const ROLE_KEYS = ["ambasador", "lektor", "dobrovolnik_summit", "mentor"] as const;
export const TOPICS = ["skoly", "partneri", "media", "hra", "jine"] as const;
