import LegalView from "@/views/LegalView";
import { pageMetadata } from "@/i18n/metadata";
import { legal as t } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "legal", lang: "en", ...t.meta });

export default function LegalPage() {
  return <LegalView lang="en" t={t} />;
}
