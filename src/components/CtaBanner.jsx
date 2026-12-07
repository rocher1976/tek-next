import { path } from "@/i18n/routes";

// Closing call to action shared by the inner pages.
export default function CtaBanner({ lang, title, button, text }) {
  return (
    <section className="cta-banner">
      <div className="container cta-banner-inner">
        <h2 className="cta-banner-title">{title}</h2>
        {text ? <p className="cta-banner-text">{text}</p> : null}
        <a href={path("contact", lang)} className="btn btn-light">
          {button}
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

export function ArrowIcon() {
  return (
    <svg
      className="btn-arrow"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
