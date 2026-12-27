import type { MetadataRoute } from "next";
import { publicEnv } from "@/core/config/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = publicEnv.NEXT_PUBLIC_APP_URL;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${baseUrl}/products`, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/track-order`, changeFrequency: "monthly", priority: 0.5 },
  ];

  // Dynamic product & category URLs can be appended here from the catalog API.
  return staticRoutes;
}
