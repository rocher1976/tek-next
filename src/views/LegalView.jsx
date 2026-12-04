const heroImage = "/images/library-7408106_1280.jpg";

export default function LegalView({ t }) {
  return (
    <main id="main-content">
      <section
        className="page-hero"
        aria-labelledby="page-title"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="container">
          <h1 className="page-title" id="page-title">
            {t.pageTitle}
          </h1>
        </div>
      </section>

      <section className="legal-section">
        <div className="container legal-content">
          <p className="legal-updated">{t.updated}</p>
          {t.body}
        </div>
      </section>
    </main>
  );
}
