import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://storemessage.net";
  const lastModified = new Date("2026-12-13T00:00:00Z");

  return [
    {
      url: `${siteUrl}/ar`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar`,
          en: `${siteUrl}/en`,
        },
      },
    },
    {
      url: `${siteUrl}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar`,
          en: `${siteUrl}/en`,
        },
      },
    },
    {
      url: `${siteUrl}/ar/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar/privacy`,
          en: `${siteUrl}/en/privacy`,
        },
      },
    },
    {
      url: `${siteUrl}/en/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/ar/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          ar: `${siteUrl}/ar/terms`,
          en: `${siteUrl}/en/terms`,
        },
      },
    },
    {
      url: `${siteUrl}/en/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
