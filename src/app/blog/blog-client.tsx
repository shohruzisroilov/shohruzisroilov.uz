"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { PostList } from "@/components/sections/post-list";
import { CHANNEL_URL, USERNAME } from "@/lib/profile";
import type { PostMeta } from "@/types";

export default function BlogClient({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();

  return (
    <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-6 md:pt-[clamp(1.5rem,4vw,4rem)]">
      <h1 className="title size-page">{t.blog.title}</h1>
      <div className="mb-12 mt-6 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 md:mb-20 md:mt-8">
        <p className="size-lead max-w-[46ch]">{t.blog.lead}</p>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex min-h-[44px] items-center"
          aria-label={`${t.hero.channel}: ${USERNAME}`}
        >
          {USERNAME}
        </a>
      </div>
      {posts.length > 0 ? <PostList posts={posts} as="h2" /> : <p className="size-lead">{t.blog.empty}</p>}
    </div>
  );
}
