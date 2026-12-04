import { path } from "@/i18n/routes";

const heroImage = "/images/business-handshake-7768170_1280.jpg";

function ServiceText({ id, title, description, items }) {
  return (
    <div className="service-detail-content">
      <h2 className="service-detail-title" id={`${id}-title`}>
        {title}
      </h2>
      <p className="service-detail-description">{description}</p>
      <ul className="service-detail-list">
        {items.map((item, itemIndex) => (
          <li key={id + "-item-" + itemIndex}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicesView({ lang, t }) {
  return (
    <>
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

        <section className="tagline-section">
          <h2 className="tagline">{t.tagline}</h2>
        </section>

        <section className="about-intro-section">
          <div className="container">
            <div className="about-content">
              <p className="about-text">{t.intro}</p>
            </div>
          </div>
        </section>

        {t.sections.map((section, index) => {
          const { id, image, alt, reverse } = section;
          const isAlternate = index % 2 === 0;
          const figure = (
            <figure className="service-detail-image">
              <img src={image} alt={alt} loading="lazy" />
            </figure>
          );
          return (
            <article
              className={
                isAlternate
                  ? "services-detail-section alternate"
                  : "services-detail-section"
              }
              id={id}
              aria-labelledby={`${id}-title`}
              key={id}
            >
              <div className="container">
                <div className="service-detail">
                  {reverse ? (
                    <>
                      <ServiceText {...section} />
                      {figure}
                    </>
                  ) : (
                    <>
                      {figure}
                      <ServiceText {...section} />
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        <section className="red-banner">
          <div className="container">
            <h2 className="banner-text">{t.banner}</h2>
            <a
              href={path("contact", lang)}
              className="cta-button"
              style={{ marginTop: "30px", display: "inline-block" }}
            >
              {t.bannerButton}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
