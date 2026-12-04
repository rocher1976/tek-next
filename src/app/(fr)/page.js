import HomeView from "@/views/HomeView";
import { home as t } from "@/i18n/pages/fr";

// Title, description and share preview come from the layout.
export default function HomePage() {
  return <HomeView lang="fr" t={t} />;
}
