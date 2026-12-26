import type { Metadata } from "next";
import { ProjectsView } from "./projects-view";

const description =
  "Shohruz Isroilov loyihalari. KirilLotin.uz: o'zbekcha matn, Word, Excel va PowerPoint fayllarni kirill va lotin o'rtasida o'giradigan bepul sayt.";

export const metadata: Metadata = {
  title: "Loyihalar",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Loyihalar · Shohruz Isroilov",
    description,
    url: "/projects",
    siteName: "Shohruz Isroilov",
    locale: "uz_UZ",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loyihalar · Shohruz Isroilov",
    description,
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
