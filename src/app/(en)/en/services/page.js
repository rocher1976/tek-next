import ServicesView from "@/views/ServicesView";
import { pageMetadata } from "@/i18n/metadata";
import { services as t } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "services", lang: "en", ...t.meta });

export default function ServicesPage() {
  return <ServicesView lang="en" t={t} />;
}
