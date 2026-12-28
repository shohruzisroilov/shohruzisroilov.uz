"use client";

import type { PostMeta } from "@/types";
import { PostRow } from "@/components/blog/post-row";
import { SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";

const CHANNEL_URL = SOCIALS.find((s) => s.key === "telegram")!.href;

export default function BlogClient({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();

  // Posts arrive newest first, so the years come out in that order too
  const years = new Map<number, PostMeta[]>();
  posts.forEach((post) => {
    const year = new Date(post.date).getUTCFullYear();
    years.set(year, [...(years.get(year) ?? []), post]);
  });

  return (
    <div className="container-site min-h-[62vh] pb-20 pt-10 md:pb-32 md:pt-16">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h1 className="text-title lg:col-span-7">{t.blog.title}</h1>
        <p className="max-w-[28rem] text-muted-foreground lg:col-span-5 lg:pb-1.5 lg:text-lg">
          {t.blog.telegramDesc}{" "}
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="link">
            {t.blog.telegramChannelName}
          </a>
          {t.blog.telegramDescEnd}
          {t.blog.uzbekOnly && ` ${t.blog.uzbekOnlyList}`}
        </p>
      </div>

      <div className="mt-10 border-t-2 border-foreground md:mt-16">
        {posts.length === 0 && <p className="py-10 text-lead text-muted-foreground">{t.blog.noPosts}</p>}
        {Array.from(years, ([year, list]) => (
          <section key={year} className="grid lg:grid-cols-12 lg:gap-8">
            <h2 className="pt-6 text-subheading text-muted-foreground lg:col-span-5">{year}</h2>
            <ul className="lg:col-span-7">
              {list.map((post) => (
                <PostRow key={post.slug} post={post} withYear={false} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
