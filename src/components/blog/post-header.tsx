"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";

export function PostHeader({ title, date }: { title: string; date: Date | string }) {
  const { t, formatDate } = useLanguage();

  return (
    <header className="mb-10 border-b border-border pb-8 md:mb-14 md:pb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Link href="/blog" className="link inline-block py-2">
          {t.blog.allPosts}
        </Link>
        <time dateTime={new Date(date).toISOString()} className="text-muted-foreground">
          {formatDate(date, "MMMM d, yyyy")}
        </time>
      </div>
      <h1 className="mt-8 text-title md:mt-12">{title}</h1>
    </header>
  );
}
