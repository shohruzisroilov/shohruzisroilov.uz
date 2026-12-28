"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import type { PostMeta } from "@/types";

/** One article in a list: title first, date on the right. */
export function PostRow({ post, withYear = true }: { post: PostMeta; withYear?: boolean }) {
  const { formatDate } = useLanguage();

  return (
    <li className="border-b border-border">
      <LocaleLink
        href={`/blog/${post.slug}`}
        className="group flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
      >
        <h3 lang="uz" className="text-subheading transition-colors duration-200 group-hover:text-accent">{post.title}</h3>
        <time dateTime={post.date} className="shrink-0 text-muted-foreground">
          {formatDate(post.date, withYear)}
        </time>
      </LocaleLink>
    </li>
  );
}
