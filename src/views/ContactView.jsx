import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";

const heroImage = "/images/contact-us-2993000_1280.jpg";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

const icons = {
  pin: (
    <svg {...iconProps}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  mail: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  ),
  clock: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  doc: (
    <svg {...iconProps}>
      <path d="M7 3h7l5 5v13H7z" />
      <path d="M14 3v5h5M10 13h6M10 17h6" />
    </svg>
  ),
};

function InfoItem({ icon, title, children, as: Tag = "div" }) {
  return (
    <Tag className="contact-info-item">
      <span className="contact-info-icon">{icons[icon]}</span>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
    </Tag>
  );
}

export default function ContactView({ lang, t }) {
  return (
    <main id="main-content">
      <PageHero
        lang={lang}
        title={t.pageTitle}
        subtitle={t.tagline}
        image={heroImage}
      />

      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-wrapper">
              <h2 id="contact-heading" className="panel-title">
                {t.formHeading}
              </h2>
              <ContactForm lang={lang} />
            </div>

            <div className="contact-info-wrapper">
              <h2 className="panel-title">{t.infoHeading}</h2>
              <div className="contact-info">
                <InfoItem icon="pin" title={t.addressTitle} as="address">
                  <p>64 AV Méthodiste, Lubumbashi, Haut-Katanga</p>
                  <p>{t.country}</p>
                </InfoItem>

                <InfoItem icon="mail" title="Email">
                  <p>
                    <a href="mailto:info@tekcommunication.com">
                      info@tekcommunication.com
                    </a>
                  </p>
                </InfoItem>

                <InfoItem icon="clock" title={t.hoursTitle}>
                  <p>
                    {t.hours[0]}
                    <br />
                    {t.hours[1]}
                    <br />
                    {t.hours[2]}
                  </p>
                </InfoItem>

                <InfoItem icon="doc" title={t.documentsTitle}>
                  <dl className="contact-docs">
                    {t.documents.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label.replace(/\s*:\s*$/, "")}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </InfoItem>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
