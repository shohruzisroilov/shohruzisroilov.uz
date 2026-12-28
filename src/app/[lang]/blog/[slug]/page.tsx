import { getPostBySlug, getPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { PostProgress } from "@/components/ui/post-progress";
import type { Metadata } from "next";
import { marked } from "marked";
import { highlightCodeBlocks } from "@/lib/highlight";
import { JsonLd } from "@/components/ui/json-ld";
import { isLanguage, type Language } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/translations";
import { PERSON, breadcrumbs } from "@/lib/json-ld";
import { absoluteUrl } from "@/lib/metadata";
import { BASE_URL } from "@/lib/site";
import { PostHeader } from "@/components/blog/post-header";
import { PostFooter } from "@/components/blog/post-footer";
import "./blog-content.css";

marked.setOptions({ gfm: true, breaks: false });

type PostParams = { params: Promise<{ lang: string; slug: string }> };

// Articles exist only in Uzbek: the Russian and English site shows the same text, so
// search engines are always pointed at the Uzbek address.
const articleUrl = (slug: string) => absoluteUrl("uz", `/blog/${slug}`);

function snippet(markdown: string, len = 160): string {
  const text = (marked.parse(markdown) as string)
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length <= len ? text : text.slice(0, len).replace(/\s+\S*$/, "") + "…";
}

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostParams): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};

  const url = articleUrl(post.slug);
  const image = `/uz/blog/${post.slug}/opengraph-image`;
  const description = snippet(post.content);
  const publishedTime = post.date;
  const modifiedTime = post.updated;

  return {
    title: { absolute: `${post.title} · Shohruz Isroilov` },
    description,
    authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      url,
      siteName: "Shohruz Isroilov",
      locale: "uz_UZ",
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [`${BASE_URL}/about`],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: PostParams) {
  const { lang, slug } = await params;
  const language: Language = isLanguage(lang) ? lang : "uz";

  const post = getPostBySlug(slug);
  const allPosts = getPosts();

  if (!post) notFound();

  const contentHtml = await highlightCodeBlocks(
    marked.parse(post.content) as string,
  );

  const postUrl = articleUrl(post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: snippet(post.content),
    image: `${BASE_URL}/uz/blog/${post.slug}/opengraph-image`,
    inLanguage: "uz",
    author: { "@type": "Person", ...PERSON, name: "Shohruz Isroilov", url: `${BASE_URL}/about` },
    datePublished: post.date,
    dateModified: post.updated,
    url: postUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    publisher: PERSON,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={breadcrumbs(
          language,
          { name: getDictionary(language).blog.title, path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` }
        )}
      />
      <PostProgress />
      <article className="pb-20 pt-8 md:pb-32 md:pt-12">
        <div className="mx-auto max-w-blog px-5 sm:px-8">
          <PostHeader title={post.title} date={post.date} />

          {/* Content */}
          <div
            lang="uz"
            className="blog-content max-w-none"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Footer Navigation */}
          <PostFooter slug={slug} allPosts={allPosts} />
        </div>
      </article>
    </>
  );
}
