"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { cn } from "@/lib/utils";

type Mode = "google" | "ai";

/** Why a site needs SEO, shown instead of explained: a client searches and finds you. */
export function SearchDemo() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<Mode>("google");
  const { demo } = t.services;

  return (
    <section className="section bg-panel text-brand-mist">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 className="text-title lg:col-span-7">{t.services.title}</h2>
          <p className="max-w-[30rem] text-lead text-brand-haze lg:col-span-5 lg:justify-self-end">
            {t.services.text}
          </p>
        </div>

        <figure className="mt-12 md:mt-16">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p>{demo.label}</p>
            <div className="flex gap-6">
              {(["google", "ai"] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  aria-pressed={mode === key}
                  className={cn(
                    "py-2.5 underline decoration-2 underline-offset-8 transition-colors duration-200",
                    mode === key
                      ? "font-bold decoration-brand-sky"
                      : "text-brand-haze decoration-transparent hover:text-brand-mist"
                  )}
                >
                  {demo[key]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3" aria-live="polite">
            <div key={mode} className="grid gap-2">
              <p className="flex min-h-[4.5rem] items-center gap-4 rounded-md bg-brand-mist px-5 py-4 text-lead text-[#0B1530] md:px-7">
                <Search size={22} className="shrink-0 text-brand-blue" aria-hidden="true" />
                {mode === "google" ? demo.query : demo.question}
              </p>

              <div className="animate-result rounded-md bg-brand-blue px-5 py-6 text-white md:px-7 md:py-8">
                {mode === "google" ? (
                  <>
                    <p className="text-subheading font-bold">{demo.you}</p>
                    <p className="mt-1">{demo.url}</p>
                  </>
                ) : (
                  <p className="max-w-[44rem] text-subheading font-bold">{demo.answer}</p>
                )}
              </div>

              {/* Everyone else */}
              {["w-2/5", "w-1/3"].map((width, i) => (
                <div
                  key={width}
                  aria-hidden="true"
                  className="animate-result rounded-md bg-panel-raised px-5 py-5 md:px-7"
                  style={{ animationDelay: `${(i + 1) * 70}ms`, opacity: 1 - i * 0.4 }}
                >
                  <div className={cn("h-3 rounded-full bg-brand-haze/40", width)} />
                  <div className="mt-3 h-2 w-3/5 rounded-full bg-brand-haze/20" />
                </div>
              ))}
            </div>
          </div>

          <figcaption className="mt-5 text-sm text-brand-haze">{demo.note}</figcaption>
        </figure>
      </div>
    </section>
  );
}
