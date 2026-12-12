import type { MetadataRoute } from "next";

// Static export needs metadata routes to be rendered at build time.
export const dynamic = "force-static";

const site = "https://rivario.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/bookmarks/`, changeFrequency: "daily", priority: 0.5 },
  ];
}
