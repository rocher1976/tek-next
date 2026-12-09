"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import TekMark from "@/components/TekMark";
import { ui } from "@/i18n/ui";
import { counterpartPath, path } from "@/i18n/routes";

const navKeys = ["home", "about", "team", "services", "projects", "contact"];

const normalizePath = (path) => {
  if (!path) return "/";
  let normalized = path;
  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }
  normalized = normalized.replace(/index\.html$/i, "");
  if (normalized.length > 1 && normalized.endsWith("/")) {
    normalized = normalized.slice(0, -1);
  }
  return normalized || "/";
};

const Navbar = ({ lang = "fr" }) => {
  const pathname = usePathname();
  const t = ui[lang];
  const otherLang = lang === "fr" ? "en" : "fr";
  const navLinks = navKeys.map((key) => ({
    key,
    href: path(key, lang),
    label: t.nav[key],
  }));
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const currentPath = useMemo(() => normalizePath(pathname), [pathname]);

  useEffect(() => {
    // The frosted background fades in gradually over the first
    // FADE_DISTANCE pixels of scroll (--header-p goes 0 to 1), instead of
    // switching on at once. Text and logo colours swap about a third of the way in, while
    // the background is still light enough for white text.
    const FADE_DISTANCE = 160;
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(Math.max(window.scrollY / FADE_DISTANCE, 0), 1);
      const header = document.getElementById("header");
      if (header) {
        header.style.setProperty("--header-p", progress.toFixed(3));
      }
      setIsScrolled(progress > 0.35);
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMobileNavOpen(false);
      }
      handleScroll();
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [currentPath]);

  // Keep the page behind the open mobile menu from scrolling.
  useEffect(() => {
    document.body.classList.toggle("nav-open", isMobileNavOpen);
    return () => document.body.classList.remove("nav-open");
  }, [isMobileNavOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isMobileNavOpen) {
        setIsMobileNavOpen(false);
      }
      if ((event.altKey || event.metaKey) && event.key.toLowerCase() === "m") {
        const mainContent = document.getElementById("main-content");
        if (mainContent) {
          event.preventDefault();
          mainContent.setAttribute("tabindex", "-1");
          mainContent.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileNavOpen]);

  const toggleMobileNav = () => {
    setIsMobileNavOpen((prev) => !prev);
  };

  return (
    <header
      className={`header${isScrolled ? " scrolled" : ""}${
        isMobileNavOpen ? " menu-open" : ""
      }`}
      id="header"
    >
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link href={path("home", lang)} aria-label={t.logoLabel}>
              <TekMark className="logo-mark" id="tek-header" />
              <span className="logo-text">Communication</span>
            </Link>
          </div>

          <nav
            className={`nav${isMobileNavOpen ? " active" : ""}`}
            id="nav"
            role="navigation"
            aria-label={t.navLabel}
          >
            <ul className="nav-list">
              {navLinks.map(({ key, href, label }) => {
                const normalizedHref = normalizePath(href);
                const isActive =
                  normalizedHref === currentPath ||
                  (key === "projects" && currentPath.startsWith(`${normalizedHref}/`));
                return (
                  <li
                    key={href}
                    className={`nav-item${isActive ? " active" : ""}${
                      key === "contact" ? " nav-item-cta" : ""
                    }`}
                  >
                    <Link
                      href={href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMobileNavOpen(false)}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
              <li className="nav-item nav-lang">
                {/* Full page load on purpose: each language has its own layout */}
                <a
                  href={counterpartPath(currentPath, otherLang)}
                  hrefLang={otherLang}
                  lang={otherLang}
                  title={t.langSwitchTo}
                  aria-label={t.langSwitchTo}
                >
                  <span className={lang === "fr" ? "lang-current" : undefined}>FR</span>
                  <span className="lang-sep" aria-hidden="true">|</span>
                  <span className={lang === "en" ? "lang-current" : undefined}>EN</span>
                </a>
              </li>
            </ul>
          </nav>

          <button
            className={`mobile-menu-toggle${
              isMobileNavOpen ? " active" : ""
            }`}
            id="mobile-menu-toggle"
            aria-label={
              isMobileNavOpen ? t.closeMenu : t.openMenu
            }
            aria-expanded={isMobileNavOpen}
            aria-controls="nav"
            type="button"
            onClick={toggleMobileNav}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

