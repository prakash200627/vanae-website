import { ApartmentComplexJsonLd } from "@/components/MarketingJsonLd";
import HomeClient from "./HomeClient";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <ApartmentComplexJsonLd />
      <HomeClient />
    </>
  );
}
