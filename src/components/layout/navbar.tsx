"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useLanguage } from "@/components/layout/language-provider";
import { Icon } from "@/components/ui/icon";
import { NAME, SOCIALS } from "@/lib/profile";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex h-11 w-11 items-center justify-center transition-colors hover:text-accent";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={iconButton}
      aria-label={t.nav.theme}
    >
      <Icon name="theme" className="h-[22px] w-[22px]" />
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setIsOpen(false), [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const items = [
    { path: "/blog", label: t.nav.blog },
    { path: "/projects", label: t.nav.project },
    { path: "/about", label: t.nav.about },
  ];
  const isActive = (path: string) => pathname === path || pathname?.startsWith(`${path}/`);

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <a
        href="#main"
        className="button absolute left-4 top-2 z-10 -translate-y-24 focus:translate-y-0"
      >
        {t.nav.skip}
      </a>
      <nav className="wrap flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="title whitespace-nowrap py-3 text-[clamp(1.0625rem,5vw,1.375rem)]"
        >
          {NAME}
        </Link>

        <div className="-mr-2.5 flex items-center lg:gap-3">
          <ul className="mr-3 hidden items-center gap-1 lg:flex">
            {items.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={cn(
                    "flex min-h-[44px] items-center px-3.5 transition-colors hover:text-accent",
                    isActive(item.path) && "font-extrabold",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={cn(iconButton, "lg:hidden")}
            aria-label={isOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={isOpen}
          >
            <Icon name={isOpen ? "close" : "menu"} className="h-[26px] w-[26px]" />
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto bg-bg lg:hidden">
          <div className="wrap flex min-h-full flex-col justify-between gap-10 pb-8 pt-4">
            <ul className="border-t border-line">
              {items.map((item) => (
                <li key={item.path} className="border-b border-line">
                  <Link
                    href={item.path}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className="title block py-5 text-[clamp(2.25rem,11vw,4rem)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <div className="-ml-1.5 mb-3 sm:hidden">
                <LanguageSwitcher />
              </div>
              <ul className="-mx-2 flex flex-wrap">
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center px-2 text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
