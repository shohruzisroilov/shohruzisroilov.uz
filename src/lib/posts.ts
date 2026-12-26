import matter from "gray-matter";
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
    published: data.published !== false,
    // Uzbek words are long, so 160 a minute reads closer to real time than the usual 200.
    minutes: Math.max(1, Math.round(content.split(/\s+/).length / 160)),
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
  return posts.map(({ slug, title, date, updated, minutes }) => ({ slug, title, date, updated, minutes }));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
