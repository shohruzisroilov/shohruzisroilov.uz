"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useLanguage } from "@/components/layout/language-provider";
import { cn } from "@/lib/utils";

type Mode = "google" | "ai";

const BAR = "rounded-full bg-[#0B1530]/10";

/** Why a site needs SEO, shown instead of explained: a client searches and finds you. */
export function SearchWindow() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<Mode>("google");
  const { demo } = t.services;

  return (
    <figure>
      <div className="overflow-hidden rounded-lg bg-brand-mist text-[#0B1530]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#0B1530]/10 py-3 pl-5 pr-3 sm:pl-7">
          <p className="text-[#4A5672]">{demo.label}</p>
          <div className="flex rounded-md bg-[#0B1530]/[0.07] p-1">
            {(["google", "ai"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                aria-pressed={mode === key}
                className={cn(
                  "min-h-9 rounded-[7px] px-4 text-[0.9375rem] transition-colors duration-200 focus-visible:outline-brand-blue",
                  mode === key ? "bg-white font-bold" : "hover:bg-white/50"
                )}
              >
                {demo[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="min-h-[25rem] p-5 sm:min-h-[27rem] sm:p-7" aria-live="polite">
          {mode === "google" ? (
            <div key="google">
              <p className="flex items-center gap-3 rounded-md bg-white px-4 py-3.5 text-lg">
                <Search size={20} className="shrink-0 text-brand-blue" aria-hidden="true" />
                {demo.query}
              </p>
              <div className="animate-result mt-5 rounded-md bg-brand-blue p-5 text-white sm:p-6">
                <p>{demo.url}</p>
                <p className="mt-1 text-subheading font-bold">{demo.you}</p>
              </div>
              {/* Everyone else */}
              {["w-1/2", "w-2/5"].map((width, i) => (
                <div
                  key={width}
                  aria-hidden="true"
                  className="animate-result px-5 pt-7 sm:px-6"
                  style={{ animationDelay: `${(i + 1) * 70}ms` }}
                >
                  <div className={cn(BAR, "h-2 w-1/4")} />
                  <div className={cn(BAR, "mt-3 h-3.5", width)} />
                  <div className={cn(BAR, "mt-3 h-2 w-4/5")} />
                </div>
              ))}
            </div>
          ) : (
            <div key="ai">
              <p className="ml-auto w-fit max-w-[85%] rounded-md bg-white px-5 py-3.5 text-lg">{demo.question}</p>
              <div className="animate-result mt-8 max-w-[92%]">
                <div aria-hidden="true">
                  <div className={cn(BAR, "h-2 w-4/5")} />
                  <div className={cn(BAR, "mt-3 h-2 w-3/5")} />
                </div>
                <p className="mt-6 rounded-md bg-brand-blue p-5 text-subheading font-bold text-white sm:p-6">
                  {demo.answer}
                </p>
                <div aria-hidden="true" className={cn(BAR, "mt-6 h-2 w-2/3")} />
              </div>
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-brand-haze">{demo.note}</figcaption>
    </figure>
  );
}
