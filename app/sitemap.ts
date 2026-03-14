import { MetadataRoute } from "next";
import { VERTICALS } from "@/lib/content/models";

const SITE_URL = "https://hustlecheck.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/simulators`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/legal/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/legal/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${SITE_URL}/legal/affiliate-disclosure`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
  ];

  for (const v of VERTICALS) {
    routes.push({
      url: `${SITE_URL}/quiz/${v.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    });
    routes.push({
      url: `${SITE_URL}/results/${v.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    });
    routes.push({
      url: `${SITE_URL}/simulators/${v.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    });
  }

  return routes;
}
