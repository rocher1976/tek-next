import { SITE_URL, LANGS, routes } from "@/i18n/routes";

const priorities = {
  home: 1,
  about: 0.8,
  team: 0.7,
  services: 0.8,
  projects: 0.7,
  contact: 0.7,
  legal: 0.2,
};

// One entry per page and language, each listing its other-language version
// so search engines show visitors the right one.
export default function sitemap() {
  const lastModified = new Date();
  return Object.entries(routes).flatMap(([key, paths]) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${paths[lang]}`,
      lastModified,
      changeFrequency: "monthly",
      priority: priorities[key] ?? 0.5,
      alternates: {
        languages: Object.fromEntries(
          LANGS.map((l) => [l, `${SITE_URL}${paths[l]}`])
        ),
      },
    }))
  );
}
