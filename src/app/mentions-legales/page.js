import { openGraphDefaults } from "@/app/seo";
const heroImage = "/images/library-7408106_1280.jpg";

const description =
  "Mentions légales et politique de confidentialité du site Tek Communication.";

export const metadata = {
  title: "Mentions légales et confidentialité",
  description,
  alternates: { canonical: "/mentions-legales" },
  openGraph: {
    ...openGraphDefaults,
    title: "Mentions légales et confidentialité | Tek Communication",
    description,
    url: "/mentions-legales",
  },
};

// À mettre à jour quand le contenu de cette page change.
const lastUpdated = "4 décembre 2026";

export default function LegalPage() {
  return (
    <main id="main-content">
      <section
        className="page-hero"
        aria-labelledby="page-title"
        style={{ backgroundImage: `url('${heroImage}')` }}
      >
        <div className="container">
          <h1 className="page-title" id="page-title">
            MENTIONS LÉGALES
          </h1>
        </div>
      </section>

      <section className="legal-section">
        <div className="container legal-content">
          <p className="legal-updated">Dernière mise à jour : {lastUpdated}</p>

          <h2>Éditeur du site</h2>
          <p>
            Le site tekcommunication.com est édité par{" "}
            <strong>Tek Communication Sarl</strong>, société à responsabilité
            limitée de droit congolais.
          </p>
          <ul>
            <li>Siège social : 64 AV Méthodiste, Lubumbashi, Haut-Katanga, République Démocratique du Congo</li>
            <li>RCCM : CD/LSH/RCCM/24-B-00471</li>
            <li>Numéro ARSP : 4629324964</li>
            <li>Numéro TVA : A2405018G</li>
            <li>
              Email :{" "}
              <a href="mailto:info@tekcommunication.com">
                info@tekcommunication.com
              </a>
            </li>
            <li>Directeur de la publication : Rocky Kabeya</li>
          </ul>

          <h2>Hébergement</h2>
          <p>
            Le site est hébergé par Netlify, Inc., San Francisco (Californie),
            États-Unis, <a href="https://www.netlify.com">www.netlify.com</a>.
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, le logo et la présentation de ce site sont la propriété
            de Tek Communication Sarl. Toute reproduction, même partielle, sans
            autorisation écrite préalable est interdite. Les photographies
            proviennent des banques d&apos;images Pixabay et Unsplash et sont
            utilisées conformément à leurs licences.
          </p>

          <h2 id="confidentialite">Politique de confidentialité</h2>
          <p>
            Tek Communication respecte votre vie privée. Cette section explique
            quelles données nous recueillons sur ce site et ce que nous en
            faisons.
          </p>

          <h3>Données recueillies</h3>
          <p>
            Nous ne recueillons des données personnelles que lorsque vous nous
            écrivez via le formulaire de contact : votre nom, votre adresse
            email, le nom de votre entreprise et le service concerné (si vous
            les indiquez) ainsi que votre message.
          </p>

          <h3>Utilisation des données</h3>
          <p>
            Ces données servent uniquement à répondre à votre demande et à
            assurer le suivi de nos échanges. Elles ne sont ni vendues, ni
            louées, ni utilisées à des fins publicitaires.
          </p>

          <h3>Destinataires</h3>
          <p>
            Votre message nous est transmis par email via notre fournisseur de
            messagerie. Seule l&apos;équipe de Tek Communication y a accès. Le
            site est hébergé par Netlify, dont les serveurs peuvent se trouver
            hors de la République Démocratique du Congo.
          </p>

          <h3>Durée de conservation</h3>
          <p>
            Nous conservons vos messages le temps nécessaire au traitement de
            votre demande, et au plus trois ans après notre dernier échange.
          </p>

          <h3>Vos droits</h3>
          <p>
            Vous pouvez à tout moment demander à consulter, corriger ou
            supprimer les données vous concernant en écrivant à{" "}
            <a href="mailto:info@tekcommunication.com">
              info@tekcommunication.com
            </a>
            . Nous vous répondrons dans les meilleurs délais.
          </p>

          <h3>Statistiques de visite et cookies</h3>
          <p>
            Pour savoir combien de personnes visitent le site et quelles pages
            les intéressent, nous utilisons Cloudflare Web Analytics. Cet outil
            ne dépose aucun cookie et ne permet pas de vous identifier : il
            mesure seulement des données anonymes (pages vues, pays, type
            d&apos;appareil). Ce site n&apos;utilise pas de cookies publicitaires
            ni de cookies de suivi. Aucun bandeau de consentement n&apos;est donc
            nécessaire.
          </p>
        </div>
      </section>
    </main>
  );
}
