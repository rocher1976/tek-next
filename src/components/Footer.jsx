export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <p className="copyright">
          © <span className="copyright-year">{currentYear}</span> Tek
          Communication Sarl. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
