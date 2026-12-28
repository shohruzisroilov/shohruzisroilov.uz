"use client";

import Link from "next/link";
import { ServiceGroups } from "@/components/sections/service-groups";
import { useLanguage } from "@/components/layout/language-provider";

export function Services() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border py-16 md:py-24">
      <div className="container-site">
        <h2 className="mb-8 text-lead text-muted-foreground">{t.services.listTitle}</h2>
        <ServiceGroups />
        <Link href="/services" className="link mt-8 inline-block py-2">
          {t.services.more}
        </Link>
      </div>
    </section>
  );
}
