import ContactForm from "@/components/ContactForm";

const heroImage = "/images/contact-us-2993000_1280.jpg";

export default function ContactView({ lang, t }) {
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

        <section className="contact-section" aria-labelledby="contact-heading">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-form-wrapper">
                <h2 id="contact-heading" className="section-heading">
                  {t.formHeading}
                </h2>
                <ContactForm lang={lang} />
              </div>

              <div className="contact-info-wrapper">
                <h2 className="section-heading">{t.infoHeading}</h2>
                <div className="contact-info">
                  <address className="contact-info-item">
                    <h3>📍 {t.addressTitle}</h3>
                    <p>64 AV Méthodiste, Lubumbashi, Haut-Katanga</p>
                    <p>{t.country}</p>
                  </address>

                  <div className="contact-info-item">
                    <h3>✉️ Email</h3>
                    <p>
                      <a href="mailto:info@tekcommunication.com">
                        info@tekcommunication.com
                      </a>
                    </p>
                  </div>

                  <div className="contact-info-item">
                    <h3>🕐 {t.hoursTitle}</h3>
                    <p>
                      {t.hours[0]}
                      <br />
                      {t.hours[1]}
                      <br />
                      {t.hours[2]}
                    </p>
                  </div>

                  <div className="contact-info-item">
                    <h3>📖 {t.documentsTitle}</h3>
                    {t.documents.map(([label, value]) => (
                      <p key={label}>
                        <span>{label}</span> {value}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
