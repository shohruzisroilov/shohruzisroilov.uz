import { notFound } from "next/navigation";

/** Any address that isn't a page gets the site's own 404. */
export default function UnknownPage() {
  notFound();
}
