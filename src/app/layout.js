import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "@/styles/tek.css";
import Navbar from "@/components/Navbar";
import ParallaxHero from "@/components/ParallaxHero";
import Footer from "@/components/Footer";
import { openGraphDefaults } from "./seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://tekcommunication.com";
const siteDescription =
  "Connecter les marchés mondiaux aux opportunités locales en République Démocratique du Congo dans le secteur minier, ainsi que dans les nouvelles technologies.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Tek Communication | Conseil, mines et numérique à Lubumbashi (RDC)",
    template: "%s | Tek Communication",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    ...openGraphDefaults,
    url: "/",
    title: "Tek Communication",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/tek-favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
      >
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Navbar />
        <ParallaxHero />
        {children}
        <Footer />
        {/* Cloudflare Web Analytics: cookie-free visitor statistics */}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "34b842dd293e459c883ba59275001b3b"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
