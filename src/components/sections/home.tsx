"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { Converter } from "@/components/sections/converter";
import { Rows, RuledSection } from "@/components/sections/ruled";
import { Accent } from "@/components/ui/accent";
import { Icon, type IconName } from "@/components/ui/icon";
import { CHANNEL_POSTS, CHANNEL_URL, CONTACT_URL, PROJECT } from "@/lib/profile";
import type { Topic } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function Project() {
  const { t } = useLanguage();

  return (
    <section className="tone-ink">
      <div className="wrap section">
        <h2 className="title size-section max-w-[16ch]">
          <Accent>{t.project.title}</Accent>
        </h2>
        <p className="size-lead mb-10 mt-6 max-w-[52ch] text-muted md:mb-14">{t.project.intro}</p>
        <Converter />
        <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {t.project.facts.map((fact) => (
            <li key={fact.title} className="border-t border-line pt-5">
              <h3 className="text-lg">{fact.title}</h3>
              <p className="mt-2 max-w-[34ch] text-muted">{fact.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={PROJECT.href} target="_blank" rel="noopener" className="button">
            {t.project.visit}
          </a>
          <Link href="/projects" className="link inline-flex min-h-[44px] items-center">
            {t.project.more}
          </Link>
        </div>
      </div>
    </section>
  );
}

const TOPICS: { id: Topic; icon: IconName }[] = [
  { id: "seo", icon: "target" },
  { id: "ai", icon: "ai" },
  { id: "growth", icon: "growth" },
];

export function Topics() {
  const { t } = useLanguage();

  return (
    <RuledSection title={t.topics.title}>
      <ul className="border-t border-line">
        {TOPICS.map(({ id, icon }) => (
          <li key={id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 border-b border-line py-7 md:gap-x-10 md:py-9">
            <Icon name={icon} className="h-10 w-10 md:h-14 md:w-14" />
            <div>
              <h3 className="size-row">{t.topics.items[id].title}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{t.topics.items[id].text}</p>
            </div>
          </li>
        ))}
      </ul>
    </RuledSection>
  );
}

const POST_TONES = ["tone-ink", "bg-tile", "bg-tile"];

export function Channel() {
  const { t, formatDate } = useLanguage();

  return (
    <section className="wrap pb-[clamp(4.5rem,9vw,9rem)]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="title size-section">{t.channel.title}</h2>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex min-h-[44px] items-center"
        >
          {t.channel.all}
        </a>
      </div>
      <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3">
        {CHANNEL_POSTS.map((post, i) => (
          <li key={post.id} className="flex">
            <a
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex w-full flex-col justify-between gap-12 rounded-[20px] p-7 md:aspect-[4/5] md:p-[clamp(1.5rem,2.4vw,2.5rem)]",
                POST_TONES[i],
              )}
            >
              <span className="flex items-center justify-between">
                <time dateTime={post.date} className="note">
                  {formatDate(post.date)}
                </time>
                <Icon name="link" className="h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span lang="uz">
                <strong className="title block text-[clamp(1.875rem,2.95vw,3.125rem)] !leading-[1.04]">
                  <Accent>{post.title}</Accent>
                </strong>
                {post.text && <span className="mt-4 block max-w-[34ch] text-muted">{post.text}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Work() {
  const { t } = useLanguage();

  return (
    <div className="border-t border-line">
      <RuledSection
        title={t.work.title}
        aside={
          <Link href="/about" className="link inline-flex min-h-[44px] items-center">
            {t.work.more}
          </Link>
        }
      >
        <Rows rows={t.work.rows} />
      </RuledSection>
    </div>
  );
}

/** The one place on the site where the whole field is blue. */
export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="tone-blue scroll-mt-16">
      <div className="wrap section">
        <h2 className="title size-page max-w-[11ch]">{t.contact.title}</h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 md:mt-14">
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="button">
            {t.contact.action}
          </a>
          <p className="size-lead">{t.contact.text}</p>
        </div>
      </div>
    </section>
  );
}
