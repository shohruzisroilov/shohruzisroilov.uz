"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { stripLanguage } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { BrandIcon, LOGO, SOCIALS } from "@/components/ui/brand-icons";
import { useLanguage } from "@/components/layout/language-provider";
import { ContactLink } from "@/components/ui/contact-link";
import { LocaleLink } from "@/components/ui/locale-link";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

const ICON_BUTTON =
  "inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground transition-colors duration-200 hover:bg-foreground/[0.06]";

export function Navbar() {
  // Without the language: "/ru/about" and "/about" are the same menu item
  const pathname = stripLanguage(usePathname());
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // While the mobile menu is open: Escape or a wider window closes it, and the page behind
  // neither scrolls nor takes keyboard focus
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setIsOpen(false);
    const behind = document.querySelectorAll("main, footer");
    behind.forEach((element) => element.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((element) => element.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [isOpen]);

  const navItems = [
    { path: "/about", label: t.nav.about },
    { path: "/services", label: t.nav.services },
    { path: "/projects", label: t.nav.projects },
    { path: "/blog", label: t.nav.blog },
  ];
  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background transition-colors duration-200",
          scrolled || isOpen ? "border-border" : "border-transparent"
        )}
      >
        <nav className="container-site flex h-[4.5rem] items-center justify-between gap-6">
          <LocaleLink href="/" className="whitespace-nowrap py-2 text-lg font-bold tracking-[-0.03em]">
            {t.hero.name}
          </LocaleLink>

          <div className="flex items-center gap-1">
            <ul className="mr-4 hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <li key={item.path}>
                  <LocaleLink
                    href={item.path}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={cn(
                      "inline-block py-2.5 text-[0.9375rem] underline decoration-2 underline-offset-8 transition-colors duration-200",
                      isActive(item.path)
                        ? "decoration-accent"
                        : "decoration-transparent hover:decoration-foreground/30"
                    )}
                  >
                    {item.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <LanguageSwitcher variant="desktop" />
            </div>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className={ICON_BUTTON}
              aria-label={t.nav.toggleTheme}
            >
              {mounted && (resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />)}
            </button>

            <ContactLink place="header" className="btn btn-sm btn-secondary ml-3 hidden lg:inline-flex">
              {t.hero.contact}
            </ContactLink>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(ICON_BUTTON, "-mr-3 md:hidden")}
              aria-label={isOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 animate-fade-in overflow-y-auto bg-background md:hidden"
        >
          <div className="container-site flex min-h-full flex-col pb-8 pt-4">
            <ul>
              {navItems.map((item) => (
                <li key={item.path} className="border-b border-border">
                  <LocaleLink
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={cn("block py-5 text-heading font-bold", isActive(item.path) && "text-accent")}
                  >
                    {item.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <LanguageSwitcher variant="mobile" />
            </div>

            <div className="mt-auto pt-10">
              <ContactLink place="mobile-menu" className="btn btn-primary w-full">
                <BrandIcon path={LOGO.telegram} size={18} />
                {t.hero.contact}
              </ContactLink>
              <div className="mt-5 flex justify-between">
                {SOCIALS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={ICON_BUTTON}
                  >
                    <BrandIcon path={LOGO[s.key]} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
