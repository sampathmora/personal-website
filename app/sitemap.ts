import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://sampathmora.github.io";

  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-25"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
