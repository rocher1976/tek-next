"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projectsPage as fr } from "@/i18n/pages/fr";
import { projectsPage as en } from "@/i18n/pages/en";

const texts = { fr, en };

const Icon = ({ d }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={d} />
  </svg>
);

// Photo grid; a click opens the photo in a lightbox with previous/next,
// keyboard arrows, swipe, and a full-screen button.
export default function ProjectGallery({ lang, images }) {
  const t = texts[lang].gallery;
  const [index, setIndex] = useState(-1);
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const n = images.length;
  const isOpen = index >= 0;

  const go = useCallback(
    (step) => setIndex((i) => (i + step + n) % n),
    [n]
  );

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    setIndex(-1);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, go]);

  const toggleFullscreen = () => {
    const dialog = dialogRef.current;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else dialog?.requestFullscreen?.();
  };

  const current = isOpen ? images[index] : null;

  return (
    <>
      <ul className="gallery-grid" data-count={Math.min(n, 5)}>
        {images.map((image, i) => (
          <li key={image.src + i} className={i === 0 ? "gallery-item-wide" : undefined}>
            <button
              type="button"
              className="gallery-thumb"
              onClick={() => setIndex(i)}
              aria-label={t.open(i + 1)}
            >
              <img
                src={image.src}
                alt={image.alt[lang]}
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-zoom" aria-hidden="true">
                <Icon d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.alt[lang] : t.title}
        onClose={() => setIndex(-1)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current ? (
          <>
            <div className="lightbox-bar">
              <span className="lightbox-counter">{t.counter(index + 1, n)}</span>
              <div className="lightbox-actions">
                <button type="button" onClick={toggleFullscreen} aria-label={t.fullscreen} title={t.fullscreen}>
                  <Icon d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" />
                </button>
                <button type="button" onClick={close} aria-label={t.close} title={t.close}>
                  <Icon d="M6 6l12 12M18 6L6 18" />
                </button>
              </div>
            </div>
            <figure className="lightbox-figure">
              <img src={current.src} alt={current.alt[lang]} />
              <figcaption>{current.alt[lang]}</figcaption>
            </figure>
            <button type="button" className="lightbox-nav lightbox-prev" onClick={() => go(-1)} aria-label={t.prev}>
              <Icon d="M15 6l-6 6 6 6" />
            </button>
            <button type="button" className="lightbox-nav lightbox-next" onClick={() => go(1)} aria-label={t.next}>
              <Icon d="M9 6l6 6-6 6" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
