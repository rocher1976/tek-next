// Shared Open Graph settings. Each page that sets its own `openGraph`
// replaces the parent's, so pages spread these in to keep the preview image.
const ogImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
};

export const openGraphByLang = {
  fr: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_GB"],
    siteName: "Tek Communication",
    images: [
      {
        ...ogImage,
        alt: "Tek Communication : connecter les marchés mondiaux aux opportunités locales en RDC",
      },
    ],
  },
  en: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["fr_FR"],
    siteName: "Tek Communication",
    images: [
      {
        ...ogImage,
        alt: "Tek Communication: connecting global markets to local opportunities in the DRC",
      },
    ],
  },
};

// Kept for existing imports: the French defaults.
export const openGraphDefaults = openGraphByLang.fr;
