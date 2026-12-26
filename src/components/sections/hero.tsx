"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { PostList } from "@/components/sections/post-list";
import { CHANNEL_URL, NAME } from "@/lib/profile";
import type { PostMeta } from "@/types";

export function Hero({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();
  const [first, last] = NAME.split(" ");

  return (
    <section className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-6 md:pt-[clamp(1.5rem,4vw,4rem)]">
      <div className="grid items-center gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,34%)]">
        <div>
          <h1 className="title size-name -ml-[0.04em]" aria-label={NAME}>
            <span className="rise">
              <span>{first}</span>
            </span>
            <span className="rise">
              <span>{last}</span>
            </span>
          </h1>
          <p className="size-lead mt-7 max-w-[34ch] md:mt-9">{t.hero.lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-9">
            <Link href="/blog" className="button">
              {t.hero.blog}
            </Link>
            <a
              href={CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-[44px] items-center"
            >
              {t.hero.channel}
            </a>
          </div>
        </div>
        <Image
          src="/images/portrait.webp"
          alt={t.hero.photoAlt}
          width={1080}
          height={1080}
          priority
          sizes="(min-width: 768px) 34vw, 90vw"
          className="aspect-square w-full rounded-[20px] object-cover md:aspect-[4/5]"
        />
      </div>

      {posts.length > 0 && (
        <div className="mt-[clamp(3.5rem,7vw,7rem)]">
          <h2 className="note mb-4 font-normal tracking-normal">{t.blog.latest}</h2>
          <PostList posts={posts} />
        </div>
      )}
    </section>
  );
}
