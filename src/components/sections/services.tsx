"use client";

import { useLanguage } from "@/components/layout/language-provider";

/** The offer in two halves: IT on the left, marketing on the right. */
export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="scroll-mt-[4.5rem] border-t border-border py-16 md:py-24">
      <div className="container-site">
        <h2 className="text-lead text-muted-foreground">{t.services.listTitle}</h2>
        <div className="mt-8 grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-16">
          {t.services.groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-title">{group.title}</h3>
              <dl className="mt-6 border-t-2 border-foreground md:mt-8">
                {group.items.map((item) => (
                  <div key={item.title} className="border-b border-border py-6 md:py-7">
                    <dt className="text-subheading font-bold">{item.title}</dt>
                    <dd className="mt-2 max-w-[32rem] text-muted-foreground md:min-h-[3.5rem] md:text-lg">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
