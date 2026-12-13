import FloorPlansSection from "@/components/FloorPlansSection";
import SeoPageNav from "@/components/SeoPageNav";
import SpecsAccordion from "@/components/SpecsAccordion";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE Floor Plans | 3 & 4 BHK Layouts in Kollur, Hyderabad";
const description =
  "Master plan and unit layouts for 3 & 4 BHK residences at VANAE, including 1,765 sft, 2,360 sft, 2,555 sft and 4,485 sft plans.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/floor-plans",
  absoluteTitle: true,
});

export default function FloorPlansPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Floor plans", path: "/floor-plans" },
        ]}
      />
      <FloorPlansSection asPageHeading />
      <SpecsAccordion />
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
