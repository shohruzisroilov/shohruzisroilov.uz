"use client";

import type { PostMeta } from "@/types";
import { PostFeature } from "@/components/blog/post-feature";
import { PostRow } from "@/components/blog/post-row";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";

const CHANNEL_URL = SOCIALS.find((s) => s.key === "telegram")!.href;

export default function BlogClient({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();
  const [newest, ...older] = posts;

  return (
    <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
      <h1 className="text-display">{t.blog.title}</h1>
      {t.blog.uzbekOnly && <p className="mt-4 text-lead text-muted-foreground">{t.blog.uzbekOnlyList}</p>}

      <div className="mt-10 grid gap-3 md:mt-16 lg:grid-cols-12">
        <section aria-label={t.latestPosts.title} className="flex lg:col-span-8">
          {newest ? (
            <PostFeature post={newest} headingLevel="h2" className="flex-grow" />
          ) : (
            <p className="py-10 text-lead text-muted-foreground">{t.blog.noPosts}</p>
          )}
        </section>

        <aside className="on-blue flex flex-col rounded-lg bg-brand-blue p-6 text-white sm:p-10 lg:col-span-4">
          <BrandIcon path={LOGO.telegram} size={40} />
          <h2 className="mt-8 text-heading lg:mt-auto lg:pt-10">{t.blog.channelTitle}</h2>
          <p className="mt-3 text-lead">{t.blog.channelText}</p>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-7 self-start">
            {t.blog.openChannel}
          </a>
        </aside>
      </div>

      {older.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2 className="text-heading">{t.blog.older}</h2>
          <ul className="mt-6 border-t-2 border-foreground">
            {older.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
