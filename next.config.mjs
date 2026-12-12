/** @type {import('next').NextConfig} */

// Content Security Policy: only this site's own files may load.
// If you add an outside service (analytics, maps, video...), add its domain here.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  // images.pexels.com: free photos on the Atlas ACE project page
  // (preview only; remove once those photos are saved in /public/images).
  "img-src 'self' data: blob: https://images.pexels.com",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const nextConfig = {
  poweredByHeader: false,
  // One 404 page for addresses with no page (the French and English sites
  // each have their own layout, so there is no single layout to build it from).
  experimental: {
    globalNotFound: true,
  },
  // Atlas de l'Afrique was renamed Atlas ACE; keep the old addresses working.
  async redirects() {
    return [
      { source: "/projets/atlas-de-l-afrique", destination: "/projets/atlas-ace", permanent: true },
      { source: "/en/projects/atlas-de-l-afrique", destination: "/en/projects/atlas-ace", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
