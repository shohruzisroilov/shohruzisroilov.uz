"use client";

import { useLanguage } from "@/components/layout/language-provider";

/** Who does the work, and the three steps from the first message to the result. */
export function HowIWork() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="text-heading">{t.work.title}</h2>
          <p className="mt-4 max-w-[28rem] text-lead">{t.work.text}</p>
        </div>
        <ol className="border-t border-border lg:col-span-7">
          {t.work.steps.map((step, i) => (
            <li key={step.title} className="flex gap-5 border-b border-border py-6 md:gap-8 md:py-7">
              <span aria-hidden="true" className="w-6 shrink-0 text-subheading font-bold text-accent">
                {i + 1}
              </span>
              <div>
                <h3 className="text-subheading">{step.title}</h3>
                <p className="mt-1 text-muted-foreground md:text-lg">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
