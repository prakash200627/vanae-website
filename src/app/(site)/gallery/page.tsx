import GallerySection from "@/components/GallerySection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE Gallery — Residences in Kollur, Hyderabad";
const description =
  "Architectural and lifestyle images of VANAE, the 3 and 4 BHK residences in Kollur, Hyderabad.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/gallery",
  absoluteTitle: true,
});

export default function GalleryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />
      <GallerySection variant="grid" asPageHeading />
      <SeoPageNav
        links={[
          { href: "/overview", label: "Overview" },
          { href: "/amenities", label: "Amenities" },
          { href: "/location", label: "Location" },
          { href: "/enquiry", label: "Enquiry" },
        ]}
      />
    </>
  );
}
