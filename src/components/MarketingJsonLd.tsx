import { homeDescription } from "@/lib/pageMetadata";
import { SITE_ORIGIN } from "@/lib/siteUrl";

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Site identity for all public marketing routes. Not used on admin. */
export function OrganizationWebsiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "VANAE by Elegans Nestmakers",
        alternateName: "VANAE",
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/assets/icons/vanae-logo.jpg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "VANAE",
        alternateName: "VANAE by Elegans Nestmakers",
        url: SITE_ORIGIN,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
    ],
  };

  return <JsonLd data={data} />;
}

/** The residence itself. Emit once, on the homepage. */
export function ApartmentComplexJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ApartmentComplex",
    "@id": `${SITE_ORIGIN}/#residence`,
    name: "VANAE by Elegans Nestmakers",
    url: SITE_ORIGIN,
    description: homeDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Kollur Exit 2, Nehru Outer Ring Road, Nagulapalli, Edulnagulapally",
      addressLocality: "Kollur, Hyderabad",
      addressRegion: "Telangana",
      postalCode: "502300",
      addressCountry: "IN",
    },
    hasMap:
      "https://www.google.com/maps?q=F68X+W73+VANAE+by+Elegans+Nestmakers,+Nagulapalli,+Hyderabad,+Telangana+502300,+India",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "The Clubhouse" },
      {
        "@type": "LocationFeatureSpecification",
        name: "Curated Outdoor Amenities",
      },
      { "@type": "LocationFeatureSpecification", name: "Biophilic Landscape" },
      { "@type": "LocationFeatureSpecification", name: "Swimming Pool" },
      {
        "@type": "LocationFeatureSpecification",
        name: "Super Gym & Fitness Studio",
      },
    ],
  };

  return <JsonLd data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path === "/" ? "" : item.path}`,
    })),
  };

  return <JsonLd data={data} />;
}
