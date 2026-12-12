import Link from "next/link";
import PageHero from "@/components/PageHero";
import CtaBanner, { ArrowIcon } from "@/components/CtaBanner";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectStory, { StoryCta } from "@/components/ProjectStory";
import { StatusBadge } from "@/components/ProjectsGrid";
import { PreviewNote } from "@/views/ProjectsView";
import { neighbours } from "@/data/projects";
import { path, projectPath } from "@/i18n/routes";

function dateRange(project, t) {
  if (!project.start) return null;
  const start = t.monthYear(project.start);
  if (project.status === "upcoming") return `${t.facts.from} ${start}`;
  if (!project.end) return `${start} – ${t.facts.ongoing}`;
  return `${start} – ${t.monthYear(project.end)}`;
}

function Results({ results, lang, t }) {
  if (!results) return null;
  if (results.type === "metrics") {
    return (
      <section className="section section-alt" aria-labelledby="results-title">
        <div className="container">
          <h2 className="section-title" id="results-title">
            {t.results.metrics}
          </h2>
          <dl className="project-metrics">
            {results.items.map((m) => (
              <div key={m.value} className="project-metric">
                <dt>{m.label[lang]}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }
  return (
    <section className="section section-alt" aria-labelledby="results-title">
      <div className="container">
        <p className="eyebrow">{t.results.progress}</p>
        <h2 className="section-title" id="results-title">
          {t.results.percent(results.percent)}
        </h2>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={results.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.results.progress}
        >
          <span style={{ width: `${results.percent}%` }} />
        </div>
        <ol className="milestones">
          {results.milestones.map((m) => (
            <li key={m.label.en} className={m.done ? "is-done" : undefined}>
              <span className="milestone-dot" aria-hidden="true" />
              {m.label[lang]}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function ProjectDetailView({ lang, t, project }) {
  const c = project[lang];
  const { prev, next } = neighbours(project.slug);
  const dates = dateRange(project, t);
  const facts = c.facts || [
    { label: t.facts.client, value: c.client },
    { label: t.facts.location, value: c.location },
    ...(dates ? [{ label: t.facts.dates, value: dates }] : []),
    { label: t.facts.services, value: c.services.join(" · ") },
  ];

  return (
    <main id="main-content">
      <PageHero
        lang={lang}
        title={c.name}
        subtitle={c.tagline || c.summary}
        image={project.cover}
        variant={c.story ? "project page-hero-story" : "project"}
        trail={[{ href: path("projects", lang), label: t.pageTitle }]}
        logo={
          project.logo
            ? { src: project.logo.hero[lang], mobileSrc: project.logo.heroMobile?.[lang] }
            : undefined
        }
      >
        <div className="project-hero-tags">
          <StatusBadge status={project.status} label={t.status[project.status]} />
          <span className="project-hero-sector">
            {c.pillars ? c.pillars.join(" · ") : t.sector[project.sector]}
          </span>
        </div>
      </PageHero>

      <section className="project-facts-band" aria-label={t.facts.title}>
        <div className="container">
          <dl className="project-facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {c.story ? (
        <>
          <section className="section story-intro">
            <div className="container">
              <p className="story-intro-text">{c.intro}</p>
              {c.introMore ? <p className="story-intro-more">{c.introMore}</p> : null}
            </div>
          </section>
          <ProjectStory project={project} lang={lang} galleryTitle={t.gallery.title} />
          <StoryCta
            cta={c.cta}
            href={project.platformUrl === null ? path("contact", lang) : project.platformUrl}
          />
          {project.credits ? (
            <p className="container story-credits">
              {t.credits}{" "}
              {project.credits.map((cr, i) => (
                <span key={cr.url}>
                  {i ? ", " : ""}
                  <a href={cr.url} target="_blank" rel="noopener">
                    {cr.name}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
        </>
      ) : (
        <>
          <section className="section project-overview" aria-labelledby="overview-title">
            <div className="container">
              <PreviewNote text={t.previewNote} />
              <div className="project-overview-grid">
                <div>
                  <p className="eyebrow">{t.overview.title}</p>
                  <h2 className="section-title" id="overview-title">
                    {c.name}
                  </h2>
                </div>
                <div className="project-overview-body">
                  <h3>{t.overview.context}</h3>
                  <p>{c.context}</p>
                  <h3>{t.overview.goal}</h3>
                  <p>{c.goal}</p>
                  <h3>{t.overview.work}</h3>
                  <ul className="service-detail-list">
                    {c.work.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="section project-gallery-section" aria-labelledby="gallery-title">
            <div className="container">
              <p className="eyebrow">{t.gallery.title}</p>
              <h2 className="section-title visually-hidden" id="gallery-title">
                {t.gallery.title}
              </h2>
              <ProjectGallery lang={lang} images={project.gallery} />
            </div>
          </section>

          <Results results={project.results} lang={lang} t={t} />

          <CtaBanner
            lang={lang}
            title={t.banner}
            text={t.bannerText}
            button={t.bannerButton}
          />
        </>
      )}

      <nav className="project-pager" aria-label={t.backToList}>
        <div className="container project-pager-inner">
          <Link href={projectPath(prev.slug, lang)} className="project-pager-link" rel="prev">
            <span className="project-pager-label">
              <ArrowIcon /> {t.prev}
            </span>
            <span className="project-pager-name">{prev[lang].name}</span>
          </Link>
          <Link href={path("projects", lang)} className="project-pager-all">
            {t.backToList}
          </Link>
          <Link href={projectPath(next.slug, lang)} className="project-pager-link is-next" rel="next">
            <span className="project-pager-label">
              {t.next} <ArrowIcon />
            </span>
            <span className="project-pager-name">{next[lang].name}</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
