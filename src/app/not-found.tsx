"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="wrap section">
      <Icon name="question" className="-ml-6 h-24 w-24 md:-ml-9 md:h-36 md:w-36" />
      <h1 className="title size-page mt-6 max-w-[12ch]">{t.notFound.title}</h1>
      <p className="size-lead mt-7 max-w-[46ch] text-muted">{t.notFound.text}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/" className="button">
          {t.notFound.home}
        </Link>
        <Link href="/blog" className="link inline-flex min-h-[44px] items-center">
          {t.notFound.blog}
        </Link>
      </div>
    </div>
  );
}
