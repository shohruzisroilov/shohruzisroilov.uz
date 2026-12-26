"use client";

import { useState } from "react";
import { useLanguage } from "@/components/layout/language-provider";
import { NAME, SOCIALS } from "@/lib/profile";
import { cn } from "@/lib/utils";

const ROWS = 5;
const COPIES = 6;

/** The brand pattern: rows of the name, all dim but one. The one under the pointer lights up. */
function NamePattern() {
  const [lit, setLit] = useState("2-1");

  return (
    <div
      aria-hidden="true"
      className="title select-none overflow-hidden whitespace-nowrap text-[clamp(2.75rem,7.4vw,7.5rem)] !leading-[1.22]"
    >
      {Array.from({ length: ROWS }, (_, row) => (
        <div key={row} className={cn("flex", row % 2 ? "-ml-[4.1em]" : "-ml-[7.3em] sm:-ml-[6.4em]")}>
          {Array.from({ length: COPIES }, (_, copy) => {
            const id = `${row}-${copy}`;
            return (
              <span
                key={id}
                onPointerEnter={() => setLit(id)}
                className={cn(
                  "shrink-0 pr-[0.55em] transition-colors duration-300",
                  lit === id ? "text-accent" : "text-tile",
                )}
              >
                {NAME}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="tone-ink">
      <NamePattern />
      <div className="wrap flex flex-col justify-between gap-x-10 gap-y-4 py-8 md:flex-row md:items-center">
        <p className="note">
          © {new Date().getFullYear()} {NAME}
        </p>
        <nav aria-label={t.links.title}>
          <ul className="-mx-3 flex flex-wrap">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center px-3 transition-colors hover:text-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
