import SiteShell from "@/components/SiteShell";
import { openGraphByLang } from "@/app/seo";
import { SITE_URL, alternatesFor } from "@/i18n/routes";

const siteDescription =
  "Connecter les marchés mondiaux aux opportunités locales en République Démocratique du Congo dans le secteur minier, ainsi que dans les nouvelles technologies.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Tek Communication | Conseil, mines et numérique à Lubumbashi (RDC)",
    template: "%s | Tek Communication",
  },
  description: siteDescription,
  alternates: alternatesFor("home", "fr"),
  openGraph: {
    ...openGraphByLang.fr,
    url: "/",
    title: "Tek Communication",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/tek-favicon.ico", sizes: "any" },
      { url: "/images/tek-icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function FrenchLayout({ children }) {
  return <SiteShell lang="fr">{children}</SiteShell>;
}
