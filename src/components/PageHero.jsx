import Link from "next/link";
import { ui } from "@/i18n/ui";
import { path } from "@/i18n/routes";

// Hero band at the top of every inner page: breadcrumb, title and the
// page's tagline over a darkened photo (the photo drifts slowly on scroll).
// `trail` adds intermediate breadcrumb links ([{ href, label }]); `children`
// is shown under the subtitle.
export default function PageHero({
  lang,
  title,
  subtitle,
  image,
  variant,
  trail = [],
  children,
}) {
  const t = ui[lang];
  return (
    <section
      className={`page-hero${variant ? ` page-hero-${variant}` : ""}`}
      aria-labelledby="page-title"
    >
      {image ? (
        <div
          className="hero-media"
          aria-hidden="true"
          style={{ backgroundImage: `url('${image}')` }}
        />
      ) : null}
      <div className="container page-hero-inner">
        <nav className="breadcrumb" aria-label={t.breadcrumbLabel}>
          <Link href={path("home", lang)}>{t.nav.home}</Link>
          <span aria-hidden="true">/</span>
          {trail.map(({ href, label }) => (
            <span key={href} className="breadcrumb-step">
              <Link href={href}>{label}</Link>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span aria-current="page">{title}</span>
        </nav>
        <h1 className="page-title" id="page-title">
          {title}
        </h1>
        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
