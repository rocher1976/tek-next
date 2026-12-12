"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { projectPath } from "@/i18n/routes";
import { projectsPage as fr } from "@/i18n/pages/fr";
import { projectsPage as en } from "@/i18n/pages/en";
import { ArrowIcon } from "@/components/CtaBanner";

const texts = { fr, en };
const STATUSES = ["live", "completed", "in-progress", "upcoming"];
const SECTORS = ["education", "mining", "energy", "technology"];

export function StatusBadge({ status, label, className = "" }) {
  return (
    <span className={`status-badge status-${status} ${className}`.trim()}>
      <span className="status-dot" aria-hidden="true" />
      {label}
    </span>
  );
}

function FilterGroup({ legend, options, value, onChange, allLabel, labels }) {
  return (
    <fieldset className="filter-group">
      <legend className="filter-legend">{legend}</legend>
      <div className="filter-chips">
        {["", ...options].map((opt) => (
          <button
            key={opt || "all"}
            type="button"
            className={`filter-chip${value === opt ? " is-active" : ""}`}
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
          >
            {opt ? labels[opt] : allLabel}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ProjectsGrid({ lang, projects }) {
  const t = texts[lang];
  const [status, setStatus] = useState("");
  const [sector, setSector] = useState("");

  // Only offer filter values that at least one project uses.
  const statuses = STATUSES.filter((v) => projects.some((p) => p.status === v));
  const sectors = SECTORS.filter((v) => projects.some((p) => p.sector === v));

  const visible = useMemo(
    () =>
      projects.filter(
        (p) => (!status || p.status === status) && (!sector || p.sector === sector)
      ),
    [projects, status, sector]
  );

  return (
    <>
      <div className="projects-toolbar" role="group" aria-label={t.filters.label}>
        <FilterGroup
          legend={t.filters.status}
          options={statuses}
          value={status}
          onChange={setStatus}
          allLabel={t.filters.all}
          labels={t.status}
        />
        <FilterGroup
          legend={t.filters.sector}
          options={sectors}
          value={sector}
          onChange={setSector}
          allLabel={t.filters.all}
          labels={t.sector}
        />
        <p className="projects-count" aria-live="polite">
          {t.filters.count(visible.length)}
        </p>
      </div>

      {visible.length ? (
        <ul className="projects-grid">
          {visible.map((p) => {
            const c = p[lang];
            return (
              <li key={p.slug} className="project-card">
                <figure className="project-card-media">
                  <img
                    src={p.cover}
                    alt=""
                    width="1280"
                    height="853"
                    loading="lazy"
                    decoding="async"
                  />
                  <StatusBadge
                    status={p.status}
                    label={t.status[p.status]}
                    className="project-card-badge"
                  />
                </figure>
                <div className="project-card-body">
                  <p className="project-card-meta">
                    {t.sector[p.sector]} · {c.location}
                  </p>
                  <h2 className={`project-card-title${p.logo ? " has-mark" : ""}`}>
                    {p.logo ? (
                      <img
                        src={p.logo.mark}
                        alt=""
                        width="40"
                        height="40"
                        className="project-card-mark"
                      />
                    ) : null}
                    <Link
                      href={projectPath(p.slug, lang)}
                      className="stretched-link"
                    >
                      {c.name}
                    </Link>
                  </h2>
                  <p className="project-card-client">{c.client}</p>
                  <p className="project-card-summary">{c.summary}</p>
                  <span className="text-link project-card-more" aria-hidden="true">
                    {t.viewProject}
                    <ArrowIcon />
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="projects-empty">
          <p>{t.filters.empty}</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setStatus("");
              setSector("");
            }}
          >
            {t.filters.reset}
          </button>
        </div>
      )}
    </>
  );
}
