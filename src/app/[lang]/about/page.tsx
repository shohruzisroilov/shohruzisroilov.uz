import { JsonLd } from "@/components/ui/json-ld";
import { getDictionary } from "@/lib/i18n/translations";
import { breadcrumbs, profileGraph } from "@/lib/json-ld";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";
import { AboutView } from "./about-view";

export async function generateMetadata({ params }: LangParams) {
  const language = await pageLanguage(params);
  const t = getDictionary(language);
  return pageMetadata(language, "/about", t.about.title, t.meta.aboutText);
}

export default async function AboutPage({ params }: LangParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <JsonLd data={profileGraph(language)} />
      <JsonLd data={breadcrumbs(language, { name: getDictionary(language).about.title, path: "/about" })} />
      <AboutView />
    </>
  );
}
