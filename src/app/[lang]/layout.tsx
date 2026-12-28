import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { Footer } from "@/components/layout/footer";
import { LanguageProvider } from "@/components/layout/language-provider";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { JsonLd } from "@/components/ui/json-ld";
import { LANGUAGES, isLanguage } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/translations";
import { siteGraph } from "@/lib/json-ld";
import { pageLanguage, pageMetadata, type LangParams } from "@/lib/metadata";
import { BASE_URL } from "@/lib/site";

// The brand typeface. Every script loads on demand; only the Latin file is preloaded.
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "800"],
  variable: "--font-onest",
  display: "swap",
});

const GTM_ID = "GTM-P26TF8PK";

// European Economic Area, United Kingdom and Switzerland: no analytics cookies there without consent.
const CONSENT_COUNTRIES =
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH".split(" ");

const GOOGLE_TAG = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', region: ${JSON.stringify(CONSENT_COUNTRIES)}});
gtag('js', new Date());`;

export const generateStaticParams = () => LANGUAGES.map(({ code }) => ({ lang: code }));

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const language = await pageLanguage(params);
  const t = getDictionary(language);

  return {
    ...pageMetadata(language, "/", t.meta.siteTitle, t.meta.siteText),
    metadataBase: new URL(BASE_URL),
    authors: [{ name: t.hero.name, url: BASE_URL }],
    creator: t.hero.name,
    publisher: t.hero.name,
    applicationName: t.hero.name,
    formatDetection: { email: false, address: false, telephone: false },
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
    appleWebApp: { capable: true, title: t.hero.name, statusBarStyle: "default" },
  };
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EAF0FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1530" },
  ],
};

export default async function RootLayout({ children, params }: LangParams & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${onest.variable} min-h-screen font-sans`}>
        <a href="#content" className="skip-link btn btn-primary">
          {t.nav.skip}
        </a>
        <JsonLd data={siteGraph(lang)} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider language={lang} dictionary={t}>
            <div className="flex min-h-screen flex-col">
              <Navbar />
              <main id="content" tabIndex={-1} className="flex flex-grow flex-col outline-none">
                {children}
              </main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
        <Script id="google-tag" strategy="afterInteractive">
          {GOOGLE_TAG}
        </Script>
        <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="lazyOnload" />
      </body>
    </html>
  );
}
