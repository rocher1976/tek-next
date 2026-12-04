import LegalView from "@/views/LegalView";
import { pageMetadata } from "@/i18n/metadata";
import { legal as t } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "legal", lang: "fr", ...t.meta });

export default function LegalPage() {
  return <LegalView lang="fr" t={t} />;
}
