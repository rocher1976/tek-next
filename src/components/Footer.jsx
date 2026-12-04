import { ui } from "@/i18n/ui";
import { path } from "@/i18n/routes";

export default function Footer({ lang = "fr" }) {
  const currentYear = new Date().getFullYear();
  const t = ui[lang].footer;

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <address className="footer-contact">
          <span>Tek Communication Sarl</span>
          <span>{t.address}</span>
          <a href="mailto:info@tekcommunication.com">info@tekcommunication.com</a>
        </address>
        <nav className="footer-links" aria-label={t.linksLabel}>
          <a href={path("contact", lang)}>{t.contact}</a>
          <a href={path("legal", lang)}>{t.legal}</a>
        </nav>
        <p className="copyright">
          © <span className="copyright-year">{currentYear}</span> Tek
          Communication Sarl. {t.rights}
        </p>
      </div>
    </footer>
  );
}
