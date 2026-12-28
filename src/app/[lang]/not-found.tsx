"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="container-site flex flex-grow flex-col justify-center py-20 md:py-32">
      <p className="text-display font-bold text-accent">404</p>
      <h1 className="mt-4 text-heading">{t.notFound.title}</h1>
      <p className="mt-3 text-lead text-muted-foreground">{t.notFound.subtitle}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LocaleLink href="/" className="btn btn-primary">
          {t.notFound.backHome}
        </LocaleLink>
        <LocaleLink href="/blog" className="btn btn-secondary">
          {t.hero.readBlog}
        </LocaleLink>
      </div>
    </div>
  );
}
