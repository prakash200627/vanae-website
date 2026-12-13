/** Standalone marketing detail routes (not homepage hash targets). */
export const SEO_DETAIL_ROUTES = [
  { href: "/overview", label: "Overview" },
  { href: "/amenities", label: "Amenities" },
  { href: "/floor-plans", label: "Floor plans" },
  { href: "/location", label: "Location" },
  { href: "/gallery", label: "Gallery" },
  { href: "/enquiry", label: "Enquiry" },
] as const;

export type SeoDetailHref = (typeof SEO_DETAIL_ROUTES)[number]["href"];

/** All indexable public marketing paths (home + detail routes). */
export const PUBLIC_MARKETING_PATHS = [
  "/",
  ...SEO_DETAIL_ROUTES.map((route) => route.href),
] as const;
