"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";

export function PostHeader({ title, date }: { title: string; date: string }) {
  const { t, formatDate } = useLanguage();

  return (
    <header className="mb-10 border-b border-border pb-8 md:mb-14 md:pb-10">
      <LocaleLink href="/blog" className="link inline-block py-2">
        {t.blog.allPosts}
      </LocaleLink>
      <h1 lang="uz" className="mt-8 text-title md:mt-12">
        {title}
      </h1>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-5 text-muted-foreground">
        <LocaleLink href="/about" className="link py-1.5">
          {t.hero.name}
        </LocaleLink>
        <time dateTime={date}>{formatDate(date)}</time>
        {t.blog.uzbekOnly && <span>{t.blog.uzbekOnly}</span>}
      </p>
    </header>
  );
}
