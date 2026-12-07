import PageHero from "@/components/PageHero";

const heroImage = "/images/library-7408106_1280.jpg";

export default function LegalView({ lang, t }) {
  return (
    <main id="main-content">
      <PageHero lang={lang} title={t.pageTitle} image={heroImage} />

      <section className="legal-section">
        <div className="container legal-content">
          <p className="legal-updated">{t.updated}</p>
          {t.body}
        </div>
      </section>
    </main>
  );
}
