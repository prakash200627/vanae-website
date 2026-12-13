import LocationSection from "@/components/LocationSection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { siteContent } from "@/data/siteContent";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE Location — Kollur, Hyderabad";
const description = siteContent.location.copy;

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
