import type { Metadata } from "next";

const image = "https://avatars2.githubusercontent.com/u/946080?s=460";

/**
 * Open Graph fields every page shares. A page that sets `openGraph` replaces the layout's
 * object wholesale, so spread this in and add the page's own url.
 */
export const sharedOpenGraph = {
  type: "website",
  siteName: "rivario.com",
  images: [image],
} satisfies Metadata["openGraph"];

export const sharedTwitter = {
  card: "summary_large_image",
  site: "@yonghunbyun",
  images: [image],
} satisfies Metadata["twitter"];
