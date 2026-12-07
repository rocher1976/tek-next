import { path } from "@/i18n/routes";
import { ArrowIcon } from "@/components/CtaBanner";

export default function HomeView({ lang, t }) {
  return (
    <main id="main-content">
      <section className="hero hero-mining" aria-labelledby="hero-title">
        <div
          className="hero-media"
          aria-hidden="true"
          style={{ backgroundImage: "url('/images/dragline-195440_1280.jpg')" }}
        />
        <div className="container hero-inner">
          <p className="eyebrow eyebrow-light">{t.hero.eyebrow}</p>
          <h1 className="hero-title" id="hero-title">
            {t.tagline}
          </h1>
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <a href={path("services", lang)} className="btn btn-primary">
              {t.hero.primary}
              <ArrowIcon />
            </a>
            <a href={path("contact", lang)} className="btn btn-ghost-light">
              {t.hero.secondary}
            </a>
          </div>
        </div>
        <div className="container hero-facts-wrap">
          <dl className="hero-facts">
            {t.facts.map(({ label, value }) => (
              <div className="hero-fact" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section intro-section" aria-labelledby="intro-heading">
        <div className="container intro-grid">
          <div className="intro-heading">
            <p className="eyebrow">{t.introEyebrow}</p>
            <h2 className="section-title" id="intro-heading">
              {t.introTitle}
            </h2>
          </div>
          <div className="intro-body">
            {t.intro.map((text) => (
              <p className="lead-text" key={text}>
                {text}
              </p>
            ))}
            <a href={path("about", lang)} className="text-link">
              {t.learnMore}
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section
        className="section section-alt"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">{t.servicesEyebrow}</p>
            <h2 className="section-title" id="services-heading">
              {t.servicesTitle}
            </h2>
          </div>
          <ul className="services-grid">
            {t.services.map((service, index) => (
              <li className="service-card" key={service.anchor}>
                <figure className="service-image">
                  <img src={service.image} alt={service.alt} loading="lazy" />
                </figure>
                <div className="service-card-body">
                  <span className="service-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <a
                    href={`${path("services", lang)}#${service.anchor}`}
                    className="text-link stretched-link"
                  >
                    {t.cardButton}
                    <span className="visually-hidden">: {service.title}</span>
                    <ArrowIcon />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-cta" aria-labelledby="home-cta-title">
        <div
          className="hero-media home-cta-media"
          aria-hidden="true"
          style={{
            backgroundImage: "url('/images/peggy-anke-MPnn435Dr9w-unsplash.jpg')",
          }}
        />
        <div className="container home-cta-inner">
          <p className="eyebrow eyebrow-light">{t.ctaEyebrow}</p>
          <h2 className="home-cta-title" id="home-cta-title">
            {t.cta}
          </h2>
          <p className="home-cta-text">{t.ctaText}</p>
          <a href={path("contact", lang)} className="btn btn-light">
            {t.ctaButton}
            <ArrowIcon />
          </a>
        </div>
      </section>
    </main>
  );
}
