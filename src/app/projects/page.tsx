import { pageMetadata } from "@/lib/metadata";
import { ProjectsView } from "./projects-view";

export const metadata = pageMetadata(
  "/projects",
  "Loyihalar",
  "Shohruz Isroilov loyihalari. KirilLotin.uz: o'zbekcha matn, Word, Excel va PowerPoint fayllarni kirill va lotin o'rtasida o'giradigan bepul sayt.",
);

export default function ProjectsPage() {
  return <ProjectsView />;
}
