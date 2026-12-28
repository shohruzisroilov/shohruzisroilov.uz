import type { Language } from "@/lib/i18n/translations";

export interface ProjectEntry {
  name: string;
  /** What it is and what I did in it */
  text: Record<Language, string>;
  /** Leave out when the site is no longer online */
  href?: string;
  /** The company the project belongs to; shown next to the name */
  company?: string;
}

/**
 * The projects page has three groups. The founder group is KirilLotin.uz and has its own
 * layout. The two below appear on the page as soon as they hold a project.
 */
export const CLIENT_PROJECTS: ProjectEntry[] = [];
export const COMPANY_PROJECTS: ProjectEntry[] = [];
