import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://storemessage.net";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/ar", "/en", "/ar/privacy", "/en/privacy", "/ar/terms", "/en/terms"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
