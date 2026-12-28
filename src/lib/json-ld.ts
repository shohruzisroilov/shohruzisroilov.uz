import type { Language } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/translations";
import { absoluteUrl } from "@/lib/metadata";
import { BASE_URL, KIRILLOTIN } from "@/lib/site";
import { SOCIALS } from "@/components/ui/brand-icons";

const PERSON = { "@id": `${BASE_URL}/#person` };
const WEBSITE = { "@id": `${BASE_URL}/#website` };

/** On every page: who the site belongs to. */
export function siteGraph(language: Language) {
  const t = getDictionary(language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...PERSON,
        name: t.hero.name,
        alternateName: ["Shohruz Isroilov", "Шохруз Исроилов"],
        url: BASE_URL,
        image: `${BASE_URL}/images/shohruz-isroilov.jpg`,
        jobTitle: t.hero.past.split(",")[0],
        description: t.meta.siteText,
        knowsAbout: t.services.groups.flatMap((group) => group.items.map((item) => item.title)),
        alumniOf: t.about.education.map((school) => ({ "@type": "EducationalOrganization", name: school.name })),
        address: { "@type": "PostalAddress", addressCountry: "UZ" },
        sameAs: SOCIALS.map((social) => social.href),
      },
      {
        "@type": "WebSite",
        ...WEBSITE,
        name: t.hero.name,
        url: BASE_URL,
        description: t.meta.siteText,
        inLanguage: ["uz", "ru", "en"],
        publisher: PERSON,
      },
    ],
  };
}

export function breadcrumbs(language: Language, ...pages: { name: string; path: string }[]) {
  const home = { name: getDictionary(language).footer.home, path: "/" };
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [home, ...pages].map((page, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: page.name,
      item: absoluteUrl(language, page.path),
    })),
  };
}

export function servicesGraph(language: Language) {
  const t = getDictionary(language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...t.services.groups.flatMap((group) =>
        group.items.map((item) => ({
          "@type": "Service",
          name: item.title,
          description: item.text,
          category: group.title,
          provider: PERSON,
          areaServed: { "@type": "Country", name: "Uzbekistan" },
          url: absoluteUrl(language, "/services"),
        }))
      ),
      {
        "@type": "FAQPage",
        inLanguage: language,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export function profileGraph(language: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(language, "/about"),
    inLanguage: language,
    mainEntity: PERSON,
  };
}

export function projectsGraph(language: Language) {
  const t = getDictionary(language);
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "KirilLotin.uz",
    url: KIRILLOTIN.site,
    description: t.projects.text,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    featureList: t.projects.features,
    author: PERSON,
  };
}

export { PERSON };
