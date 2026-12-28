import { JsonLd } from "@/components/ui/json-ld";
import { getDictionary } from "@/lib/i18n/translations";
import { breadcrumbs, projectsGraph } from "@/lib/json-ld";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";
import { ProjectsView } from "./projects-view";

export async function generateMetadata({ params }: LangParams) {
  const language = await pageLanguage(params);
  const t = getDictionary(language);
  return pageMetadata(language, "/projects", t.projects.title, t.meta.projectsText);
}

export default async function ProjectsPage({ params }: LangParams) {
  const language = await pageLanguage(params);
  return (
    <>
      <JsonLd data={projectsGraph(language)} />
      <JsonLd data={breadcrumbs(language, { name: getDictionary(language).projects.title, path: "/projects" })} />
      <ProjectsView />
    </>
  );
}
