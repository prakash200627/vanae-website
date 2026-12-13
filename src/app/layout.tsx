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
 * Marketing JSON-LD lives in the (site) layout so admin stays clear.
 */
const pageTitle =
  "VANAE by Elegans Nestmakers | 3 & 4 BHK Residences in Kollur, Hyderabad";
const pageDescription =
  "Premium 3 & 4 BHK residences at Kollur Exit 2, Nehru Outer Ring Road, Hyderabad. Six towers, 36 floors, approximately 1,00,000 sft clubhouse.";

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
  openGraph: {
    type: "website",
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
  return (
    <html
      lang="en-IN"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body className="antialiased bg-ink text-ivory font-sans selection:bg-gold selection:text-ink">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
