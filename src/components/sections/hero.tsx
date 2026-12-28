"use client";

import Image from "next/image";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";
import { LocaleLink } from "@/components/ui/locale-link";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="container-site grid gap-10 pb-16 pt-6 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-10">
      <div className="flex flex-col md:order-1 md:col-span-7 md:py-4 lg:pr-10">
        <h1 className="text-display">{t.hero.name}</h1>
        <p className="mt-5 text-subheading font-bold text-accent">{t.hero.role}</p>
        <p className="mt-1 text-muted-foreground">{t.hero.past}</p>

        <div className="mt-8 md:mt-auto md:pt-12">
          <p className="max-w-[31rem] text-lead">{t.hero.offer}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ContactLink place="hero" className="btn btn-primary">
              <BrandIcon path={LOGO.telegram} size={18} />
              {t.hero.contact}
            </ContactLink>
            <LocaleLink href="/services" className="btn btn-secondary">
              {t.hero.seeServices}
            </LocaleLink>
          </div>
          <div className="-ml-3 mt-7 flex">
            {SOCIALS.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 hover:text-accent"
              >
                <BrandIcon path={LOGO[s.key]} size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative order-first aspect-[5/4] overflow-hidden rounded-lg md:order-2 md:col-span-5 md:aspect-[4/5] md:h-full md:w-full">
        <Image
          src="/images/shohruz-isroilov.jpg"
          alt={t.hero.name}
          fill
          priority
          sizes="(min-width: 1240px) 485px, (min-width: 768px) 40vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
      </div>
    </section>
  );
}
