"use client";

import Link from "next/link";
import type { PostMeta } from "@/types";
import { PostRow } from "@/components/blog/post-row";
import { useLanguage } from "@/components/layout/language-provider";

export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();

  if (!posts.length) return null;

  return (
    <section className="section">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-heading">{t.latestPosts.title}</h2>
          <Link href="/blog" className="link mt-4 inline-block">
            {t.latestPosts.viewAll}
          </Link>
        </div>
        <ul className="border-t border-border lg:col-span-7">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} dateFormat="MMM d, yyyy" />
          ))}
        </ul>
      </div>
    </section>
  );
}
