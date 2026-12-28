"use client";

import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";
import { LocaleLink } from "@/components/ui/locale-link";

const FOOTER_LINK =
  "inline-block py-1.5 underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-white";

/** The brand's blue card: the way to get in touch, then every link of the site. */
export function Footer() {
  const { t } = useLanguage();

  const pages = [
    { href: "/", label: t.footer.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.footer.projects },
    { href: "/blog", label: t.footer.blog },
  ];

  return (
    <footer className="on-blue bg-brand-blue text-white">
      <div className="container-site pb-8 pt-16 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="text-title">{t.contact.title}</h2>
            <p className="mt-5 max-w-[30rem] text-lead">{t.contact.text}</p>
            <ContactLink place="footer" className="btn btn-light mt-8">
              <BrandIcon path={LOGO.telegram} size={18} />
              {t.hero.contact}
            </ContactLink>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:col-start-9">
            <nav aria-label={t.footer.explore}>
              <h3 className="mb-2">{t.footer.explore}</h3>
              <ul>
                {pages.map((page) => (
                  <li key={page.href}>
                    <LocaleLink href={page.href} className={FOOTER_LINK}>
                      {page.label}
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h3 className="mb-2">{t.footer.contact}</h3>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/25 pt-6 text-sm md:mt-24">
          <p className="py-1.5">
            © 2026 {t.hero.name}. {t.footer.rightsReserved}
          </p>
          <LocaleLink href="/privacy" className={FOOTER_LINK}>
            {t.privacy.title}
          </LocaleLink>
        </div>
      </div>
    </footer>
  );
}
