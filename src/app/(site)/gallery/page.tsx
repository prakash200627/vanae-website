import GallerySection from "@/components/GallerySection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE Gallery | Architecture, Clubhouse & Lifestyle Images";
const description =
  "Architectural, clubhouse, outdoor and lifestyle images of VANAE residences in Kollur, Hyderabad.";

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
