// Page addresses in each language. French is the default and has no prefix;
// English pages live under /en. Add new pages here, in both languages.
export const SITE_URL = "https://tekcommunication.com";

export const LANGS = ["fr", "en"];
export const DEFAULT_LANG = "fr";

export const routes = {
  home: { fr: "/", en: "/en" },
  about: { fr: "/a-propos", en: "/en/about" },
  team: { fr: "/equipe", en: "/en/team" },
  services: { fr: "/services", en: "/en/services" },
  projects: { fr: "/projets", en: "/en/projects" },
  contact: { fr: "/contact", en: "/en/contact" },
  legal: { fr: "/mentions-legales", en: "/en/legal" },
};

export const path = (key, lang) => routes[key][lang];

// Address of one project's page; the slug is the same in both languages.
export const projectPath = (slug, lang) => `${routes.projects[lang]}/${slug}`;

// Lang of a URL path: anything under /en is English, the rest is French.
export const langFromPath = (pathname = "/") =>
  pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";

// Address of the same page in the other language, or that language's home
// page when the current page has no counterpart (such as a 404).
export const counterpartPath = (pathname, targetLang) => {
  const clean =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  // Project pages: /projets/<slug> <-> /en/projects/<slug>
  for (const l of LANGS) {
    const prefix = `${routes.projects[l]}/`;
    if (clean.startsWith(prefix)) {
      return projectPath(clean.slice(prefix.length), targetLang);
    }
  }
  for (const entry of Object.values(routes)) {
    if (LANGS.some((l) => entry[l] === clean)) return entry[targetLang];
  }
  return routes.home[targetLang];
};

// `alternates` metadata for a page: canonical address plus hreflang links.
export const alternatesFor = (key, lang) => ({
  canonical: routes[key][lang],
  languages: {
    fr: routes[key].fr,
    en: routes[key].en,
    "x-default": routes[key][DEFAULT_LANG],
  },
});
