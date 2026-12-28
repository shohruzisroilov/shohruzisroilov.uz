"use client";

import Image from "next/image";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";
import { LocaleLink } from "@/components/ui/locale-link";

// Width of the name set in Onest 800, in em, with a little room to spare
const NAME_EM = { uz: 7.02, en: 7.02, ru: 8.45 };

/** The brand's blue card at full size: the name across it and the person standing in front. */
export function Hero() {
  const { t, language } = useLanguage();

  return (
    <section className="px-3 pb-3">
      <div
        className="hero on-blue mx-auto flex max-w-[1400px] flex-col overflow-hidden rounded-lg bg-brand-blue text-white md:min-h-[34rem] lg:min-h-[clamp(38rem,calc(100svh-6rem),52rem)]"
        style={{ "--name-em": NAME_EM[language] } as React.CSSProperties}
      >
        <h1 className="hero-name px-5 pt-8 md:px-14 md:pt-10">{t.hero.name}</h1>

        <div className="relative flex flex-grow flex-col">
          <div className="relative z-10 flex flex-grow flex-col px-5 pt-6 md:w-[52%] md:pb-10 md:pl-14 md:pr-0 md:pt-8 lg:w-1/2">
            <p className="text-subheading font-bold">{t.hero.role}</p>
            <p className="mt-1">{t.hero.past}</p>

            <div className="mt-7 md:mt-auto md:pt-10">
              <p className="max-w-[30rem] text-lead">{t.hero.offer}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ContactLink place="hero" className="btn btn-light">
                  <BrandIcon path={LOGO.telegram} size={18} />
                  {t.hero.contact}
                </ContactLink>
                <LocaleLink href="/services" className="btn btn-outline-light">
                  {t.hero.seeServices}
                </LocaleLink>
              </div>
              <div className="-ml-3 mt-5 flex">
                {SOCIALS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors duration-200 hover:bg-white/10"
                  >
                    <BrandIcon path={LOGO[s.key]} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* The photo is cut at its right edge, so it always sits against the edge of the card */}
          <div className="hero-portrait -mb-px md:absolute md:-bottom-px md:right-0 md:mb-0 md:w-1/2">
            <Image
              src="/images/shohruz-portrait.webp"
              alt={t.hero.name}
              width={1080}
              height={1080}
              priority
              sizes="(min-width: 1424px) 700px, (min-width: 768px) 50vw, 100vw"
              className="ml-auto h-auto w-full max-w-[30rem] md:h-full md:max-w-none md:object-contain md:object-right-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
