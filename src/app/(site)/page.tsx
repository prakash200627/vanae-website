import { ApartmentComplexJsonLd } from "@/components/MarketingJsonLd";
import HomeClient from "./HomeClient";
import {
  homeMetaDescription,
  homeTitle,
  pageMetadata,
} from "@/lib/pageMetadata";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeMetaDescription,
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
