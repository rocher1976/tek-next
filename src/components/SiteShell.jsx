import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import "@/styles/tek.css";
import Navbar from "@/components/Navbar";
import ParallaxHero from "@/components/ParallaxHero";
import Footer from "@/components/Footer";
import { ui } from "@/i18n/ui";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// The page frame shared by the French and English sites: <html lang>,
// skip link, menu, footer and analytics.
export default function SiteShell({ lang, children }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <a href="#main-content" className="skip-link">
          {ui[lang].skipLink}
        </a>
        <Navbar lang={lang} />
        <ParallaxHero />
        {children}
        <Footer lang={lang} />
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
