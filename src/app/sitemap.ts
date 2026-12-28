import type { MetadataRoute } from "next";
import { LANGUAGES } from "@/lib/i18n/config";
import { absoluteUrl, languageAlternates } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  // Real change dates only: search engines ignore lastmod when it always says "now".
  const latestPost = posts.map((post) => post.updated).sort().pop();

  const pages = ["/", "/services", "/projects", "/about", "/blog", "/privacy"].flatMap((path) =>
    LANGUAGES.map(({ code }) => ({
      url: absoluteUrl(code, path),
      lastModified: path === "/blog" ? latestPost : undefined,
      alternates: { languages: languageAlternates(path) },
    }))
  );
  // Articles are only in Uzbek, so each has one address.
  const articles = posts.map((post) => ({ url: absoluteUrl("uz", `/blog/${post.slug}`), lastModified: post.updated }));

  return [...pages, ...articles];
}
