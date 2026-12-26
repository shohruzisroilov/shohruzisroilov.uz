"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import type { PostMeta } from "@/types";

export function PostHeader({ post }: { post: PostMeta }) {
  const { t, formatDate } = useLanguage();

  return (
    <header className="wrap pt-4 md:pt-[clamp(1rem,2.5vw,2.5rem)]">
      <Link href="/blog" className="link inline-flex min-h-[44px] items-center">
        {t.blog.title}
      </Link>
      <h1 lang="uz" className="title size-page mt-4 max-w-[14ch]">
        {post.title}
      </h1>
      <p className="note mt-7 flex flex-wrap gap-x-6">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>{t.minutes(post.minutes)}</span>
      </p>
    </header>
  );
}
