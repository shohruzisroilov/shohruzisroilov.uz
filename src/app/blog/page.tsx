import { getPosts } from "@/lib/posts";
import BlogClient from "./blog-client";

import type { Metadata } from "next";

const description =
  "Shohruz Isroilov blogi: maqolalar va qaydlar. Barcha yozuvlar yil va oylar bo'yicha tartiblangan, eng yangilari yuqorida.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  keywords: ["blog", "Shohruz Isroilov", "AsosSoft", "Frontend", "JavaScript", "TypeScript", "React", "Next.js"],
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog · Shohruz Isroilov",
    description,
    url: "/blog",
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog · Shohruz Isroilov",
    description,
    images: ["/opengraph-image"],
  },
};

export default function BlogPage() {
  return <BlogClient posts={getPosts()} />;
}
