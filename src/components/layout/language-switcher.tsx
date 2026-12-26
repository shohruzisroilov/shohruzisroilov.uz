"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { LANGUAGES } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "desktop" | "mobile";
}

export function LanguageSwitcher({ variant = "desktop" }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();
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

  if (variant === "mobile") {
    return (
      <div className="flex gap-6" role="group" aria-label={t.nav.selectLanguage}>
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={language === lang.code}
            className={cn(
              "py-2.5 text-base underline decoration-2 underline-offset-8",
              language === lang.code ? "font-bold decoration-accent" : "text-muted-foreground decoration-transparent"
            )}
          >
            {lang.label}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-11 items-center gap-1 rounded-md px-3 text-[0.9375rem] transition-colors duration-200 hover:bg-foreground/[0.06]"
        aria-label={t.nav.selectLanguage}
        aria-expanded={isOpen}
      >
        {language.toUpperCase()}
        <ChevronDown size={15} className={cn("transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 w-44 animate-fade-in rounded-md border border-border bg-background p-1">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              aria-pressed={language === lang.code}
              className={cn(
                "flex h-10 w-full items-center justify-between rounded-[6px] px-3 text-left text-[0.9375rem] transition-colors duration-200 hover:bg-foreground/[0.06]",
                language === lang.code && "font-bold"
              )}
            >
              {lang.label}
              {language === lang.code && <Check size={16} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
