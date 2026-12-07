import SiteShell from "@/components/SiteShell";
import NotFoundView from "@/views/NotFoundView";
import { notFound as fr } from "@/i18n/pages/fr";
import { notFound as en } from "@/i18n/pages/en";
import { path } from "@/i18n/routes";

// 404 page for any address with no page, in French and English
// (it is the same page for both languages).
export const metadata = {
  title: `${fr.meta.title} / ${en.meta.title} | Tek Communication`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <SiteShell lang="fr">
      <NotFoundView lang="fr" t={fr} />
      <section className="not-found-section" lang="en">
        <div className="container">
          <p className="not-found-text">{en.text}</p>
          <div className="not-found-actions">
            <a href={path("home", "en")} className="btn btn-primary">
              {en.home}
            </a>
            <a href={path("contact", "en")} className="btn btn-outline">
              {en.contact}
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
