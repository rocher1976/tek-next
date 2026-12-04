// Shared Open Graph settings. Each page that sets its own `openGraph`
// replaces the parent's, so pages spread these in to keep the preview image.
export const openGraphDefaults = {
  type: "website",
  locale: "fr_FR",
  siteName: "Tek Communication",
  images: [
    {
      url: "/images/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Tek Communication : connecter les marchés mondiaux aux opportunités locales en RDC",
    },
  ],
};
