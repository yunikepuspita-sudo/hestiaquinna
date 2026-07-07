import type { MetadataRoute } from "next";

const SITE_URL = "https://hestiaquinna.com";

// The site is a single continuous scrollytelling page, so the sitemap lists
// the homepage as the sole canonical URL. Next.js emits this as /sitemap.xml
// in the static export, matching the reference in public/robots.txt.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
