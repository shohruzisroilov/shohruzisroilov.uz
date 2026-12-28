import { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { BASE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  // Real change dates only: search engines ignore lastmod when it always says "now".
  const latest = posts.map((post) => post.updated).sort().pop();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL,            lastModified: latest, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${BASE_URL}/blog`,  lastModified: latest, changeFrequency: "daily",   priority: 0.9 },
    { url: `${BASE_URL}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updated,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...blogEntries];
}
