"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="container-site flex flex-grow flex-col justify-center py-20 md:py-32">
      <p className="text-display font-bold text-accent">404</p>
      <h1 className="mt-4 text-heading">{t.notFound.title}</h1>
      <p className="mt-3 text-lead text-muted-foreground">{t.notFound.subtitle}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          {t.notFound.backHome}
        </Link>
        <Link href="/blog" className="btn btn-secondary">
          {t.hero.readBlog}
        </Link>
      </div>
    </div>
  );
}
