"use client";

import { useLanguage } from "@/components/layout/language-provider";

/** Who does the work, and the three steps from the first message to the result. */
export function HowIWork() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container-site">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 className="text-heading lg:col-span-7">{t.work.title}</h2>
          <p className="max-w-[30rem] text-muted-foreground md:text-lg lg:col-span-5">{t.work.text}</p>
        </div>
        <ol className="mt-10 grid gap-x-8 md:mt-16 md:grid-cols-3">
          {t.work.steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-6 border-t-2 border-foreground py-6 md:block md:pb-0"
            >
              <span aria-hidden="true" className="block w-8 shrink-0 text-title font-bold text-accent md:w-auto">
                {i + 1}
              </span>
              <div className="md:mt-10">
                <h3 className="text-subheading">{step.title}</h3>
                <p className="mt-1.5 max-w-[22rem] text-muted-foreground md:text-lg">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
