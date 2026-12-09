import ProjectsView from "@/views/ProjectsView";
import { pageMetadata } from "@/i18n/metadata";
import { projectsPage as t } from "@/i18n/pages/en";

export const metadata = pageMetadata({ key: "projects", lang: "en", ...t.meta });

export default function ProjectsPage() {
  return <ProjectsView lang="en" t={t} />;
}
