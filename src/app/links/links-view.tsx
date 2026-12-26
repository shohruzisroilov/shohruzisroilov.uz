"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useLanguage } from "@/components/layout/language-provider";
import { ThemeToggle } from "@/components/layout/navbar";
import { Icon } from "@/components/ui/icon";
import { NAME, PROJECT, SOCIALS, USERNAME } from "@/lib/profile";
import { BASE_URL } from "@/lib/site";

const row = "group flex min-h-[76px] items-center justify-between gap-4 py-4";

export function LinksView() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${BASE_URL}/links`;
    if (navigator.share) {
      // Rejects when the visitor closes the share sheet; nothing to do then.
      await navigator.share({ title: NAME, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const external = [
    ...SOCIALS.map((s) => ({ label: s.label, note: s.handle, href: s.href, rel: "me noopener noreferrer" })),
    { label: PROJECT.name, note: t.nav.project, href: PROJECT.href, rel: "noopener" },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[600px] flex-col px-5 pb-12 pt-4 sm:pt-10">
      <div className="flex items-center justify-between">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <div className="mt-8 flex items-center gap-5">
        <Image
          src="/images/avatar.webp"
          alt={t.hero.photoAlt}
          width={224}
          height={224}
          priority
          className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
        />
        <div>
          <h1 className="title text-[clamp(1.75rem,8vw,2.5rem)]">{NAME}</h1>
          <p className="mt-1 text-muted">{USERNAME}</p>
        </div>
      </div>
      <p className="size-lead mt-7">{t.hero.lead}</p>

      <Link href="/" className="button mt-8 w-full">
        {t.links.site}
      </Link>
      <ul className="mt-4">
        {external.map((item) => (
          <li key={item.label} className="border-b border-line">
            <a href={item.href} target="_blank" rel={item.rel} className={row}>
              <span>
                <span className="block text-xl font-extrabold leading-tight tracking-[-0.03em] transition-colors group-hover:text-accent">
                  {item.label}
                </span>
                <span className="note">{item.note}</span>
              </span>
              <Icon name="link" />
            </a>
          </li>
        ))}
      </ul>

      <button type="button" onClick={share} className="mt-6 inline-flex min-h-[44px] items-center gap-3 self-start text-accent">
        <Icon name="share" className="h-5 w-5" />
        <span aria-live="polite">{copied ? t.links.copied : t.links.share}</span>
      </button>
    </main>
  );
}
