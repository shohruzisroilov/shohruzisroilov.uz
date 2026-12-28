import type { Metadata } from "next";

/** Title, description and share preview of a static page. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const shareTitle = `${title} · Shohruz Isroilov`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: "Shohruz Isroilov",
      locale: "uz_UZ",
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: ["/opengraph-image"] },
  };
}
