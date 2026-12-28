"use client";

import Image from "next/image";
import { BrandIcon, LOGO } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { CLIENT_PROJECTS, COMPANY_PROJECTS, type ProjectEntry } from "@/lib/projects";
import { KIRILLOTIN } from "@/lib/site";

function ProjectList({ title, projects }: { title: string; projects: ProjectEntry[] }) {
  const { t, language } = useLanguage();

  if (!projects.length) return null;

  return (
    <section className="mt-20 grid gap-6 md:mt-28 lg:grid-cols-12 lg:gap-8">
      <h2 className="text-heading lg:col-span-4">{title}</h2>
      <ul className="border-t-2 border-foreground lg:col-span-8">
        {projects.map((project) => (
          <li key={project.name} className="border-b border-border py-6 md:py-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
              <h3 className="text-subheading">{project.name}</h3>
              {project.company && <p className="text-muted-foreground">{project.company}</p>}
            </div>
            <p className="mt-2 max-w-[38rem] text-muted-foreground md:text-lg">{project.text[language]}</p>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener" className="link mt-2 inline-block py-2">
                {t.projects.visit}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectsView() {
  const { t } = useLanguage();

  return (
    <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
      <h1 className="text-title">{t.projects.title}</h1>

      <section className="mt-8 md:mt-12">
        <h2 className="mb-5 text-lead text-muted-foreground">{t.projects.founder}</h2>
        <a href={KIRILLOTIN.site} target="_blank" rel="noopener" className="block overflow-hidden rounded-lg border border-border">
          <Image
            src="/images/kirillotin.webp"
            alt={t.projects.imageAlt}
            width={1600}
            height={1000}
            priority
            sizes="(min-width: 1240px) 1176px, 100vw"
            className="h-auto w-full"
          />
        </a>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <h3 className="text-heading">KirilLotin.uz</h3>
            <p className="mt-4 max-w-[34rem] text-lead">{t.projects.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={KIRILLOTIN.site} target="_blank" rel="noopener" className="btn btn-primary">
                {t.projects.visit}
              </a>
              <a href={KIRILLOTIN.bot} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <BrandIcon path={LOGO.telegram} size={18} />
                {t.projects.bot}
              </a>
            </div>
          </div>
          <ul className="self-start border-t-2 border-foreground lg:col-span-5 lg:col-start-8 lg:mt-2">
            {t.projects.features.map((feature) => (
              <li key={feature} className="border-b border-border py-4 md:text-lg">
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectList title={t.projects.clients} projects={CLIENT_PROJECTS} />
      <ProjectList title={t.projects.company} projects={COMPANY_PROJECTS} />
    </div>
  );
}
