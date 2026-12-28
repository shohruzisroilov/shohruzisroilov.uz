import { pageMetadata } from "@/lib/metadata";
import { ServicesView } from "./services-view";

export const metadata = pageMetadata(
  "/services",
  "Xizmatlar",
  "Biznes uchun IT va marketing: sayt, mobil ilova, Telegram bot, web dizayn, AI avtomatlashtirish, cloud, IT konsalting, SEO va digital marketing.",
);

export default function ServicesPage() {
  return <ServicesView />;
}
