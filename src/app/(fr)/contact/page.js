import ContactView from "@/views/ContactView";
import { pageMetadata } from "@/i18n/metadata";
import { contact as t } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "contact", lang: "fr", ...t.meta });

export default function ContactPage() {
  return <ContactView lang="fr" t={t} />;
}
