import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/home";
import { BASE_URL } from "@/lib/site";

const title = "Shohruz Isroilov haqida";
const description =
  "Shohruz Isroilov kim: SEO mutaxassisi, 2021-yildan beri IT sohasida. Ish tajribasi, ta’limi, ishlatadigan vositalari va ko‘nikmalari.";

export const metadata: Metadata = {
  title: { absolute: `${title}: tajriba, ta’lim, ko‘nikmalar` },
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "profile",
    images: ["/opengraph-image.jpg"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.jpg"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${BASE_URL}/about`,
  name: title,
  inLanguage: "uz",
  mainEntity: { "@type": "Person", "@id": `${BASE_URL}/#person`, name: "Shohruz Isroilov", url: BASE_URL },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <About />
      <Contact />
    </>
  );
}
