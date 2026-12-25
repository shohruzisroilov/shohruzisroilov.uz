import { getPosts } from "@/lib/posts";
import BlogClient from "./blog-client";

import type { Metadata } from "next";

const description =
  "Shohruz Isroilov — Maqolalar va qaydlar.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  keywords: ["blog", "Shohruz Isroilov", "AsosSoft", "Frontend", "JavaScript", "TypeScript", "React", "Next.js"],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog · Shohruz Isroilov",
    description,
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog · Shohruz Isroilov",
    description,
  },
};

export default function BlogPage() {
  return <BlogClient posts={getPosts()} />;
}
