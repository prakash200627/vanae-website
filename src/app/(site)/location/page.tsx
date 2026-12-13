import LocationSection from "@/components/LocationSection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title =
  "VANAE Location | Kollur Exit 2, Nehru Outer Ring Road, Hyderabad";
const description =
  "VANAE by Elegans Nestmakers is located at Kollur Exit 2 on Nehru Outer Ring Road, Hyderabad.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/location",
  absoluteTitle: true,
});

export default function LocationPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Location", path: "/location" },
        ]}
      />
      <LocationSection extended asPageHeading />
      <SeoPageNav
        links={[
          { href: "/overview", label: "Overview" },
          { href: "/amenities", label: "Amenities" },
          { href: "/gallery", label: "Gallery" },
          { href: "/enquiry", label: "Enquiry" },
        ]}
      />
    </>
  );
}
