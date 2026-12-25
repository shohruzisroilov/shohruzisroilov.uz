# Shohruz Dev | Personal Portfolio v2

A modern, minimalist, and high-performance personal developer portfolio and blog platform. Built with a focus on typography, clean code, and premium user experience.

## 🚀 Features

- **Next.js 14 App Router**: Utilizing the latest features for optimal performance and developer experience.
- **Minimalist Design**: A clean, typography-focused aesthetic that puts content first.
- **File-based Blog**: Every post is a Markdown file in `src/content/blog`. No database, no environment variables.
- **Filterable Portfolio**: Showcase of projects with category filtering and detailed views.
- **Experience Timeline**: Professional journey and education presented in a clean, interactive timeline.
- **AI Integration**: Specialized section highlighting expertise in AI, Prompt Engineering, and modern AI tools.
- **Dark/Light Mode**: Seamless theme switching with system preference detection.
- **SEO Optimized**: Meta tags, OpenGraph images, sitemaps, and robots.txt pre-configured.
- **Responsive Layout**: Fully optimized for mobile, tablet, and desktop viewports.

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)

## 🏁 Getting Started

First, clone the repository:

```bash
git clone https://github.com/shokhruzisroilov/my_portfoliov_v2.git
cd my_portfoliov_v2
```

Install dependencies:

```bash
npm install
# or
yarn install
```

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ✍️ Adding a Post

Create `src/content/blog/<slug>.md` — the file name becomes the URL (`/blog/<slug>`):

```md
---
title: "Post title"
date: 2026-12-25
updated: 2026-12-26 # optional
published: false # optional, hides a draft
---

Post body in Markdown.
```

Images go in `public/images` and are referenced as `![alt](/images/name.jpg)`. Commit and push to publish. Once the deploy is live, run `npm run indexnow` to notify Bing and Yandex.

## 📦 Deployment

The easiest way to deploy this project is via the [Vercel Platform](https://vercel.com/new).

1. Push your code to a GitHub repository.
2. Import the project into Vercel.
3. Vercel will automatically detect Next.js and deploy your site.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
