import IntroSection from "@/components/IntroSection";
import OverviewClosing from "@/components/OverviewClosing";
import ProjectFactsBand from "@/components/ProjectFactsBand";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { pageMetadata } from "@/lib/pageMetadata";

const title =
  "VANAE Overview | Premium 3 & 4 BHK Residences in Kollur, Hyderabad";
const description =
  "Project overview of VANAE by Elegans Nestmakers — 3 & 4 BHK residences across six towers rising 36 floors at Kollur Exit 2, Hyderabad.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/overview",
  absoluteTitle: true,
});

export default function OverviewPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Overview", path: "/overview" },
        ]}
      />
      <IntroSection compact asPageHeading />
      <ProjectFactsBand />
      <OverviewClosing />
      <SeoPageNav
        links={[
          { href: "/amenities", label: "Amenities" },
          { href: "/floor-plans", label: "Floor plans" },
          { href: "/location", label: "Location" },
          { href: "/enquiry", label: "Enquiry" },
        ]}
      />
    </>
  );
}
