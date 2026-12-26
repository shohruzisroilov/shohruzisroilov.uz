import type { Metadata } from "next";
import { Contact } from "@/components/sections/home";
import { ProjectPage } from "@/components/sections/project-page";
import { translations } from "@/lib/i18n/translations";
import { PROJECT } from "@/lib/profile";
import { BASE_URL } from "@/lib/site";

const title = "KirilLotin.uz loyihasi";
const description =
  "KirilLotin.uz qanday loyiha: o‘zbekcha matn va Word, Excel, PowerPoint fayllarni kirill va lotin o‘rtasida o‘giradi. Muallifi Shohruz Isroilov.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: `${title} · Shohruz Isroilov`,
    description,
    url: "/projects",
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "website",
    images: ["/opengraph-image.jpg"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.jpg"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: PROJECT.name,
  url: PROJECT.href,
  description: translations.uz.project.page.lead,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "UZS" },
  creator: { "@type": "Person", "@id": `${BASE_URL}/#person`, name: "Shohruz Isroilov", url: BASE_URL },
};

export default function ProjectsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectPage />
      <Contact />
    </>
  );
}
