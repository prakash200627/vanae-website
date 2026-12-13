"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  captureHomeScroll,
  clearForceTopOnLoad,
  clearHomeScrollRestore,
  ensureDocumentScrollPolicy,
  isSeoDetailPath,
  peekHomeScrollRestore,
  shouldForceTopOnLoad,
} from "@/lib/homeScrollRestore";
import {
  getPageScrollY,
  registerSectionScroller,
  scrollToSection,
  scrollToY,
  sectionIdFromHash,
} from "@/lib/sectionNav";

/**
 * Lenis + ScrollTrigger bridge for desktop wheel smoothing.
 * Disabled entirely when the user prefers reduced motion (native scroll only).
 * Hash changes from section links and the back button scroll through the same path.
 * Also captures/restores homepage scroll when visiting SEO detail routes.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Sync: disable browser restore + clear SPA home-Y on every full document load.
  if (typeof window !== "undefined") {
    ensureDocumentScrollPolicy();
  }

  useEffect(() => {
    ensureDocumentScrollPolicy();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let releaseForceTopTimer = 0;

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

    const pinTopIfRefresh = () => {
      if (!shouldForceTopOnLoad()) return;
      scrollToY(0, true);
    };

    // Refresh: pin through Lenis/native (pageshow catches late browser restores).
    pinTopIfRefresh();
    window.addEventListener("pageshow", pinTopIfRefresh);
    if (shouldForceTopOnLoad()) {
      releaseForceTopTimer = window.setTimeout(() => {
        clearForceTopOnLoad();
      }, 400);
    }

    const scrollToCurrentHash = (immediate: boolean) => {
      // Browser refresh must stay at the top even if the URL still has a hash.
      if (shouldForceTopOnLoad()) {
        scrollToY(0, immediate);
        return;
      }

      const hashId = sectionIdFromHash();
      // When restoring a saved homepage Y, skip empty-hash scroll-to-top.
      if (
        !hashId &&
        window.location.pathname === "/" &&
        peekHomeScrollRestore() != null
      ) {
        return;
      }
      scrollToSection(hashId, immediate);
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
      window.clearTimeout(releaseForceTopTimer);
      window.removeEventListener("pageshow", pinTopIfRefresh);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
      window.removeEventListener("vanae:intro-complete", onIntroComplete);
      registerSectionScroller(null);
      if (updateGsap) gsap.ticker.remove(updateGsap);
      lenis?.destroy();
    };
  }, []);

  // Capture homepage scroll before navigating to a SEO detail route.
  useEffect(() => {
    const onClickCapture = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const hrefAttr = anchor.getAttribute("href");
      if (!hrefAttr || hrefAttr.startsWith("#")) return;

      let url: URL;
      try {
        url = new URL(hrefAttr, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (window.location.pathname !== "/") return;
      if (!isSeoDetailPath(url.pathname)) return;

      captureHomeScroll(getPageScrollY());
    };

    document.addEventListener("click", onClickCapture, true);
    return () => document.removeEventListener("click", onClickCapture, true);
  }, []);

  // Client navigations to /#section or restore saved homepage Y.
  useEffect(() => {
    if (pathname !== "/") return;

    // Full-document refresh: never revive mid-page position or hash jump.
    if (shouldForceTopOnLoad()) {
      const frame = window.requestAnimationFrame(() => {
        scrollToY(0, true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const hashId = sectionIdFromHash();
    if (hashId) {
      clearHomeScrollRestore();
      const frame = window.requestAnimationFrame(() => {
        scrollToSection(hashId, true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const savedY = peekHomeScrollRestore();
    if (savedY == null) return;

    let cancelled = false;
    const timers: number[] = [];
    let frame = 0;

    const applyRestore = () => {
      if (cancelled) return;
      scrollToY(savedY, true);
    };

    const scheduleRestore = () => {
      // Homepage sections/images can still be settling height; re-apply
      // through Lenis a few times before clearing the saved position.
      frame = window.requestAnimationFrame(() => {
        applyRestore();
        timers.push(
          window.setTimeout(applyRestore, 50),
          window.setTimeout(applyRestore, 150),
          window.setTimeout(() => {
            applyRestore();
            clearHomeScrollRestore();
          }, 320)
        );
      });
    };

    if (document.documentElement.dataset.vanaeIntroComplete === "true") {
      scheduleRestore();
    } else {
      window.addEventListener("vanae:intro-complete", scheduleRestore, {
        once: true,
      });
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("vanae:intro-complete", scheduleRestore);
    };
  }, [pathname]);

  return <>{children}</>;
}
