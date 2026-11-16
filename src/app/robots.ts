import type { MetadataRoute } from "next";
import { SITE_ORIGIN, absoluteUrl } from "@/lib/siteUrl";

export const dynamic = "force-static";

/**
 * Crawl guidance only — not an authentication boundary.
 * Middleware remains the security control for /admin and /api/admin.
 * Host / sitemap URLs use canonical SITE_ORIGIN.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_ORIGIN,
  };
}
