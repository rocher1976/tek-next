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
  {
    label: "Option 4 : main sur interface numérique",
    image: "https://cdn.pixabay.com/photo/2019/12/02/10/34/digitization-4667376_1280.jpg",
    credit: "geralt",
    source: "Pixabay",
    page: "https://pixabay.com/photos/digitization-transformation-hand-4667376/",
  },
  {
    label: "Option 5 : transformation numérique (engrenages, tablette)",
    image: "https://cdn.pixabay.com/photo/2018/10/14/17/13/transformation-3746922_1280.jpg",
    credit: "geralt",
    source: "Pixabay",
    page: "https://pixabay.com/photos/transformation-digital-visualization-3746922/",
  },
  {
    label: "Option 6 : ordinateur portable et code, tons bleus",
    image: "https://cdn.pixabay.com/photo/2020/01/26/20/14/computer-4795762_1280.jpg",
    credit: "yeiferr",
    source: "Pixabay",
    page: "https://pixabay.com/photos/computer-laptop-tech-blue-computer-4795762/",
  },
  {
    label: "Option 7 : équipe au bureau avec ordinateurs",
    image: "https://cdn.pixabay.com/photo/2020/07/08/04/12/work-5382501_1280.jpg",
    credit: "RonaldCandonga",
    source: "Pixabay",
    page: "https://pixabay.com/photos/job-office-team-business-internet-5382501/",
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
              Photos gratuites à comparer : options 1 à 3 sur Unsplash, 4 à 7 sur Pixabay. La page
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
                    Photo : {o.credit} ({o.source || "Unsplash"})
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
