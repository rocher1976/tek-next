// TEMPORARY preview page: the three candidate photos for the home page
// "Numérisation" card, shown in the real card style so they can be compared.
// Delete this folder once a photo is chosen. Not linked anywhere, not indexed.

export const metadata = {
  title: "Aperçu : photo Numérisation",
  robots: { index: false, follow: false },
};

const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1280&q=80`;

const options = [
  {
    label: "Option 1 : fibre optique bleue (abstrait)",
    image: u("1606778303039-9fc1488b1d8a"),
    credit: "Compare Fibre",
    page: "https://unsplash.com/photos/9HGPvHThNME",
  },
  {
    label: "Option 2 : équipe tech à Lagos",
    image: u("1531482615713-2afd69097998"),
    credit: "X (@disruptxn)",
    page: "https://unsplash.com/photos/IgUR1iX0mqM",
  },
  {
    label: "Option 3 : professionnel devant son ordinateur",
    image: u("1711411915583-d6d1d9439047"),
    credit: "Gloire Bingana",
    page: "https://unsplash.com/photos/x3o9Fj1B2AU",
  },
];

export default function PhotoPreview() {
  return (
    <main id="main-content">
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Aperçu</p>
            <h1 className="section-title">Photo de la carte « Numérisation »</h1>
            <p className="lead-text">
              Trois photos gratuites (licence Unsplash) à comparer. La page
              d&apos;accueil de cet aperçu utilise l&apos;option 1.
            </p>
          </div>
          <ul className="services-grid">
            {options.map((o, i) => (
              <li className="service-card" key={o.image}>
                <figure className="service-image">
                  <img src={o.image} alt={o.label} />
                </figure>
                <div className="service-card-body">
                  <span className="service-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="service-title">{o.label}</h2>
                  <p className="service-description">
                    Solutions numériques taillées sur mesure pour répondre aux
                    besoins spécifiques de nos clients et améliorer leurs
                    services.
                  </p>
                  <a href={o.page} className="text-link" target="_blank" rel="noopener">
                    Photo : {o.credit} (Unsplash)
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
