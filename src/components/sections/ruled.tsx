import type { ReactNode } from "react";
import type { Row } from "@/lib/i18n/translations";

/** Heading on the left, ruled list on the right: the layout of the brand book's contents page. */
export function RuledSection({
  title,
  aside,
  children,
}: {
  title: string;
  /** Sits under the heading, for a link or a short note. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="wrap section grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        <h2 className="title size-section">{title}</h2>
        {aside && <div className="mt-6">{aside}</div>}
      </div>
      {children}
    </section>
  );
}

export function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="border-t border-line">
      {rows.map((row) => (
        <li
          key={row.title}
          className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:py-6"
        >
          <h3 className="size-row">{row.title}</h3>
          <div className="flex flex-col justify-between gap-x-8 gap-y-1 md:flex-row md:pt-1">
            {row.text && <p className="max-w-[46ch]">{row.text}</p>}
            {row.note && <p className="note shrink-0 md:pt-px">{row.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
