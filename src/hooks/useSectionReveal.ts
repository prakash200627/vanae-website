"use client";

import { useEffect, type RefObject } from "react";
import { prefersReducedMotion, revealSection } from "@/lib/motion";

/**
 * Attach Rooted Living scroll reveals when a section nears the viewport.
 * The reveal itself still uses the shared motion tokens and start offsets.
 */
export function useSectionReveal(
  ref: RefObject<HTMLElement | null>,
  deps: unknown[] = []
) {
  useEffect(() => {
    const scope = ref.current;
    if (!scope || prefersReducedMotion()) return;

    let started = false;
    let cleanup: () => void = () => undefined;

    const start = () => {
      if (started) return;
      started = true;
      cleanup = revealSection(scope);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        start();
        observer.disconnect();
      },
      { rootMargin: "20% 0px 20% 0px", threshold: 0 }
    );

    observer.observe(scope);
    return () => {
      observer.disconnect();
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- caller controls deps
  }, deps);
}
