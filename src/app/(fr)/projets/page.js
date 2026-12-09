import ProjectsView from "@/views/ProjectsView";
import { pageMetadata } from "@/i18n/metadata";
import { projectsPage as t } from "@/i18n/pages/fr";

export const metadata = pageMetadata({ key: "projects", lang: "fr", ...t.meta });

export default function ProjectsPage() {
  return <ProjectsView lang="fr" t={t} />;
}
