import { SOCIALS } from "@/components/ui/brand-icons";
import { getDictionary } from "@/lib/i18n/translations";
import { absoluteUrl } from "@/lib/metadata";
import { getPosts } from "@/lib/posts";
import { CONTACT_URL, KIRILLOTIN } from "@/lib/site";

export const dynamic = "force-static";

/** A plain-text summary of the site for AI assistants, built from the same texts as the pages. */
export function GET() {
  const t = getDictionary("en");
  const page = (path: string) => absoluteUrl("en", path);

  const text = `# ${t.hero.name}

> ${t.meta.siteText}

${t.about.story.join("\n\n")}

## Services

${t.services.groups.flatMap((group) => group.items.map((item) => `- ${item.title}: ${item.text}`)).join("\n")}

## Questions

${t.faq.items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Pages

- [${t.nav.services}](${page("/services")})
- [${t.nav.projects}](${page("/projects")})
- [${t.nav.about}](${page("/about")})
- [${t.nav.blog}](${page("/blog")})
- Uzbek: ${absoluteUrl("uz", "/")}, Russian: ${absoluteUrl("ru", "/")}

## Projects

- [KirilLotin.uz](${KIRILLOTIN.site}): ${t.projects.text}

## Articles (in Uzbek)

${getPosts().map((post) => `- [${post.title}](${absoluteUrl("uz", `/blog/${post.slug}`)})`).join("\n")}

## Contact

- Telegram: ${CONTACT_URL}
${SOCIALS.map((social) => `- ${social.key === "telegram" ? "Telegram channel" : social.label}: ${social.href}`).join("\n")}
`;

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
