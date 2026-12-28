export type Language = "uz" | "ru" | "en";

export const LANGUAGES: { code: Language; label: string; locale: string }[] = [
  { code: "uz", label: "O'zbek", locale: "uz_UZ" },
  { code: "ru", label: "Русский", locale: "ru_RU" },
  { code: "en", label: "English", locale: "en_US" },
];

/** Uzbek pages have no prefix (/about); the others live under /ru and /en. */
export const DEFAULT_LANGUAGE: Language = "uz";

/** Set when the visitor picks a language by hand. Always wins over the country. */
export const LANG_COOKIE = "lang";

export const isLanguage = (value: string | undefined): value is Language =>
  LANGUAGES.some((language) => language.code === value);

/** "/about" in the given language: /about, /ru/about, /en/about. */
export function localePath(language: Language, path: string): string {
  if (language === DEFAULT_LANGUAGE) return path;
  return path === "/" ? `/${language}` : `/${language}${path}`;
}

/** The page's path without its language. Uzbek pages are "/uz/…" on the server and bare in the browser. */
export function stripLanguage(pathname: string): string {
  return pathname.replace(/^\/(uz|ru|en)(?=\/|$)/, "") || "/";
}
