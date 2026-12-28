"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import { CONTACT_URL } from "@/lib/site";
import type { PostMeta } from "@/types";

export function PostFooter({ slug, allPosts }: { slug: string; allPosts: PostMeta[] }) {
  const { t } = useLanguage();

  const sortedPosts = [...allPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const currentIndex = sortedPosts.findIndex((p) => p.slug === slug);
  const neighbours = [
    { label: t.blog.previous, post: sortedPosts[currentIndex + 1] },
    { label: t.blog.next, post: sortedPosts[currentIndex - 1] },
  ].filter((item) => item.post);

  return (
    <footer className="mt-14 border-t border-border pt-8 md:mt-20">
      <p>
        {t.blog.foundMistake}{" "}
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="link">
          @shohruz_isroilov
        </a>
      </p>

      {neighbours.length > 0 && (
        <nav className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8">
          {neighbours.map(({ label, post }) => (
            <LocaleLink key={post.slug} href={`/blog/${post.slug}`} className="group">
              <span className="text-muted-foreground">{label}</span>
              <span className="mt-1 block text-subheading font-bold transition-colors duration-200 group-hover:text-accent">
                {post.title}
              </span>
            </LocaleLink>
          ))}
        </nav>
      )}
    </footer>
  );
}
