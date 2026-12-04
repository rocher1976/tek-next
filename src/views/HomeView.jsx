import { path } from "@/i18n/routes";

export default function HomeView({ lang, t }) {
  return (
    <>
      <main id="main-content">
        <section
          className="hero-section hero-mining"
          aria-labelledby="hero-title"
        >
          <div className="hero-overlay">
            <h1 className="hero-title" id="hero-title">
              TEK COMMUNICATION
            </h1>
            <div className="hero-underline" aria-hidden="true" />
          </div>
        </section>

        <section className="tagline-section">
          <h2 className="tagline">{t.tagline}</h2>
        </section>

        <section
          className="about-intro-section"
          aria-labelledby="about-heading"
        >
          <div className="about-content">
            <p className="about-text">
              {t.intro[0]}
              <br />
              {t.intro[1]}
            </p>
            <a href={path("about", lang)} className="service-button">
              {t.learnMore}
            </a>
          </div>
        </section>

        <section
          className="services-section gallery-section"
          aria-labelledby="services-heading"
        >
          <div className="container">
            <div className="services-grid" role="list">
              {t.services.map((service) => (
                <article className="service-card" role="listitem" key={service.anchor}>
                  <figure className="service-image">
                    <img src={service.image} alt={service.alt} loading="lazy" />
                  </figure>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <a
                    href={`${path("services", lang)}#${service.anchor}`}
                    className="service-button"
                  >
                    {t.cardButton}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="office-section">
          <div className="container">
            <figure>
              <img
                src="/images/boardroom-table-5585970_1280.jpg"
                alt={t.officeAlt}
                className="office-image"
                loading="lazy"
              />
              <a href={path("contact", lang)} className="cta-button">
                {t.cta}
              </a>
            </figure>
          </div>
        </section>
      </main>
    </>
  );
}
