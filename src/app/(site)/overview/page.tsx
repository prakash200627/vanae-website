import IntroSection from "@/components/IntroSection";
import OverviewClosing from "@/components/OverviewClosing";
import ProjectFactsBand from "@/components/ProjectFactsBand";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { siteContent } from "@/data/siteContent";
import { pageMetadata } from "@/lib/pageMetadata";

const title = "VANAE — A Residential Address in Kollur, Hyderabad";
/** Concise SERP snippet from approved footer brand line (not full overview body). */
const description = siteContent.footer.brandDescription;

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
