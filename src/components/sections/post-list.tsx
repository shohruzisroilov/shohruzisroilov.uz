"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import type { PostMeta } from "@/types";

export function PostList({ posts, as: Heading = "h3" }: { posts: PostMeta[]; as?: "h2" | "h3" }) {
  const { t, formatDate } = useLanguage();

  return (
    <ul className="border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="border-b border-line">
          <Link
            href={`/blog/${post.slug}`}
            className="group flex flex-col justify-between gap-x-8 gap-y-2 py-6 sm:flex-row sm:items-baseline md:py-7"
          >
            <Heading lang="uz" className="size-row transition-colors group-hover:text-accent">
              {post.title}
            </Heading>
            <span className="note flex shrink-0 gap-6">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{t.minutes(post.minutes)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
