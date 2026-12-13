import type { Metadata } from "next";

export const homeTitle =
  "VANAE by Elegans Nestmakers | 3 & 4 BHK Residences in Kollur, Hyderabad";
/** SERP / document meta description for `/`. */
export const homeMetaDescription =
  "Premium 3 & 4 BHK residences at Kollur Exit 2, Nehru Outer Ring Road, Hyderabad. Six towers, 36 floors, approximately 1,00,000 sft clubhouse.";
/** ApartmentComplex JSON-LD description — unchanged with SERP copy updates. */
export const homeDescription =
  "VANAE by Elegans Nestmakers offers luxury 3 and 4 BHK residences in Kollur, Hyderabad, at Kollur Exit 2 on Nehru Outer Ring Road.";

const shareImage = {
  url: "/assets/renders/address-twin-towers-dusk-p9.jpg",
  width: 2400,
  height: 1544,
  alt: "Architectural render of VANAE towers at dusk with landscaped grounds and clubhouse podium.",
} as const;

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "VANAE",
      locale: "en_IN",
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
