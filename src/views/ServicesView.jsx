import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

const heroImage = "/images/business-handshake-7768170_1280.jpg";

function ServiceText({ id, title, description, items, index }) {
  return (
    <div className="service-detail-content">
      <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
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
    <main id="main-content">
      <PageHero
        lang={lang}
        title={t.pageTitle}
        subtitle={t.tagline}
        image={heroImage}
      />

      <section className="section intro-section">
        <div className="container">
          <p className="intro-statement">{t.intro}</p>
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
                    <ServiceText {...section} index={index} />
                    {figure}
                  </>
                ) : (
                  <>
                    {figure}
                    <ServiceText {...section} index={index} />
                  </>
                )}
              </div>
            </div>
          </article>
        );
      })}

      <CtaBanner lang={lang} title={t.banner} button={t.bannerButton} />
    </main>
  );
}
