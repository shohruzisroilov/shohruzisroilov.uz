"use client";

import { createContext, useContext, useMemo } from "react";
import type { Language } from "@/lib/i18n/config";
import { formatDate } from "@/lib/i18n/format-date";
import type { Dictionary } from "@/lib/i18n/translations";

interface LanguageContextType {
  language: Language;
  t: Dictionary;
  formatDate: (date: string, withYear?: boolean) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/** Gets only the texts of the page's language, so the browser never downloads the other two. */
export function LanguageProvider({
  language,
  dictionary,
  children,
}: {
  language: Language;
  dictionary: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo(
    () => ({
      language,
      t: dictionary,
      formatDate: (date: string, withYear?: boolean) => formatDate(date, language, withYear),
    }),
    [language, dictionary]
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
