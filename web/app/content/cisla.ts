// Zákonná čísla, se kterými lekce počítají. Kontrola: jednou ročně v prosinci.
// Zdroje jsou vypsané u jednotlivých lekcí v content/lekce.ts.
export const CISLA = {
  rok: 2027,
  overeno: "23. 12. 2026",
  /** Podíly z hrubé mzdy, platí zaměstnanec */
  socialni: 0.071,
  zdravotni: 0.045,
  /** Pojistné, které platí zaměstnavatel navíc */
  socialniFirma: 0.248,
  zdravotniFirma: 0.09,
  dan: 0.15,
  slevaPoplatnik: 2_570,
  slevaStudent: 335,
  minimalniMzda: 24_900,
  minimalniHodina: 148.3,
  /** Od téhle měsíční odměny se z dohody platí pojistné */
  limitDpp: 12_500,
  limitDpc: 5_000,
  hodinyDpp: 300,
  /** Daň z úroků na spořicím účtu, strhává ji banka */
  danUrok: 0.15,
  inflace: [
    { rok: 2021, mira: 3.8 },
    { rok: 2022, mira: 15.1 },
    { rok: 2023, mira: 10.7 },
    { rok: 2024, mira: 2.4 },
    { rok: 2025, mira: 2.5 },
  ],
} as const;
