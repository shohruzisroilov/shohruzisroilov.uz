import type { Language } from "./translations";

/** A language the visitor picked by hand. Always wins over the country. */
export const LANG_STORAGE_KEY = "portfolio_lang";
/** Language for the visitor's country, set in src/middleware.ts. */
export const GEO_LANG_COOKIE = "geo_lang";

export const DEFAULT_LANGUAGE: Language = "uz";

// CIS members plus Turkmenistan (associate member). Uzbekistan has its own language above.
const RUSSIAN_COUNTRIES = new Set(["RU", "BY", "KZ", "KG", "TJ", "TM", "AM", "AZ", "MD"]);

export function languageForCountry(country: string): Language {
  const code = country.toUpperCase();
  if (code === "UZ") return "uz";
  return RUSSIAN_COUNTRIES.has(code) ? "ru" : "en";
}

/**
 * Runs in <head> before the first paint. Pages are prerendered in Uzbek, so for a
 * Russian or English visitor the text stays hidden until React has switched it,
 * instead of flashing Uzbek first. The timeout shows the page even if scripts fail.
 */
export const LANGUAGE_SCRIPT = `(function(){try{var d=document.documentElement,l=null;try{l=localStorage.getItem("${LANG_STORAGE_KEY}")}catch(e){}if(!/^(uz|ru|en)$/.test(l||"")){var m=document.cookie.match(/(?:^|; )${GEO_LANG_COOKIE}=(uz|ru|en)(?:;|$)/);l=m?m[1]:"${DEFAULT_LANGUAGE}"}d.lang=l;if(l!=="${DEFAULT_LANGUAGE}"){d.setAttribute("data-lang-pending","");setTimeout(function(){d.removeAttribute("data-lang-pending")},2000)}}catch(e){}})()`;
