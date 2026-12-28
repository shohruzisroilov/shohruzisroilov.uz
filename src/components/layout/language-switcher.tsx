"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { LANGUAGES, LANG_COOKIE, localePath, stripLanguage, type Language } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

const remember = (language: Language) => {
  document.cookie = `${LANG_COOKIE}=${language}; path=/; max-age=31536000; samesite=lax`;
};

/** Links to this same page in the other languages; the choice is kept for the next visit. */
export function LanguageSwitcher({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const { language, t } = useLanguage();
  const path = stripLanguage(usePathname());
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  // Plain links on purpose: the new page has to load with its own <html lang>
  const links = (className: (active: boolean) => string) =>
    LANGUAGES.map(({ code, label }) => (
      <a
        key={code}
        href={localePath(code, path)}
        hrefLang={code}
        lang={code}
        aria-current={language === code ? "true" : undefined}
        onClick={() => remember(code)}
        className={className(language === code)}
      >
        {label}
        {variant === "desktop" && language === code && <Check size={16} className="text-accent" />}
      </a>
    ));

  if (variant === "mobile") {
    return (
      <div className="flex gap-6" role="group" aria-label={t.nav.selectLanguage}>
        {links((active) =>
          cn(
            "py-2.5 text-base underline decoration-2 underline-offset-8",
            active ? "font-bold decoration-accent" : "text-muted-foreground decoration-transparent"
          )
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-11 items-center gap-1 rounded-md px-3 text-[0.9375rem] transition-colors duration-200 hover:bg-foreground/[0.06]"
        aria-label={`${language.toUpperCase()}, ${t.nav.selectLanguage}`}
        aria-expanded={isOpen}
      >
        {language.toUpperCase()}
        <ChevronDown size={15} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-44 animate-fade-in rounded-md border border-border bg-background p-1">
          {links((active) =>
            cn(
              "flex h-10 w-full items-center justify-between rounded-[6px] px-3 text-[0.9375rem] transition-colors duration-200 hover:bg-foreground/[0.06]",
              active && "font-bold"
            )
          )}
        </div>
      )}
    </div>
  );
}
