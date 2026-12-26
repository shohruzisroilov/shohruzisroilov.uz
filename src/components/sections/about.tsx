"use client";

import Image from "next/image";
import { useLanguage } from "@/components/layout/language-provider";
import { Rows, RuledSection } from "@/components/sections/ruled";

export function About() {
  const { t } = useLanguage();
  const lists = [
    { title: t.work.title, rows: t.work.rows },
    { title: t.about.educationTitle, rows: t.about.education },
    { title: t.about.toolsTitle, rows: t.about.tools },
    { title: t.about.skillsTitle, rows: t.about.skills },
    { title: t.about.languagesTitle, rows: t.about.languages },
  ];

  return (
    <>
      <div className="wrap pb-[clamp(3.5rem,7vw,7rem)] pt-6 md:pt-[clamp(1.5rem,4vw,4rem)]">
        <h1 className="title size-page">{t.about.title}</h1>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Image
            src="/images/portrait.webp"
            alt={t.hero.photoAlt}
            width={1080}
            height={1080}
            priority
            sizes="(min-width: 768px) 38vw, 90vw"
            className="aspect-[4/5] w-full rounded-[20px] object-cover"
          />
          <div>
            <p className="size-section font-extrabold !leading-[1.08] tracking-[-0.03em] lg:max-w-[18ch]">
              {t.about.lead}
            </p>
            <div className="size-lead mt-8 max-w-[56ch] space-y-5 md:mt-12">
              {t.about.story.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pb-[clamp(4.5rem,9vw,9rem)] [&_.section]:pb-0 [&_.section]:pt-[clamp(3.5rem,6vw,6rem)]">
        {lists.map((list) => (
          <RuledSection key={list.title} title={list.title}>
            <Rows rows={list.rows} />
          </RuledSection>
        ))}
      </div>
    </>
  );
}
