const siteUrl = "https://tekcommunication.com";

const routes = [
  { path: "/", priority: 1 },
  { path: "/a-propos", priority: 0.8 },
  { path: "/services", priority: 0.8 },
  { path: "/contact", priority: 0.7 },
  { path: "/mentions-legales", priority: 0.2 },
];

export default function sitemap() {
  const lastModified = new Date();
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
