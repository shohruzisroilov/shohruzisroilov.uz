import { getPostBySlug, getPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { PostProgress } from "@/components/ui/post-progress";
import type { Metadata } from "next";
import { marked } from "marked";
import { highlightCodeBlocks } from "@/lib/highlight";
import { BASE_URL } from "@/lib/site";
import { PostHeader } from "@/components/blog/post-header";
import { PostFooter } from "@/components/blog/post-footer";
import "./blog-content.css";

marked.setOptions({ gfm: true, breaks: false });

// Every post is known at build time; any other slug is a 404.
export const dynamicParams = false;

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
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  const url = `${BASE_URL}/blog/${post.slug}`;
  const description = snippet(post.content);
  const publishedTime = post.date;
  const modifiedTime = post.updated;

  return {
    title: post.title,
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
      authors: ["Shohruz Isroilov"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      creator: "@shohruzdev",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;

  const post = getPostBySlug(slug);
  const allPosts = getPosts();

  const meta = allPosts.find((p) => p.slug === slug);

  if (!post || !meta) notFound();

  const contentHtml = await highlightCodeBlocks(
    marked.parse(post.content) as string,
  );

  const postUrl = `${BASE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: snippet(post.content),
    image: `${postUrl}/opengraph-image`,
    inLanguage: "uz",
    author: { "@type": "Person", "@id": `${BASE_URL}/#person`, name: "Shohruz Isroilov", url: BASE_URL },
    datePublished: post.date,
    dateModified: post.updated,
    url: postUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    publisher: {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Shohruz Isroilov",
      url: BASE_URL,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BASE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PostProgress />
      <article>
        <PostHeader post={meta} />
        <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-10 md:pt-16">
          {/* Content */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Footer Navigation */}
          <div className="lg:ml-[calc((100%-3rem)*5/12+3rem)] lg:max-w-[42rem]">
            <PostFooter slug={slug} posts={allPosts} />
          </div>
        </div>
      </article>
    </>
  );
}
