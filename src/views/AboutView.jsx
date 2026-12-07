import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

const heroImage = "/images/excavator-5069835_1280.jpg";
const subcontractingImage = "/images/excavator-7703097_1280.jpg";
const expertiseImage = "/images/peggy-anke-MPnn435Dr9w-unsplash.jpg";

export default function AboutView({ lang, t }) {
  return (
    <main id="main-content">
      <PageHero
        lang={lang}
        title={t.pageTitle}
        subtitle={t.tagline}
        image={heroImage}
      />

      <section className="services-detail-section" id="identity">
        <div className="container">
          <div className="service-detail">
            <figure className="service-detail-image service-detail-logo">
              <img src="/images/tek-logo.svg" alt={t.logoAlt} loading="lazy" />
            </figure>
            <div className="service-detail-content">
              <h2 id="identity-heading" className="service-detail-title">
                {t.identity.title}
              </h2>
              {t.identity.paragraphs.map((text) => (
                <p className="service-detail-description" key={text}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="services-detail-section alternate"
        id="sous-traitance"
      >
        <div className="container">
          <div className="service-detail">
            <div className="service-detail-content">
              <h2 className="service-detail-title">{t.subcontracting.title}</h2>
              <p className="service-detail-description">
                {t.subcontracting.text}
              </p>
            </div>
            <figure className="service-detail-image">
              <img
                src={subcontractingImage}
                alt={t.subcontracting.alt}
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="services-detail-section" id="expertise">
        <div className="container">
          <div className="service-detail">
            <figure className="service-detail-image">
              <img src={expertiseImage} alt={t.expertise.alt} loading="lazy" />
            </figure>
            <div className="service-detail-content">
              <h2 className="service-detail-title">{t.expertise.title}</h2>
              <p className="service-detail-description">{t.expertise.text}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner lang={lang} title={t.banner} button={t.bannerButton} />
    </main>
  );
}
