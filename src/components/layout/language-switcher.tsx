"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LANGUAGES } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div role="group" aria-label={t.nav.language} className="flex">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          lang={lang.code}
          onClick={() => setLanguage(lang.code)}
          aria-label={lang.label}
          aria-pressed={language === lang.code}
          className={cn(
            "min-h-[44px] min-w-[36px] px-1.5 transition-colors hover:text-accent",
            language === lang.code ? "font-extrabold" : "text-muted",
          )}
        >
          {lang.short}
        </button>
      ))}
    </div>
  );
}
