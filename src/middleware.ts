import { NextResponse, type NextRequest } from "next/server";
import { GEO_LANG_COOKIE, languageForCountry } from "@/lib/i18n/detect";

// Search engines and link previews keep the default Uzbek page. Googlebot mostly crawls
// from the US, so without this the site would be indexed in English.
const BOTS = /bot|crawl|spider|slurp|google-inspectiontool|facebookexternalhit|whatsapp|preview/i;

/** Remembers the language of the visitor's country; the page reads it on load. */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const country = request.headers.get("x-vercel-ip-country");
  if (!country || BOTS.test(request.headers.get("user-agent") ?? "")) return response;

  const language = languageForCountry(country);
  if (request.cookies.get(GEO_LANG_COOKIE)?.value !== language) {
    response.cookies.set(GEO_LANG_COOKIE, language, {
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  // Pages only: no build files, images or generated share pictures.
  matcher: ["/((?!_next/|api/|.*\\.|.*opengraph-image).*)"],
};
