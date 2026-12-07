import SiteShell from "@/components/SiteShell";
import { openGraphByLang } from "@/app/seo";
import { SITE_URL, alternatesFor } from "@/i18n/routes";

const siteDescription =
  "Connecting global markets to local opportunities in the Democratic Republic of the Congo, in mining and in new technologies.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Tek Communication | Consulting, mining and digital services in Lubumbashi (DRC)",
    template: "%s | Tek Communication",
  },
  description: siteDescription,
  alternates: alternatesFor("home", "en"),
  openGraph: {
    ...openGraphByLang.en,
    url: "/en",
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

export default function EnglishLayout({ children }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
