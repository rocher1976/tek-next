import TekMark from "@/components/TekMark";
import Link from "next/link";
import { ui } from "@/i18n/ui";
import { path } from "@/i18n/routes";

const navKeys = ["home", "about", "team", "services", "projects", "contact"];

export default function Footer({ lang = "fr" }) {
  const currentYear = new Date().getFullYear();
  const t = ui[lang].footer;
  const nav = ui[lang].nav;

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link
              href={path("home", lang)}
              className="footer-logo"
              aria-label={ui[lang].logoLabel}
            >
              <TekMark className="footer-mark" id="tek-footer" />
              <span>Communication</span>
            </Link>
            <p className="footer-blurb">{t.blurb}</p>
          </div>

          <nav className="footer-col" aria-label={t.navTitle}>
            <h2 className="footer-heading">{t.navTitle}</h2>
            <ul>
              {navKeys.map((key) => (
                <li key={key}>
                  <Link href={path(key, lang)}>{nav[key]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-heading">{t.contactTitle}</h2>
            <address className="footer-contact">
              <span>Tek Communication Sarl</span>
              <span>{t.address}</span>
              <span>{t.sister}</span>
              <a href="mailto:info@tekcommunication.com">
                info@tekcommunication.com
              </a>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © <span className="copyright-year">{currentYear}</span> Tek
            Communication Sarl. {t.rights}
          </p>
          <nav className="footer-links" aria-label={t.linksLabel}>
            <Link href={path("contact", lang)}>{t.contact}</Link>
            <Link href={path("legal", lang)}>{t.legal}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
