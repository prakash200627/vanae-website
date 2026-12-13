"use client";

import { useRef } from "react";
import CloudImage from "@/components/CloudImage";
import SeoDetailLink from "@/components/SeoDetailLink";
import { siteContent } from "@/data/siteContent";
import { useSectionReveal } from "@/hooks/useSectionReveal";

/**
 * Compact editorial close for the standalone overview page.
 * Uses approved overview imagery and copy only.
 */
export default function OverviewClosing() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  const { overview } = siteContent;

  return (
    <section
      ref={sectionRef}
      className="bg-ivory text-charcoal border-t border-ivory-border"
      aria-labelledby="overview-closing-heading"
    >
      <div className="vanae-container py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <h2
              data-reveal="heading"
              id="overview-closing-heading"
              className="font-serif text-fluid-xl md:text-fluid-2xl tracking-tight text-charcoal mb-4"
            >
              A considered address in Kollur.
            </h2>
            <p
              data-reveal="copy"
              className="font-sans text-sm md:text-[15px] leading-[1.75] text-stone max-w-xl mb-6"
            >
              VANAE brings together architecture, landscaped surroundings and
              thoughtfully planned 3 &amp; 4 BHK residences at Kollur Exit 2,
              Hyderabad.
            </p>
            <div data-reveal="item">
              <SeoDetailLink href="/location">Explore the location</SeoDetailLink>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <figure data-reveal="image" className="relative m-0">
              <div className="relative aspect-[16/11] overflow-hidden bg-sage/30 border border-ivory-border">
                <CloudImage
                  src={overview.portraitImage}
                  alt={overview.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
