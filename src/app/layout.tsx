import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import { SITE_ORIGIN } from "@/lib/siteUrl";

/**
 * Rooted Living typography (Phase 1):
 * - Cormorant Garamond — display / editorial headings
 * - Hanken Grotesk — body, nav, controls, labels
 * Loaded via next/font (no CSS @import) with swap for readable first paint.
 */
const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

/**
 * Metadata uses the published Kollur project positioning.
 * Canonical host is https://the-vanae.com.
 */
const pageTitle = "VANAE by Elegans Nestmakers | 3 & 4 BHK, Kollur";
const pageDescription =
  "VANAE by Elegans Nestmakers offers luxury 3 and 4 BHK residences in Kollur, Hyderabad, at Kollur Exit 2 on Nehru Outer Ring Road.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: pageTitle,
    template: "%s | VANAE",
  },
  description: pageDescription,
  keywords: [
    "VANAE by Elegans Nestmakers",
    "VANAE Kollur",
    "apartments in Kollur Hyderabad",
    "luxury 3 BHK apartments in Kollur",
    "luxury 4 BHK apartments in Kollur",
    "residential apartments in Kollur Hyderabad",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "VANAE",
    locale: "en_IN",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/assets/renders/address-twin-towers-dusk-p9.jpg",
        width: 2400,
        height: 1544,
        alt: "Architectural render of VANAE towers at dusk with landscaped grounds and clubhouse podium.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/assets/renders/address-twin-towers-dusk-p9.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/assets/icons/vanae-logo.jpg", type: "image/jpeg" }],
    shortcut: "/assets/icons/vanae-logo.jpg",
    apple: "/assets/icons/vanae-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const projectAddress = {
    "@type": "PostalAddress",
    streetAddress:
      "Kollur Exit 2, Nehru Outer Ring Road, Nagulapalli, Edulnagulapally",
    addressLocality: "Kollur, Hyderabad",
    addressRegion: "Telangana",
    postalCode: "502300",
    addressCountry: "IN",
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "VANAE",
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/assets/icons/vanae-logo.jpg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "VANAE",
        url: SITE_ORIGIN,
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "ApartmentComplex",
        "@id": `${SITE_ORIGIN}/#residence`,
        name: "VANAE by Elegans Nestmakers",
        url: SITE_ORIGIN,
        description: pageDescription,
        address: projectAddress,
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
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-ink text-ivory font-sans selection:bg-gold selection:text-ink">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
