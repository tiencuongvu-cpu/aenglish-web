import type { MetadataRoute } from "next";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aenglish.online";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/student", "/teacher", "/admin", "/pending", "/auth", "/downloads/file", "/book-print", "/start"] },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
