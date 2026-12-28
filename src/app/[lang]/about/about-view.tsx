"use client";

import Image from "next/image";
import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";

interface Row {
  period: string;
  name: string;
  role: string;
  text: string;
}

function History({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-12 lg:gap-8">
      <h2 className="text-heading lg:col-span-4">{title}</h2>
      <ul className="border-t-2 border-foreground lg:col-span-8">
        {rows.map((row) => (
          <li key={row.name} className="grid gap-1 border-b border-border py-6 md:grid-cols-8 md:gap-8 md:py-7">
            <p className="text-muted-foreground md:col-span-3 md:pt-1">{row.period}</p>
            <div className="md:col-span-5">
              <h3 className="text-subheading">{row.name}</h3>
              <p className="mt-1">{row.role}</p>
              {row.text && <p className="mt-2 text-muted-foreground">{row.text}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AboutView() {
  const { t } = useLanguage();

  return (
    <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-8 lg:col-span-7">
          <h1 className="text-title">{t.about.title}</h1>
          <div className="mt-6 max-w-[38rem] space-y-5 text-lead md:mt-10">
            {t.about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-7">
            {[
              { href: "/projects", label: t.nav.projects },
              { href: "/blog", label: t.nav.blog },
            ].map((link) => (
              <LocaleLink key={link.href} href={link.href} className="link py-2">
                {link.label}
              </LocaleLink>
            ))}
          </div>
        </div>
        <div className="relative order-first aspect-square w-40 overflow-hidden rounded-lg md:order-none md:col-span-4 md:w-full lg:col-start-9">
          <Image
            src="/images/shohruz-isroilov.jpg"
            alt={t.hero.name}
            fill
            priority
            sizes="(min-width: 768px) 33vw, 160px"
            className="object-cover"
          />
        </div>
      </div>

      <History title={t.about.workTitle} rows={t.about.jobs} />
      <History title={t.about.educationTitle} rows={t.about.education} />
    </div>
  );
}
