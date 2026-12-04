import ContactView from "@/views/ContactView";
import { pageMetadata } from "@/i18n/metadata";
import { contact as t } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "contact", lang: "en", ...t.meta });

export default function ContactPage() {
  return <ContactView lang="en" t={t} />;
}
