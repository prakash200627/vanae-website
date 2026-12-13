import type { MetadataRoute } from "next";
import { PUBLIC_MARKETING_PATHS } from "@/lib/seoRoutes";
import { absoluteUrl } from "@/lib/siteUrl";

export const dynamic = "force-static";

/**
 * Public indexable routes only. Admin, login, and API paths are excluded.
 * Paths stay aligned with SEO_DETAIL_ROUTES via PUBLIC_MARKETING_PATHS.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_MARKETING_PATHS.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
}
