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
    <section className="container-site pt-20 md:pt-32">
      <h2 className="text-heading">{title}</h2>
      <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.name} className="flex flex-col rounded-lg bg-tile p-6 sm:p-10">
            <h3 className="text-subheading">{project.name}</h3>
            {project.company && <p className="mt-1 text-muted-foreground">{project.company}</p>}
            <p className="mt-4 text-muted-foreground md:text-lg">{project.text[language]}</p>
            {project.href && (
              <a href={project.href} target="_blank" rel="noopener" className="link mt-auto self-start pt-5">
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
    <div className="pb-20 md:pb-32">
      <div className="container-site pb-10 pt-10 md:pb-16 md:pt-16">
        <h1 className="text-display">{t.projects.title}</h1>
      </div>

      {/* The band ends halfway down the screenshot, so the project stands out of it */}
      <section>
        <div className="on-blue bg-panel pb-[38vw] pt-12 text-white md:pt-20 lg:pb-[min(28vw,24rem)]">
          <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2>{t.projects.founder}</h2>
              <h3 className="mt-3 text-title">KirilLotin.uz</h3>
            </div>
            <div className="lg:col-span-6">
              <p className="max-w-[36rem] text-lead text-brand-haze">{t.projects.text}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={KIRILLOTIN.site} target="_blank" rel="noopener" className="btn btn-light">
                  {t.projects.visit}
                </a>
                <a href={KIRILLOTIN.bot} target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                  <BrandIcon path={LOGO.telegram} size={18} />
                  {t.projects.bot}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="container-site -mt-[30vw] lg:-mt-[min(24vw,20rem)]">
          <a
            href={KIRILLOTIN.site}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-lg border border-border"
          >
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
          <ul className="mt-10 grid gap-x-8 md:mt-14 md:grid-cols-3">
            {t.projects.features.map((feature) => (
              <li key={feature} className="border-t border-border py-5 text-subheading font-bold">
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
