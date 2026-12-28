"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { LocaleLink } from "@/components/ui/locale-link";
import { SERVICE_IDS } from "@/lib/services";
import { cn } from "@/lib/utils";

/** Two ways in: what gets built and what brings the clients. */
export function Services() {
  const { t } = useLanguage();
  const [it, marketing] = t.services.groups;

  return (
    <section className="section">
      <div className="container-site">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="text-heading">{t.services.listTitle}</h2>
          <LocaleLink href="/services" className="link py-2">
            {t.services.more}
          </LocaleLink>
        </div>

        <div className="mt-8 grid gap-3 md:mt-12 lg:grid-cols-12">
          <div className="rounded-lg bg-tile p-6 sm:p-10 lg:col-span-7">
            <h3 className="text-title">{it.title}</h3>
            <ul className="mt-6 sm:mt-14 sm:columns-2 sm:gap-10">
              {it.items.map((item, i) => (
                <li key={item.title} className="break-inside-avoid border-t border-border">
                  <LocaleLink
                    href={`/services#${SERVICE_IDS[0][i]}`}
                    className="block py-3.5 text-lg font-bold leading-snug tracking-[-0.015em] transition-colors duration-200 hover:text-accent"
                  >
                    {item.title}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-lg bg-surface-soft p-6 sm:p-10 lg:col-span-5">
            <h3 className="text-title">{marketing.title}</h3>
            <ul className="mt-6 space-y-7 sm:mt-14 lg:mt-auto lg:pt-10">
              {marketing.items.map((item, i) => (
                <li key={item.title} className={cn(i > 0 && "border-t border-border pt-7")}>
                  <LocaleLink
                    href={`/services#${SERVICE_IDS[1][i]}`}
                    className="inline-block py-0.5 text-subheading font-bold transition-colors duration-200 hover:text-accent"
                  >
                    {item.title}
                  </LocaleLink>
                  <p className="mt-1 text-muted-foreground">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
