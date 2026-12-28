"use client";

import { SearchWindow } from "@/components/sections/search-window";
import { useLanguage } from "@/components/layout/language-provider";

export function SearchDemo() {
  const { t } = useLanguage();

  return (
    <section className="section bg-panel text-brand-mist">
      <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pr-4">
          <h2 className="text-heading">{t.services.title}</h2>
          <p className="mt-5 max-w-[30rem] text-lead text-brand-haze">{t.services.text}</p>
        </div>
        <div className="lg:col-span-7">
          <SearchWindow />
        </div>
      </div>
    </section>
  );
}
