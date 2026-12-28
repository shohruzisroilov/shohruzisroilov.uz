import { ContactLink } from "@/components/ui/contact-link";
import { getDictionary } from "@/lib/i18n/translations";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";

export async function generateMetadata({ params }: LangParams) {
  const language = await pageLanguage(params);
  const t = getDictionary(language);
  return pageMetadata(language, "/privacy", t.privacy.title, t.meta.privacyText);
}

export default async function PrivacyPage({ params }: LangParams) {
  const { privacy, hero } = getDictionary(await pageLanguage(params));

  return (
    <div className="container-site pb-20 pt-10 md:pb-32 md:pt-16">
      <h1 className="hyphens-auto break-words text-title">{privacy.title}</h1>
      <p className="mt-4 text-muted-foreground">{privacy.updated}</p>
      <div className="mt-10 border-t-2 border-foreground md:mt-14">
        {privacy.sections.map((section) => (
          <section key={section.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-12 md:gap-8 md:py-7">
            <h2 className="text-subheading md:col-span-4">{section.title}</h2>
            <p className="max-w-[42rem] text-muted-foreground md:col-span-8 md:text-lg">{section.text}</p>
          </section>
        ))}
      </div>
      <ContactLink place="privacy" className="link mt-8 inline-block py-2">
        {hero.contact}
      </ContactLink>
    </div>
  );
}
