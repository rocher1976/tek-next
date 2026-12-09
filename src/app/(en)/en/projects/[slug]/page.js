import { notFound } from "next/navigation";
import ProjectDetailView from "@/views/ProjectDetailView";
import { projects, getProject } from "@/data/projects";
import { projectsPage as t } from "@/i18n/pages/en";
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
  const c = project.en;
  return {
    title: c.name,
    description: c.summary,
    alternates: {
      canonical: projectPath(slug, "en"),
      languages: {
        fr: projectPath(slug, "fr"),
        en: projectPath(slug, "en"),
        "x-default": projectPath(slug, "fr"),
      },
    },
    openGraph: {
      ...openGraphByLang.en,
      title: `${c.name} | Tek Communication`,
      description: c.summary,
      url: projectPath(slug, "en"),
      images: [project.cover],
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectDetailView lang="en" t={t} project={project} />;
}
