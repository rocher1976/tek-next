import { openGraphByLang } from "@/app/seo";
import { alternatesFor, path } from "./routes";

// Page metadata with hreflang alternates and a matching share preview.
export function pageMetadata({ key, lang, title, description }) {
  return {
    title,
    description,
    alternates: alternatesFor(key, lang),
    openGraph: {
      ...openGraphByLang[lang],
      title: `${title} | Tek Communication`,
      description,
      url: path(key, lang),
    },
  };
}
