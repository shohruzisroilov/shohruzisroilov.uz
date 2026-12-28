"use client";

import type { PostMeta } from "@/types";
import { PostFeature } from "@/components/blog/post-feature";
import { PostRow } from "@/components/blog/post-row";
import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";

export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  const { t } = useLanguage();
  const [newest, ...rest] = posts;

  if (!newest) return null;

  return (
    <section className="pb-20 md:pb-32">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-heading">{t.latestPosts.title}</h2>
          <LocaleLink href="/blog" className="link mt-3 inline-block py-2">
            {t.latestPosts.viewAll}
          </LocaleLink>
        </div>
        <div className="lg:col-span-8">
          <PostFeature post={newest} />
          {rest.length > 0 && (
            <ul className="mt-4">
              {rest.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
