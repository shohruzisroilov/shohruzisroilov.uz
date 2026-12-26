"use client";

import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { Language, translations, formatDate } from "@/lib/i18n/translations";
import { DEFAULT_LANGUAGE, LANG_STORAGE_KEY } from "@/lib/i18n/detect";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations["uz"];
  formatDate: (date: Date | string | number, formatStr: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// useLayoutEffect warns during server rendering, where it never runs anyway.
const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const isLanguage = (value: string): value is Language => value in translations;

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  // LANGUAGE_SCRIPT has already put the visitor's language on <html>.
  useBrowserLayoutEffect(() => {
    const { lang } = document.documentElement;
    if (isLanguage(lang)) setLanguageState(lang);
  }, []);

  // Runs after the text above has been switched, still before the browser paints it.
  useBrowserLayoutEffect(() => {
    if (document.documentElement.lang === language) {
      document.documentElement.removeAttribute("data-lang-pending");
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Storage can be blocked; the choice then lasts until the page is reloaded.
    }
  };

  const t = translations[language] || translations.uz;

  const formatDateLocalized = (date: Date | string | number, formatStr: string) => {
    return formatDate(date, formatStr, language);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        formatDate: formatDateLocalized,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
