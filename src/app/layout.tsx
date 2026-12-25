import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";
import { BASE_URL } from "@/lib/site";
import { Analytics } from "@vercel/analytics/react";
import { SOCIALS } from "@/components/ui/brand-icons";

const inter = {
  variable: "font-sans",
};

const geist = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist",
});

const GTM_ID = "GTM-P26TF8PK";

const SITE_NAME = "Shohruz Isroilov";
const DESCRIPTION =
  "Shohruz Isroilovning shaxsiy sayti va blogi. AsosSoft.uz asoschisi. Maqolalar, qaydlar va barcha rasmiy ijtimoiy tarmoq havolalari shu yerda.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Shohruz Isroilov — Founder at AsosSoft.uz",
    template: "%s · Shohruz Isroilov",
  },
  description: DESCRIPTION,
  keywords: [
    "Shohruz Isroilov",
    "AsosSoft",
    "AsosSoft.uz",
    "Founder",
    "Software Engineer",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
  creator: "Shohruz Isroilov",
  publisher: "Shohruz Isroilov",
  applicationName: SITE_NAME,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: "Shohruz Isroilov — Founder at AsosSoft.uz",
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: SITE_NAME,
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shohruz Isroilov — Founder at AsosSoft.uz",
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
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Site-wide structured data (Person + WebSite) for rich results
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#person`,
      name: "Shohruz Isroilov",
      url: BASE_URL,
      jobTitle: "Founder at AsosSoft.uz",
      image: `${BASE_URL}/images/shohruz.jpg`,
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
      <body
        className={cn(
          inter.variable,
          geist.variable,
          "min-h-screen font-sans"
        )}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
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
