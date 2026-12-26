import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";
import { BASE_URL, JOB_TITLE, TAGLINE } from "@/lib/site";
import { Analytics } from "@vercel/analytics/react";
import { SOCIALS } from "@/components/ui/brand-icons";
import { LANGUAGE_SCRIPT } from "@/lib/i18n/detect";
import { translations } from "@/lib/i18n/translations";

// The brand typeface. Covers Uzbek in Latin and Cyrillic; only the Latin file is preloaded.
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "800"],
  variable: "--font-onest",
  display: "swap",
});

const GTM_ID = "GTM-P26TF8PK";

const SITE_NAME = "Shohruz Isroilov";
const DESCRIPTION =
  "Biznesingizga IT va marketing: sayt, AI bilan avtomatlashtirish, SEO va AI qidiruv. Koddan marketinggacha hamma ishni o'zim qilaman.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE_NAME} · ${TAGLINE}`,
    template: "%s · Shohruz Isroilov",
  },
  description: DESCRIPTION,
  keywords: [
    "Shohruz Isroilov",
    "IT va marketing",
    "IT xizmatlari",
    "SEO mutaxassisi",
    "SEO marketing",
    "AI qidiruv",
    "sayt yaratish",
    "AI avtomatlashtirish",
  ],
  authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
  creator: "Shohruz Isroilov",
  publisher: "Shohruz Isroilov",
  applicationName: SITE_NAME,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: `${SITE_NAME} · ${TAGLINE}`,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: SITE_NAME,
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} · ${TAGLINE}`,
    description: DESCRIPTION,
    creator: "@shohruzdev",
  },
  // Bing and Yandex Webmaster ownership checks: must stay for the site to remain verified
  verification: {
    yandex: "22fc1326ef7b625e",
    other: { "msvalidate.01": "A88DB37AEDF322618E3FE5453413C5A1" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EAF0FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1530" },
  ],
};

// Site-wide structured data (Person, WebSite and the services offered) for rich results
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Shohruz Isroilov",
      url: BASE_URL,
      jobTitle: JOB_TITLE,
      image: `${BASE_URL}/images/shohruz-isroilov.jpg`,
      sameAs: SOCIALS.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: BASE_URL,
      description: DESCRIPTION,
      inLanguage: "uz",
      publisher: { "@id": `${BASE_URL}/#person` },
    },
    ...translations.uz.services.groups.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Service",
        name: item.title,
        description: item.text,
        category: group.title,
        provider: { "@id": `${BASE_URL}/#person` },
      }))
    ),
  ],
};

import { ConditionalLayout } from "@/components/layout/conditional-layout";
import { LanguageProvider } from "@/components/layout/language-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_SCRIPT }} />
      </head>
      <body
        className={cn(
          onest.variable,
          "min-h-screen font-sans"
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <ConditionalLayout>{children}</ConditionalLayout>
            <Analytics />
          </LanguageProvider>
        </ThemeProvider>
        <Script id="google-tag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
