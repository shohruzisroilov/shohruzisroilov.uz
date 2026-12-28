import type { Language } from "./config";

const MONTHS: Record<Language, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/** Posts are dated by day, so UTC keeps that day the same in every time zone. */
export function formatDate(date: string, language: Language, withYear = true): string {
  const d = new Date(date);
  const [year, month, day] = [d.getUTCFullYear(), MONTHS[language][d.getUTCMonth()], d.getUTCDate()];
  if (language === "uz") return `${withYear ? `${year}-yil ` : ""}${day}-${month}`;
  if (language === "ru") return `${day} ${month}${withYear ? ` ${year}` : ""}`;
  return `${month} ${day}${withYear ? `, ${year}` : ""}`;
}
