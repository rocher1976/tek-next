import { notFound } from "next/navigation";
import ProjectDetailView from "@/views/ProjectDetailView";
import { projects, getProject } from "@/data/projects";
import { projectsPage as t } from "@/i18n/pages/fr";
import { openGraphByLang } from "@/app/seo";
import { projectPath } from "@/i18n/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const c = project.fr;
  return {
    title: c.name,
    description: c.summary,
    alternates: {
      canonical: projectPath(slug, "fr"),
      languages: {
        fr: projectPath(slug, "fr"),
        en: projectPath(slug, "en"),
        "x-default": projectPath(slug, "fr"),
      },
    },
    openGraph: {
      ...openGraphByLang.fr,
      title: `${c.name} | Tek Communication`,
      description: c.summary,
      url: projectPath(slug, "fr"),
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetailView lang="fr" t={t} project={project} />;
}
