import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BUSINESS.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BUSINESS.siteUrl}/book`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
