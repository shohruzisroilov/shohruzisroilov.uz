"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { CONTACT_URL } from "@/lib/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

interface ContactLinkProps {
  /** Where on the site the link is, for the statistics */
  place: string;
  /** The service the visitor asks about */
  service?: string;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
}

/** Opens Telegram with the first message already written. */
export function ContactLink({ place, service, children, ...props }: ContactLinkProps) {
  const { t, language } = useLanguage();
  const draft = service ? t.contact.serviceDraft.replace("{service}", service) : t.contact.draft;

  return (
    <a
      href={`${CONTACT_URL}?text=${encodeURIComponent(draft)}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.dataLayer = window.dataLayer ?? [];
        window.dataLayer.push({
          event: "contact_click",
          contact_place: place,
          contact_service: service,
          contact_language: language,
        });
      }}
      {...props}
    >
      {children}
    </a>
  );
}
