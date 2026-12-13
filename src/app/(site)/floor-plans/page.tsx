import FloorPlansSection from "@/components/FloorPlansSection";
import SeoPageNav from "@/components/SeoPageNav";
import SpecsAccordion from "@/components/SpecsAccordion";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { siteContent } from "@/data/siteContent";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE 3 & 4 BHK Floor Plans";
const description = `${siteContent.hero.facts[0]} residences. ${siteContent.floorPlans.paragraphs.join(" ")}`;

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
