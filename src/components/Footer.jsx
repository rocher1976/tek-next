export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <address className="footer-contact">
          <span>Tek Communication Sarl</span>
          <span>64 AV Méthodiste, Lubumbashi, Haut-Katanga, RDC</span>
          <a href="mailto:info@tekcommunication.com">info@tekcommunication.com</a>
        </address>
        <nav className="footer-links" aria-label="Liens du pied de page">
          <a href="/contact">Contact</a>
          <a href="/mentions-legales">Mentions légales et confidentialité</a>
        </nav>
        <p className="copyright">
          © <span className="copyright-year">{currentYear}</span> Tek
          Communication Sarl. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
