"use client";

import { useLanguage } from "@/components/layout/language-provider";

/** Every answer is open: five short ones don't need to be hidden behind clicks. */
export function Faq() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <h2 className="text-heading lg:col-span-4">{t.faq.title}</h2>
        <dl className="border-t-2 border-foreground lg:col-span-8">
          {t.faq.items.map((item) => (
            <div key={item.question} className="border-b border-border py-6 md:py-7">
              <dt className="text-subheading font-bold">{item.question}</dt>
              <dd className="mt-2 max-w-[42rem] text-muted-foreground md:text-lg">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
