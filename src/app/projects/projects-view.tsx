"use client";

import Image from "next/image";
import { BrandIcon, LOGO } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { KIRILLOTIN } from "@/lib/site";

export function ProjectsView() {
  const { t } = useLanguage();

  return (
    <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
      <h1 className="text-title">{t.projects.title}</h1>

      <article className="mt-8 md:mt-12">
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
            <h2 className="text-heading">KirilLotin.uz</h2>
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
      </article>
    </div>
  );
}
