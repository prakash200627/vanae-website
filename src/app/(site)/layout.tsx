import { OrganizationWebsiteJsonLd } from "@/components/MarketingJsonLd";
import SiteShell from "@/components/SiteShell";

/**
 * Marketing routes share chrome and Organization/WebSite schema.
 * ApartmentComplex stays on the homepage only.
 */
export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <OrganizationWebsiteJsonLd />
      <SiteShell>{children}</SiteShell>
    </>
  );
}
