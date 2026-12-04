import Link from "next/link";
import { path } from "@/i18n/routes";

export default function NotFoundView({ lang, t }) {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <h1 className="page-title" id="page-title">
            {t.pageTitle}
          </h1>
        </div>
      </section>

      <section className="not-found-section">
        <div className="container">
          <p className="not-found-text">{t.text}</p>
          <div className="not-found-actions">
            <Link href={path("home", lang)} className="service-button">
              {t.home}
            </Link>
            <a href={path("contact", lang)} className="service-button">
              {t.contact}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
