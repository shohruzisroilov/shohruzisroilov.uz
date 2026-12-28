"use client";

import type { PostMeta } from "@/types";
import { PostRow } from "@/components/blog/post-row";
import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";

export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();

  if (!posts.length) return null;

  return (
    <section className="section">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-heading">{t.latestPosts.title}</h2>
          <LocaleLink href="/blog" className="link mt-4 inline-block">
            {t.latestPosts.viewAll}
          </LocaleLink>
        </div>
        <ul className="border-t border-border lg:col-span-7">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </ul>
      </div>
    </section>
  );
}
