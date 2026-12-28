import type { Metadata } from "next";
import { DEFAULT_LANGUAGE, LANGUAGES, isLanguage, localePath, type Language } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/translations";
import { BASE_URL } from "@/lib/site";

export type LangParams = { params: Promise<{ lang: string }> };

/** The language of the address. Middleware only lets known ones through. */
export async function pageLanguage(params: Promise<{ lang: string }>): Promise<Language> {
  const { lang } = await params;
  return isLanguage(lang) ? lang : DEFAULT_LANGUAGE;
}

export const absoluteUrl = (language: Language, path: string) =>
  new URL(localePath(language, path), BASE_URL).toString().replace(/\/$/, "");

/** The same page in every language, for hreflang and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LANGUAGES.map(({ code }) => [code, absoluteUrl(code, path)])),
    "x-default": absoluteUrl(DEFAULT_LANGUAGE, path),
  };
}

/** Title, description, language versions and share preview of a page. */
export function pageMetadata(language: Language, path: string, title: string, description: string): Metadata {
  const siteName = getDictionary(language).hero.name;
  const shareTitle = path === "/" ? title : `${title} · ${siteName}`;
  const image = `/${language}/opengraph-image`;
  return {
    title: { absolute: shareTitle },
    description,
    alternates: { canonical: absoluteUrl(language, path), languages: languageAlternates(path) },
    openGraph: {
      title: shareTitle,
      description,
      url: absoluteUrl(language, path),
      siteName,
      locale: LANGUAGES.find(({ code }) => code === language)?.locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}
