"use client";

import Image from "next/image";
import { Faq } from "@/components/sections/faq";
import { HowIWork } from "@/components/sections/how-i-work";
import { SearchWindow } from "@/components/sections/search-window";
import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";
import { SERVICE_IDS } from "@/lib/services";
import { KIRILLOTIN } from "@/lib/site";
import { cn } from "@/lib/utils";

interface ServiceProps {
  id: string;
  item: { title: string; text: string };
  /** The first service of a group, shown next to an example */
  large?: boolean;
  className?: string;
}

function Service({ id, item, large, className }: ServiceProps) {
  const { t } = useLanguage();

  return (
    <div id={id} className={cn("scroll-mt-28", className)}>
      <h3 className={large ? "text-heading" : "text-subheading"}>{item.title}</h3>
      <p className={cn("mt-2 text-muted-foreground", large ? "mt-4 max-w-[28rem] text-lead" : "max-w-[24rem]")}>
        {item.text}
      </p>
      <ContactLink
        place="services"
        service={item.title}
        aria-label={`${t.servicesPage.ask}: ${item.title}`}
        className={large ? "btn btn-primary mt-7" : "link mt-2 inline-block py-1.5"}
      >
        {t.servicesPage.ask}
      </ContactLink>
    </div>
  );
}

export function ServicesView() {
  const { t } = useLanguage();
  const [it, marketing] = t.services.groups;
  const [web, ...restOfIt] = it.items;
  const [seo, digital] = marketing.items;

  return (
    <>
      <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-display lg:col-span-7">{t.servicesPage.title}</h1>
          <p className="max-w-[28rem] text-lead text-muted-foreground lg:col-span-5">{t.servicesPage.text}</p>
        </div>

        <section className="mt-14 md:mt-24">
          <h2 className="border-t-2 border-foreground pt-5 text-lead font-bold">{it.title}</h2>
          <div className="mt-8 grid items-center gap-10 md:mt-12 lg:grid-cols-12 lg:gap-8">
            <Service id={SERVICE_IDS[0][0]} item={web} large className="lg:col-span-4" />
            <figure className="lg:col-span-8">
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
                  sizes="(min-width: 1240px) 780px, (min-width: 1024px) 64vw, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="mt-3 text-sm text-muted-foreground">{t.servicesPage.example}</figcaption>
            </figure>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-20 md:gap-y-14 lg:grid-cols-3">
            {restOfIt.map((item, i) => (
              <Service
                key={item.title}
                id={SERVICE_IDS[0][i + 1]}
                item={item}
                className="border-t border-border pt-5"
              />
            ))}
          </div>
        </section>
      </div>

      {/* Dark in both themes, so the text inside always uses the dark palette */}
      <section className="section bg-panel">
        <div className="dark container-site text-foreground">
          <h2 className="border-t-2 border-foreground pt-5 text-lead font-bold">{marketing.title}</h2>
          <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-12 lg:col-span-5 lg:justify-between lg:pr-6">
              <Service id={SERVICE_IDS[1][0]} item={seo} large />
              <Service id={SERVICE_IDS[1][1]} item={digital} className="border-t border-border pt-5" />
            </div>
            <div className="lg:col-span-7">
              <SearchWindow />
            </div>
          </div>
        </div>
      </section>

      <HowIWork />
      <div className="bg-surface-soft">
        <Faq />
      </div>
    </>
  );
}
