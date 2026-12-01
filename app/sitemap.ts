import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-contact";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
