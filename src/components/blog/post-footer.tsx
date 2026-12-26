"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { CHANNEL_URL, CONTACT_HANDLE, CONTACT_URL, NAME, USERNAME } from "@/lib/profile";
import type { PostMeta } from "@/types";

/** `posts` are newest first. */
export function PostFooter({ slug, posts }: { slug: string; posts: PostMeta[] }) {
  const { t } = useLanguage();
  const index = posts.findIndex((p) => p.slug === slug);
  const neighbours = [
    { label: t.blog.previous, post: posts[index + 1] },
    { label: t.blog.next, post: posts[index - 1] },
  ].filter((n) => n.post);

  return (
    <footer className="mt-16 border-t border-line pt-8 md:mt-20">
      <div className="flex items-center gap-4">
        <Image
          src="/images/avatar.webp"
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <p className="text-lg font-extrabold leading-tight tracking-[-0.03em]">{NAME}</p>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[44px] items-center">
            {USERNAME}
          </a>
        </div>
      </div>
      <p className="mt-6">
        {t.blog.mistake}{" "}
        <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="link">
          {CONTACT_HANDLE}
        </a>
      </p>

      {neighbours.length > 0 && (
        <ul className="mt-12 border-t border-line">
          {neighbours.map(({ label, post }) => (
            <li key={post.slug} className="border-b border-line">
              <Link href={`/blog/${post.slug}`} className="group block py-6">
                <span className="note block">{label}</span>
                <span lang="uz" className="size-row mt-1 block font-extrabold leading-tight tracking-[-0.03em] group-hover:text-accent">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Link href="/blog" className="button mt-10">
        {t.blog.all}
      </Link>
    </footer>
  );
}
