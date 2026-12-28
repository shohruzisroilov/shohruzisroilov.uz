"use client";

import { BrandIcon, LOGO } from "@/components/ui/brand-icons";
import { ContactLink } from "@/components/ui/contact-link";
import { useLanguage } from "@/components/layout/language-provider";

/** Every answer is open; the way to ask something else stays next to them while you read. */
export function Faq() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="text-heading">{t.faq.title}</h2>
          <p className="mt-4 max-w-[24rem] text-muted-foreground">{t.faq.other}</p>
          <ContactLink place="faq" className="btn btn-primary mt-6">
            <BrandIcon path={LOGO.telegram} size={18} />
            {t.hero.contact}
          </ContactLink>
        </div>
        <dl className="lg:col-span-7 lg:col-start-6">
          {t.faq.items.map((item) => (
            <div key={item.question} className="border-t border-border py-6 md:py-7">
              <dt className="text-subheading font-bold">{item.question}</dt>
              <dd className="mt-2 text-muted-foreground md:text-lg">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
