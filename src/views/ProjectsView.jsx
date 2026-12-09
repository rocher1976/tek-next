import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/data/projects";

const heroImage = "/images/mining-equipments-440743_1280.jpg";

export function PreviewNote({ text }) {
  return (
    <p className="preview-note" role="note">
      {text}
    </p>
  );
}

export default function ProjectsView({ lang, t }) {
  return (
    <main id="main-content">
      <PageHero
        lang={lang}
        title={t.pageTitle}
        subtitle={t.tagline}
        image={heroImage}
      />

      <section className="section projects-section">
        <div className="container">
          <PreviewNote text={t.previewNote} />
          <ProjectsGrid lang={lang} projects={projects} />
        </div>
      </section>

      <CtaBanner
        lang={lang}
        title={t.banner}
        text={t.bannerText}
        button={t.bannerButton}
      />
    </main>
  );
}
