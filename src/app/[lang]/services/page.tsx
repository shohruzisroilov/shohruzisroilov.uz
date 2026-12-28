import { JsonLd } from "@/components/ui/json-ld";
import { getDictionary } from "@/lib/i18n/translations";
import { breadcrumbs, servicesGraph } from "@/lib/json-ld";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";
import { ServicesView } from "./services-view";

export async function generateMetadata({ params }: LangParams) {
  const language = await pageLanguage(params);
  const { meta } = getDictionary(language);
  return pageMetadata(language, "/services", meta.servicesTitle, meta.servicesText);
}

export default async function ServicesPage({ params }: LangParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <JsonLd data={servicesGraph(language)} />
      <JsonLd data={breadcrumbs(language, { name: getDictionary(language).servicesPage.title, path: "/services" })} />
      <ServicesView />
    </>
  );
}
