import Link from "next/link";
import PageHero from "@/components/PageHero";
import { path } from "@/i18n/routes";

export default function NotFoundView({ lang, t }) {
  return (
    <main id="main-content">
      <PageHero lang={lang} title={t.pageTitle} />

      <section className="not-found-section">
        <div className="container">
          <p className="not-found-text">{t.text}</p>
          <div className="not-found-actions">
            <Link href={path("home", lang)} className="btn btn-primary">
              {t.home}
            </Link>
            <a href={path("contact", lang)} className="btn btn-outline">
              {t.contact}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
