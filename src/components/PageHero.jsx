import Link from "next/link";
import { ui } from "@/i18n/ui";
import { path } from "@/i18n/routes";

// Hero band at the top of every inner page: breadcrumb, title and the
// page's tagline over a darkened photo (the photo drifts slowly on scroll).
// `trail` adds intermediate breadcrumb links ([{ href, label }]); `children`
// is shown under the subtitle. `logo` ({ src, mobileSrc }) shows a logo in
// place of the title text; the title stays as the image's alternative text.
export default function PageHero({
  lang,
  title,
  subtitle,
  image,
  variant,
  trail = [],
  logo,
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
        {logo ? (
          <h1 className="page-title page-title-logo" id="page-title">
            <picture>
              {logo.mobileSrc ? (
                <source media="(max-width: 560px)" srcSet={logo.mobileSrc} />
              ) : null}
              <img src={logo.src} alt={title} />
            </picture>
          </h1>
        ) : (
          <h1 className="page-title" id="page-title">
            {title}
          </h1>
        )}
        {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
