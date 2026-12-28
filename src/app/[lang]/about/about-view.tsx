"use client";

import Image from "next/image";
import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import { cn } from "@/lib/utils";

export function AboutView() {
  const { t } = useLanguage();
  const [intro, ...story] = t.about.story;
  // Written newest first; the path reads from the first job to today
  const path = [...t.about.jobs].reverse();

  return (
    <>
      <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
        <div className="grid gap-x-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <h1 className="text-display lg:col-span-7">{t.about.title}</h1>

          <div className="mt-8 flex items-end overflow-hidden rounded-lg bg-brand-blue pt-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:mt-0">
            <Image
              src="/images/shohruz-portrait.webp"
              alt={t.hero.name}
              width={1080}
              height={1080}
              priority
              sizes="(min-width: 1240px) 472px, (min-width: 1024px) 40vw, 100vw"
              className="-mb-px ml-auto h-auto w-full max-w-[30rem] lg:max-w-none"
            />
          </div>

          <div className="mt-8 max-w-[38rem] lg:col-span-6 lg:mt-auto lg:pt-12">
            <p className="text-subheading font-bold">{intro}</p>
            <div className="mt-6 space-y-4 text-muted-foreground md:text-lg">
              {story.map((paragraph) => (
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
        </div>
      </div>

      <section className="section bg-surface-soft">
        <div className="container-site">
          <h2 className="text-heading">{t.about.workTitle}</h2>
          <ol className="mt-10 md:mt-16 lg:grid lg:grid-cols-4">
            {path.map((job, i) => {
              const now = i === path.length - 1;
              return (
                <li
                  key={job.name}
                  className={cn(
                    "relative border-l-2 border-foreground pb-10 pl-7 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-8",
                    now && "border-accent"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[0.5625rem] top-1 h-4 w-4 rounded-full lg:-top-[0.5625rem] lg:left-0",
                      now ? "bg-accent" : "bg-foreground"
                    )}
                  />
                  <p className={cn("text-muted-foreground", now && "font-bold text-accent")}>{job.period}</p>
                  <h3 className="mt-2 text-subheading">{job.name}</h3>
                  <p className="mt-1">{job.role}</p>
                  {job.text && <p className="mt-3 text-muted-foreground">{job.text}</p>}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <h2 className="text-heading">{t.about.educationTitle}</h2>
          <ul className="mt-8 grid gap-8 md:mt-12 md:grid-cols-2">
            {t.about.education.map((school) => (
              <li key={school.name} className="border-t-2 border-foreground pt-5">
                <p className="text-muted-foreground">{school.period}</p>
                <h3 className="mt-2 max-w-[28rem] text-subheading">{school.name}</h3>
                <p className="mt-1">{school.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
