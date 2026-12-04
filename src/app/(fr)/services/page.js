import ServicesView from "@/views/ServicesView";
import { pageMetadata } from "@/i18n/metadata";
import { services as t } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "services", lang: "fr", ...t.meta });

export default function ServicesPage() {
  return <ServicesView lang="fr" t={t} />;
}
