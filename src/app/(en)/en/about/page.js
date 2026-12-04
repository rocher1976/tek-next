import AboutView from "@/views/AboutView";
import { pageMetadata } from "@/i18n/metadata";
import { about as t } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "about", lang: "en", ...t.meta });

export default function AboutPage() {
  return <AboutView lang="en" t={t} />;
}
