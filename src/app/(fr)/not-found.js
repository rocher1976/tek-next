import Link from "next/link";

export const metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <h1 className="page-title" id="page-title">
            PAGE INTROUVABLE
          </h1>
        </div>
      </section>

      <section className="not-found-section">
        <div className="container">
          <p className="not-found-text">
            Erreur 404 : la page que vous cherchez n&apos;existe pas ou a été
            déplacée.
          </p>
          <div className="not-found-actions">
            <Link href="/" className="service-button">
              Retour à l&apos;accueil
            </Link>
            <a href="/contact" className="service-button">
              Nous contacter
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
