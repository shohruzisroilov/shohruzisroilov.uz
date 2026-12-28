import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANGUAGE, LANG_COOKIE, isLanguage, localePath, stripLanguage, type Language } from "@/lib/i18n/config";
import { languageForCountry } from "@/lib/i18n/detect";

// Search engines, AI assistants and link previews get exactly the address they asked for.
// Googlebot mostly crawls from the US, so it would otherwise never see the Uzbek pages.
const BOTS =
  /bot|crawl|spider|slurp|google-|facebookexternalhit|whatsapp|preview|lighthouse|chatgpt|perplexity|claude/i;

function visitorLanguage(request: NextRequest): Language {
  const chosen = request.cookies.get(LANG_COOKIE)?.value;
  if (isLanguage(chosen)) return chosen;
  const country = request.headers.get("x-vercel-ip-country");
  if (!country || BOTS.test(request.headers.get("user-agent") ?? "")) return DEFAULT_LANGUAGE;
  return languageForCountry(country);
}

/** /ru and /en are served as they are; an address without a language opens in the visitor's one. */
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  const prefix = pathname.split("/")[1];

  if (prefix === DEFAULT_LANGUAGE) {
    url.pathname = stripLanguage(pathname);
    return NextResponse.redirect(url, 308);
  }
  if (isLanguage(prefix)) return NextResponse.next();

  const language = visitorLanguage(request);
  if (language !== DEFAULT_LANGUAGE) {
    url.pathname = localePath(language, pathname);
    return NextResponse.redirect(url, { status: 307, headers: { "Cache-Control": "private, no-store" } });
  }

  url.pathname = `/${DEFAULT_LANGUAGE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: no build files, analytics, images or generated share pictures.
  matcher: ["/((?!_next/|_vercel/|api/|.*\\.|.*opengraph-image).*)"],
};
