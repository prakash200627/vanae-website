import AmenitiesSection from "@/components/AmenitiesSection";
import ClubhouseSection from "@/components/ClubhouseSection";
import LifestyleSection from "@/components/LifestyleSection";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { siteContent } from "@/data/siteContent";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "Spaces and Amenities at VANAE, Kollur";
const description = siteContent.lifestyle.intro;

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
