"use client";

import OpeningLogoAnimation from "@/components/OpeningLogoAnimation";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ArchitectureNatureStory from "@/components/ArchitectureNatureStory";
import LifestyleSection from "@/components/LifestyleSection";
import FloorPlansSection from "@/components/FloorPlansSection";
import LocationSection from "@/components/LocationSection";
import GallerySection from "@/components/GallerySection";
import EnquirySection from "@/components/EnquirySection";
import { useSiteChrome } from "@/components/siteChrome";

/**
 * Original continuous homepage sections in original order.
 * Chrome (navbar, footer, modals) lives in SiteShell.
 */
export default function HomeClient() {
  const chrome = useSiteChrome();

  return (
    <>
      <OpeningLogoAnimation />
      <HeroSection />
      <IntroSection
        detailLink={{ href: "/overview", label: "Explore the full project" }}
        imageHref="/overview"
      />
      <ArchitectureNatureStory onPlayVideo={() => chrome.openVideo()} />
      <LifestyleSection
        onOpenEnquire={() => chrome.openEnquiry("Amenities enquiry")}
        detailLink={{ href: "/amenities", label: "Discover all amenities" }}
        imageHref="/amenities"
      />
      <FloorPlansSection
        onOpenPlans={() => chrome.openEnquiry("Request floor plans")}
        onOpenLightbox={chrome.openLightbox}
        detailLink={{ href: "/floor-plans", label: "View all floor plans" }}
        imageHref="/floor-plans"
      />
      <LocationSection
        detailLink={{ href: "/location", label: "Explore the location" }}
        imageHref="/location"
      />
      <GallerySection
        onOpenLightbox={chrome.openLightbox}
        detailLink={{ href: "/gallery", label: "View the complete gallery" }}
        imageHref="/gallery"
      />
      <EnquirySection
        onOpenEnquiry={(trigger) =>
          chrome.openEnquiry("Your enquiry", { trigger })
        }
        detailLink={{ href: "/enquiry", label: "More about VANAE" }}
      />
    </>
  );
}
