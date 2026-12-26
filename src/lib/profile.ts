// Names, handles and links that read the same in every language.
// The wording around them lives in lib/i18n/translations.ts.

export const NAME = "Shohruz Isroilov";
export const USERNAME = "@shohruzisroilov";
export const CHANNEL_URL = "https://t.me/shohruzisroilov";

/** Personal account, for direct messages. */
export const CONTACT_URL = "https://t.me/shohruz_isroilov";
export const CONTACT_HANDLE = "@shohruz_isroilov";

export const PROJECT = {
  name: "KirilLotin.uz",
  href: "https://www.kirillotin.uz",
  bot: "https://t.me/kirillotinuz_bot",
};

export const SOCIALS = [
  { key: "telegram", label: "Telegram", handle: "@shohruzisroilov", href: CHANNEL_URL },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@shohruz_isroil0v",
    href: "https://www.instagram.com/shohruz_isroil0v/",
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: "@shohruz_isroilov",
    href: "https://www.youtube.com/@shohruz_isroilov",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "shohruzisroilov",
    href: "https://www.linkedin.com/in/shohruzisroilov/",
  },
] as const;

/** Every profile search engines should connect to the same person. */
export const SAME_AS = [...SOCIALS.map((s) => s.href), "https://github.com/shohruzisroilov"];

/**
 * Short thoughts from the Telegram channel, in his own words and never translated.
 * Text between asterisks is set in the accent colour.
 */
export const CHANNEL_POSTS = [
  { id: 62, date: "2026-12-22", title: "Odatlar *sekinlik* bilan shakllanadi", text: "Yaxshisi ham, yomoni ham." },
  {
    id: 61,
    date: "2026-12-18",
    title: "Chalg‘imang",
    text: "Ba’zan bir marta chalg‘ish sizga qimmatga tushishi mumkin.",
  },
  { id: 58, date: "2026-12-15", title: "Chegaralar faqat bizning *miyamizda*", text: "" },
].map((post) => ({ ...post, href: `${CHANNEL_URL}/${post.id}` }));

export const SKILLS = {
  frontend: "JavaScript, TypeScript, React, Next.js, Tailwind CSS",
  backend: "Node.js, Express, NestJS, PostgreSQL, MongoDB, REST API",
  server: "Git, Docker, Linux, Nginx, CI/CD",
};
