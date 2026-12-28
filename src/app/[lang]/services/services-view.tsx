"use client";

import { Faq } from "@/components/sections/faq";
import { HowIWork } from "@/components/sections/how-i-work";
import { ServiceGroups } from "@/components/sections/service-groups";
import { useLanguage } from "@/components/layout/language-provider";

export function ServicesView() {
  const { t } = useLanguage();

  return (
    <>
      <div className="container-site pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="mb-12 grid gap-5 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className="text-title lg:col-span-7">{t.servicesPage.title}</h1>
          <p className="max-w-[28rem] text-lead text-muted-foreground lg:col-span-5">{t.servicesPage.text}</p>
        </div>
        <ServiceGroups detailed />
      </div>
      <div className="bg-surface-soft">
        <HowIWork />
      </div>
      <Faq />
    </>
  );
}
