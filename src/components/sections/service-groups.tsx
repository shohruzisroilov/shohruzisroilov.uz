"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";

/** Group names on the left. The home page lists the services by name, the services page explains each one. */
export function ServiceGroups({ detailed = false }: { detailed?: boolean }) {
  const { t } = useLanguage();
  const Heading = detailed ? "h2" : "h3";

  return (
    <div className="space-y-14 md:space-y-20">
      {t.services.groups.map((group) => (
        <div key={group.title} className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Heading className="text-title lg:col-span-4">{group.title}</Heading>
          {detailed ? (
            <dl className="border-t-2 border-foreground lg:col-span-8">
              {group.items.map((item) => (
                <div key={item.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-8 md:gap-8 md:py-7">
                  <dt className="text-subheading font-bold md:col-span-3">{item.title}</dt>
                  <dd className="md:col-span-5">
                    <p className="text-muted-foreground md:text-lg">{item.text}</p>
                    <ContactLink
                      place="services"
                      service={item.title}
                      aria-label={`${t.servicesPage.ask}: ${item.title}`}
                      className="link mt-1 inline-block py-1.5"
                    >
                      {t.servicesPage.ask}
                    </ContactLink>
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <ul className="border-t-2 border-foreground sm:grid sm:grid-cols-2 sm:gap-x-8 lg:col-span-8">
              {group.items.map((item) => (
                <li key={item.title} className="border-b border-border py-4 text-subheading font-bold md:py-5">
                  {item.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
