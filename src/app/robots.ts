import type { MetadataRoute } from "next";

// Static export needs metadata routes to be rendered at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://rivario.com/sitemap.xml",
  };
}
