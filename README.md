# shohruzisroilov.uz

Personal site of Shohruz Isroilov: IT and marketing services for business, projects, and a blog. Live at [www.shohruzisroilov.uz](https://www.shohruzisroilov.uz).

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS. Hosted on Vercel; every push to `main` goes live.

## Commands

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # types, lint, build and known vulnerabilities; run before pushing
npm run indexnow  # after a deploy: tells Bing and Yandex about the pages
```

## Where things are

| What | Where |
| --- | --- |
| Texts in Uzbek, Russian and English | `src/lib/i18n/translations.ts` |
| Client and company projects | `src/lib/projects.ts` |
| Contact link and base address | `src/lib/site.ts` |
| Social links | `src/components/ui/brand-icons.tsx` |
| Pages | `src/app/[lang]` |
| Blog posts | `src/content/blog` |
| Structured data for search engines | `src/lib/json-ld.ts` |
| Security headers and old-address redirects | `next.config.mjs` |

## Languages

Uzbek pages have no prefix (`/about`), the others live under `/ru` and `/en`. An address without a prefix opens in the language the visitor picked before, or else in the one for their country. Search engines and link previews are never redirected. The rules are in `src/middleware.ts`.

## Adding a post

Create `src/content/blog/<slug>.md`; the file name becomes the address, `/blog/<slug>`:

```md
---
title: "Post title"
date: 2026-12-25
updated: 2026-12-26 # optional
published: false # optional, hides a draft
---

Post body in Markdown. Start its headings at ##.
```

Images go in `public/images` and are written as `![what is in the picture](/images/name.jpg)`.

## Statistics

Google Tag Manager and Vercel Analytics. Every "write on Telegram" link sends a `contact_click` event to the data layer with `contact_place`, `contact_service` and `contact_language`.
