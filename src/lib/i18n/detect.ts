import type { Language } from "./config";

// CIS members plus Turkmenistan (associate member). Uzbekistan is handled below.
const RUSSIAN_COUNTRIES = new Set(["RU", "BY", "KZ", "KG", "TJ", "TM", "AM", "AZ", "MD"]);

export function languageForCountry(country: string): Language {
  const code = country.toUpperCase();
  if (code === "UZ") return "uz";
  return RUSSIAN_COUNTRIES.has(code) ? "ru" : "en";
}
