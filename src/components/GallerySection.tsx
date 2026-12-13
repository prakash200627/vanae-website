"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import CloudImage from "@/components/CloudImage";
import SeoDetailLink from "@/components/SeoDetailLink";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { siteContent } from "@/data/siteContent";
import { useSiteChromeOptional } from "@/components/siteChrome";
import { useSectionReveal } from "@/hooks/useSectionReveal";

export type GalleryLightboxItem = {
  src: string;
  title: string;
  category?: string;
};

interface GallerySectionProps {
  onOpenLightbox?: (
    items: GalleryLightboxItem[],
    index: number,
    trigger: HTMLElement | null
  ) => void;
  /** Homepage keeps the cinematic rail; SEO page uses a filterable grid. */
  variant?: "rail" | "grid";
  asPageHeading?: boolean;
  detailLink?: { href: string; label: string };
  /** Homepage: first gallery preview links to the detailed gallery page. */
  imageHref?: string;
}

/**
 * Gallery — horizontal snap rail (home) or category grid (SEO).
 * object-contain preserves portrait and landscape proportions.
 */
export default function GallerySection({
  onOpenLightbox,
  variant = "rail",
  asPageHeading = false,
  detailLink,
  imageHref,
}: GallerySectionProps) {
  const chrome = useSiteChromeOptional();
  const openLightbox = onOpenLightbox ?? chrome?.openLightbox;
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  const HeadingTag = asPageHeading ? "h1" : "h2";
  const scrollerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  const allItems = siteContent.gallery.items;
  const approvedItems = allItems.filter(
    (item) => item.imageApproved === true && Boolean(item.src)
  );

  const categories = useMemo(() => {
    const set = new Set(approvedItems.map((item) => item.category));
    return ["All", ...Array.from(set)];
  }, [approvedItems]);

  const visibleItems = useMemo(() => {
    if (variant !== "grid" || activeCategory === "All") return approvedItems;
    return approvedItems.filter((item) => item.category === activeCategory);
  }, [approvedItems, activeCategory, variant]);

  const lightboxItems: GalleryLightboxItem[] = visibleItems.map((item) => ({
    src: item.src,
    title: item.title,
    category: item.category,
  }));

  const updateArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    const onResize = () => updateArrows();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [updateArrows, approvedItems.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-gallery-card]");
    const gap = 16;
    const amount = card
      ? card.getBoundingClientRect().width + gap
      : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="bg-ivory text-charcoal overflow-x-hidden"
      aria-labelledby="gallery-heading"
    >
      <div
        className={`vanae-container ${
          variant === "grid"
            ? "pt-8 pb-14 md:pt-10 md:pb-16"
            : "pt-12 pb-14 md:pt-14 md:pb-16"
        }`}
      >
        <header className="max-w-2xl mb-6 md:mb-8">
          <span
            data-reveal="eyebrow"
            className="text-forest text-xs tracking-[0.28em] uppercase font-semibold block mb-3"
          >
            {siteContent.gallery.tag}
          </span>
          <HeadingTag
            data-reveal="heading"
            id="gallery-heading"
            className="font-serif text-fluid-2xl md:text-fluid-3xl text-charcoal font-normal tracking-tight"
          >
            {siteContent.gallery.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </HeadingTag>
          {detailLink ? (
            <div data-reveal="item" className="mt-5">
              <SeoDetailLink href={detailLink.href}>
                {detailLink.label}
              </SeoDetailLink>
            </div>
          ) : null}
        </header>

        {approvedItems.length === 0 ? (
          <p className="font-sans text-stone">
            Gallery imagery will appear when approved photography is available.
          </p>
        ) : variant === "grid" ? (
          <>
            <div
              className="flex flex-wrap gap-2 mb-8"
              role="tablist"
              aria-label="Gallery categories"
            >
              {categories.map((category) => {
                const selected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      selected
                        ? "bg-forest text-ivory border-forest"
                        : "bg-transparent text-stone border-ivory-border hover:border-forest hover:text-forest"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 list-none m-0 p-0"
              aria-label="Project gallery"
            >
              {visibleItems.map((item, index) => (
                <li key={`${item.src}-${item.title}`}>
                  <button
                    type="button"
                    onClick={(event) =>
                      openLightbox?.(lightboxItems, index, event.currentTarget)
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-sage/35 border border-ivory-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                    aria-label={`Open gallery image: ${item.title}`}
                  >
                    <CloudImage
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
                      loading="lazy"
                    />
                  </button>
                  <p className="mt-3 font-sans text-xs tracking-[0.16em] uppercase text-stone">
                    {item.category ? `${item.category} · ` : ""}
                    {item.title}
                  </p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="relative">
            <div className="hidden sm:flex absolute -top-14 right-0 gap-2 z-10">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canPrev}
                aria-label="Previous gallery images"
                className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-ivory-border bg-ivory text-ink hover:border-gold disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canNext}
                aria-label="Next gallery images"
                className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-ivory-border bg-ivory text-ink hover:border-gold disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={scrollerRef}
              onScroll={updateArrows}
              className="flex gap-4 overflow-x-auto overscroll-x-contain pb-2 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: "touch" }}
              role="list"
              aria-label="Project gallery"
            >
              {approvedItems.map((item, index) => {
                const isLinkedPreview = index === 0 && Boolean(imageHref);
                const mediaClass =
                  "group relative block w-full aspect-[4/3] overflow-hidden rounded-none bg-sage/35 border border-ivory-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory";
                const image = (
                  <CloudImage
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 768px) 50vw, 33vw"
                    className="object-contain p-1 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
                    loading="lazy"
                  />
                );

                return (
                  <div
                    key={`${item.src}-${item.title}`}
                    role="listitem"
                    data-gallery-card
                    className="snap-start shrink-0 w-[85%] sm:w-[calc(50%-0.5rem)] md:w-[calc((100%-2rem)/3)]"
                  >
                    {isLinkedPreview && imageHref ? (
                      <Link
                        href={imageHref}
                        data-reveal="image"
                        className={mediaClass}
                        aria-label="View the complete VANAE gallery"
                      >
                        {image}
                      </Link>
                    ) : (
                      <button
                        ref={(el) => {
                          triggerRefs.current[index] = el;
                        }}
                        type="button"
                        onClick={(event) =>
                          openLightbox?.(
                            lightboxItems,
                            index,
                            event.currentTarget
                          )
                        }
                        data-reveal="image"
                        className={mediaClass}
                        aria-label={`Open gallery image: ${item.title}`}
                      >
                        {image}
                      </button>
                    )}
                    <p className="mt-3 font-sans text-xs tracking-[0.16em] uppercase text-stone truncate">
                      {item.category ? `${item.category} · ` : ""}
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
