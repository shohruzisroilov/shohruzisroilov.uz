"use client";

import Image from "next/image";
import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import { KIRILLOTIN } from "@/lib/site";

/** On wide screens the screenshot runs off the left edge of the window. */
export function FeaturedProject() {
  const { t } = useLanguage();

  return (
    <section className="overflow-x-clip bg-surface-soft py-16 md:py-24">
      <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <a
          href={KIRILLOTIN.site}
          target="_blank"
          rel="noopener"
          className="block overflow-hidden rounded-lg lg:col-span-7 lg:ml-[calc(-2rem-max(0px,(100vw-1240px)/2))] lg:rounded-l-none"
        >
          <Image
            src="/images/kirillotin.webp"
            alt={t.projects.imageAlt}
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="h-auto w-full"
          />
        </a>
        <div className="lg:col-span-5 lg:pl-8">
          <h2 className="text-heading">KirilLotin.uz</h2>
          <p className="mt-4 text-lead">{t.projects.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={KIRILLOTIN.site} target="_blank" rel="noopener" className="btn btn-primary">
              {t.projects.visit}
            </a>
            <LocaleLink href="/projects" className="link">
              {t.projects.more}
            </LocaleLink>
          </div>
        </div>
      </div>
    </section>
  );
}
