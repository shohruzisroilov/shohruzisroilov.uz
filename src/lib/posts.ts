import matter from "gray-matter";
import { marked } from "marked";
import type { Post, PostMeta } from "@/types";

type MarkdownContext = {
  keys(): string[];
  (key: string): string;
};

// Every .md file in src/content/blog is a post; the file name is its URL slug.
// webpack bundles the files at build time, so nothing is read from disk at runtime.
const files = (
  require as unknown as {
    context(dir: string, deep: boolean, pattern: RegExp): MarkdownContext;
  }
).context("../content/blog", false, /^\.\/.*\.md$/);

/** The start of a markdown text without its formatting, cut after a sentence or at least a word. */
function plainStart(markdown: string, length: number): string {
  const text = (marked.parse(markdown) as string)
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= length) return text;
  const start = text.slice(0, length);
  const sentence = start.match(/^.*[.!?](?=\s)/)?.[0] ?? "";
  return sentence.length > length / 2 ? sentence : start.replace(/\s+\S*$/, "") + "…";
}

function parsePost(key: string): Post & { published: boolean } {
  const slug = key.replace(/^\.\//, "").replace(/\.md$/, "");
  const { data, content } = matter(files(key));

  if (!data.title || !data.date) {
    throw new Error(`src/content/blog/${slug}.md: "title" and "date" are required`);
  }

  const date = new Date(data.date).toISOString();
  return {
    slug,
    title: String(data.title),
    date,
    updated: data.updated ? new Date(data.updated).toISOString() : date,
    excerpt: plainStart(content, 160),
    published: data.published !== false,
    content,
  };
}

// Published posts, newest first.
const posts: Post[] = files
  .keys()
  .map(parsePost)
  .filter((post) => post.published)
  .sort((a, b) => b.date.localeCompare(a.date));

/** Published posts without their body, for lists and navigation. */
export function getPosts(): PostMeta[] {
  return posts.map(({ slug, title, date, updated, excerpt }) => ({ slug, title, date, updated, excerpt }));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
