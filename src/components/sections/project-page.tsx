"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { Converter } from "@/components/sections/converter";
import { Rows, RuledSection } from "@/components/sections/ruled";
import { PROJECT } from "@/lib/profile";

export function ProjectPage() {
  const { t } = useLanguage();
  const { page } = t.project;

  return (
    <>
      <div className="tone-ink">
        <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-10 md:pt-[clamp(2.5rem,5vw,5rem)]">
          <h1 className="title size-page">{page.title}</h1>
          <div className="mb-12 mt-8 flex flex-col justify-between gap-x-12 gap-y-7 md:mb-16 lg:flex-row lg:items-end">
            <p className="size-lead max-w-[54ch]">{page.lead}</p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
              <a href={PROJECT.href} target="_blank" rel="noopener" className="button">
                {t.project.visit}
              </a>
              <a
                href={PROJECT.bot}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex min-h-[44px] items-center"
              >
                Telegram bot
              </a>
            </div>
          </div>
          <Converter />
        </div>
      </div>
      <div className="pb-[clamp(4.5rem,9vw,9rem)] [&_.section]:pb-0">
        {[
          { title: page.doesTitle, rows: page.does },
          { title: page.seoTitle, rows: page.seo },
          { title: page.detailsTitle, rows: page.details },
        ].map((list) => (
          <RuledSection key={list.title} title={list.title}>
            <Rows rows={list.rows} />
          </RuledSection>
        ))}
      </div>
    </>
  );
}
