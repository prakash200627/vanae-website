"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  registerSectionScroller,
  scrollToSection,
  sectionIdFromHash,
} from "@/lib/sectionNav";

/**
 * Lenis + ScrollTrigger bridge for desktop wheel smoothing.
 * Disabled entirely when the user prefers reduced motion (native scroll only).
 * Hash changes from section links and the back button scroll through the same path.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let updateGsap: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        // Nested overflow panels (e.g. Concierge transcript) must receive
        // native wheel when marked with data-lenis-prevent*.
        prevent: (node) =>
          Boolean(
            node.closest?.(
              "[data-lenis-prevent], [data-lenis-prevent-wheel], [data-chatbot-conversation]"
            )
          ),
      });

      lenis.on("scroll", ScrollTrigger.update);

      updateGsap = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(updateGsap);
      gsap.ticker.lagSmoothing(0);
      registerSectionScroller(lenis);
    }

    const scrollToCurrentHash = (immediate: boolean) => {
      scrollToSection(sectionIdFromHash(), immediate);
    };

    const onHistory = () => scrollToCurrentHash(false);
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);

    const onIntroComplete = () => scrollToCurrentHash(true);
    window.addEventListener("vanae:intro-complete", onIntroComplete);

    if (document.documentElement.dataset.vanaeIntroComplete === "true") {
      requestAnimationFrame(() => scrollToCurrentHash(true));
    }

    return () => {
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
      window.removeEventListener("vanae:intro-complete", onIntroComplete);
      registerSectionScroller(null);
      if (updateGsap) gsap.ticker.remove(updateGsap);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
