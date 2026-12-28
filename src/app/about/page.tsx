import { pageMetadata } from "@/lib/metadata";
import { BASE_URL } from "@/lib/site";
import { AboutView } from "./about-view";

export const metadata = pageMetadata(
  "/about",
  "Men haqimda",
  "Shohruz Isroilov: SEO marketing mutaxassisi, ex web developer. Ishlagan joylarim, ta'limim va hozir nima qilayotganim.",
);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${BASE_URL}/about`,
  mainEntity: { "@id": `${BASE_URL}/#person` },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AboutView />
    </>
  );
}
