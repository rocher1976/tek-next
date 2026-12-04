import AboutView from "@/views/AboutView";
import { pageMetadata } from "@/i18n/metadata";
import { about as t } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "about", lang: "fr", ...t.meta });

export default function AboutPage() {
  return <AboutView lang="fr" t={t} />;
}
