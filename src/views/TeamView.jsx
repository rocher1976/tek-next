import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";

const heroImage = "/images/boardroom-table-5585970_1280.jpg";

function PersonCard({ person, alt, headingLevel: Heading = "h3" }) {
  return (
    <article className="team-card">
      <figure className="team-card-photo">
        <img
          src={person.photo}
          alt={alt}
          width="640"
          height="800"
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="team-card-body">
        <Heading className="team-card-name">{person.name}</Heading>
        <p className="team-card-role">
          {person.role}
          {person.location ? (
            <span className="team-card-location"> · {person.location}</span>
          ) : null}
        </p>
        {person.bio.map((text) => (
          <p className="team-card-bio" key={text}>
            {text}
          </p>
        ))}
      </div>
    </article>
  );
}

export default function TeamView({ lang, t, members, partners }) {
  return (
    <main id="main-content">
      <PageHero
        lang={lang}
        title={t.pageTitle}
        subtitle={t.tagline}
        image={heroImage}
      />

      <section className="team-section" aria-labelledby="leadership-heading">
        <div className="container">
          <h2 className="section-title section-title-center" id="leadership-heading">
            {t.leadership.title}
          </h2>
          <p className="team-intro">{t.leadership.intro}</p>
          <div className="team-grid">
            {members.map((person) => (
              <PersonCard
                key={person.name}
                person={person}
                alt={t.photoAlt(person.name)}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="team-section alternate"
        id="partenaires"
        aria-labelledby="partners-heading"
      >
        <div className="container">
          <h2 className="section-title section-title-center" id="partners-heading">
            {t.partners.title}
          </h2>
          <p className="team-intro">{t.partners.intro}</p>
          <div className="team-grid">
            {partners.map((person) => (
              <PersonCard
                key={person.name}
                person={person}
                alt={t.photoAlt(person.name)}
              />
            ))}
          </div>
          <p className="team-regions">{t.partners.regions}</p>
          <blockquote className="team-quote">
            <p>{t.quote}</p>
          </blockquote>
        </div>
      </section>

      <CtaBanner lang={lang} title={t.banner} button={t.bannerButton} />
    </main>
  );
}
