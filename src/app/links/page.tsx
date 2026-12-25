import type { Metadata } from "next";
import { LinksView } from "./links-view";
import { BASE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Havolalar",
  description:
    "Shohruz Isroilovning barcha rasmiy ijtimoiy tarmoq va veb-sayt havolalari: Instagram, Telegram, YouTube, LinkedIn, GitHub va shaxsiy blog.",
  alternates: {
    canonical: `${BASE_URL}/links`,
  },
  openGraph: {
    title: "Shohruz Isroilov · Barcha havolalar",
    description:
      "Shohruz Isroilovning rasmiy ijtimoiy tarmoqlari: Instagram, Telegram, YouTube, LinkedIn, GitHub va shaxsiy portfolio.",
    url: `${BASE_URL}/links`,
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "profile",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shohruz Isroilov · Barcha havolalar",
    description: "Shohruz Isroilovning rasmiy havolalari va sahifalari.",
    images: ["/opengraph-image"],
  },
};

export default function LinksPage() {
  return <LinksView />;
}

