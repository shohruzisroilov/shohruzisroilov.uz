"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import type { PostMeta } from "@/types";
import { cn } from "@/lib/utils";

/** The newest article, large, with its first lines. */
export function PostFeature({
  post,
  headingLevel: Heading = "h3",
  className,
}: {
  post: PostMeta;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const { t, formatDate } = useLanguage();

  return (
    <article className={cn("group relative flex flex-col rounded-lg bg-tile p-6 sm:p-10", className)}>
      <time dateTime={post.date} className="text-muted-foreground">
        {formatDate(post.date)}
      </time>
      <Heading lang="uz" className="mt-8 text-title md:mt-14">
        {/* The link covers the whole card */}
        <LocaleLink
          href={`/blog/${post.slug}`}
          className="transition-colors duration-200 after:absolute after:inset-0 after:rounded-lg group-hover:text-accent"
        >
          {post.title}
        </LocaleLink>
      </Heading>
      <p lang="uz" className="mt-4 max-w-[38rem] text-muted-foreground md:text-lg">
        {post.excerpt}
      </p>
      <p aria-hidden="true" className="link mt-6 self-start md:mt-8">
        {t.blog.read}
      </p>
    </article>
  );
}
