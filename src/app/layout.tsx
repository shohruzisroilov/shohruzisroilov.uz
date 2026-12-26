import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { cn } from "@/lib/utils";
import { BASE_URL } from "@/lib/site";
import { Analytics } from "@vercel/analytics/react";
import { SAME_AS } from "@/lib/profile";

// The only typeface of the brand: 800 for headings, 400 for text. Covers Uzbek in
// Latin and Cyrillic (ў қ ғ ҳ). Only the Latin file is preloaded.
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "800"],
  variable: "--font-onest",
  display: "swap",
});

const GTM_ID = "GTM-P26TF8PK";

const SITE_NAME = "Shohruz Isroilov";
const TITLE = "Shohruz Isroilov — SEO mutaxassisi";
const DESCRIPTION =
  "Shohruz Isroilovning shaxsiy sayti. SEO mutaxassisi, KirilLotin.uz muallifi. SEO, sun’iy intellekt va shaxsiy rivojlanish haqida yozadi.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: TITLE,
    template: "%s · Shohruz Isroilov",
  },
  description: DESCRIPTION,
  keywords: [
    "Shohruz Isroilov",
    "Шоҳруз Исроилов",
    "SEO mutaxassisi",
    "SEO O'zbekiston",
    "texnik SEO",
    "kirillotin.uz",
  ],
  authors: [{ name: "Shohruz Isroilov", url: BASE_URL }],
  creator: "Shohruz Isroilov",
  publisher: "Shohruz Isroilov",
  applicationName: SITE_NAME,
  category: "technology",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: BASE_URL,
    siteName: SITE_NAME,
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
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
  themeColor: "#eaf0ff",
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
      alternateName: ["Шоҳруз Исроилов", "Шохруз Исроилов"],
      jobTitle: "SEO mutaxassisi",
      description: DESCRIPTION,
      knowsAbout: ["SEO", "Texnik SEO", "Strukturali ma’lumotlar", "Sun’iy intellekt", "Next.js"],
      knowsLanguage: ["uz", "en", "ru"],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Toshkent axborot texnologiyalari universiteti",
      },
      image: `${BASE_URL}/images/shohruz-isroilov.jpg`,
      sameAs: SAME_AS,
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
