import AmenitiesSection from "@/components/AmenitiesSection";
import ClubhouseSection from "@/components/ClubhouseSection";
import LifestyleSection from "@/components/LifestyleSection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title =
  "VANAE Amenities | Clubhouse & Lifestyle Spaces in Kollur, Hyderabad";
const description =
  "Lifestyle, outdoor and clubhouse spaces at VANAE, including the approximately 1,00,000 sft clubhouse and convenience areas.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/amenities",
  absoluteTitle: true,
});

export default function AmenitiesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Amenities", path: "/amenities" },
        ]}
      />
      <LifestyleSection asPageHeading />
      <AmenitiesSection />
      <ClubhouseSection />
      <SeoPageNav
        links={[
          { href: "/overview", label: "Overview" },
          { href: "/floor-plans", label: "Floor plans" },
          { href: "/gallery", label: "Gallery" },
          { href: "/enquiry", label: "Enquiry" },
        ]}
      />
    </>
  );
}
