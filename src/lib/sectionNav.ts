/**
 * One in-page section strategy for menu, footer, and the navbar home link.
 * History is updated with pushState (no hashchange). Lenis performs the scroll
 * when it is registered; otherwise the browser scrolls natively.
 */

type SectionScroller = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { immediate?: boolean; force?: boolean }
  ) => void;
  /** Lenis exposes the current scroll offset as `scroll`. */
  scroll?: number;
};

let scroller: SectionScroller | null = null;

export function registerSectionScroller(instance: SectionScroller | null) {
  scroller = instance;
}

/** Current page scroll Y — prefers Lenis when registered. */
export function getPageScrollY(): number {
  if (typeof scroller?.scroll === "number") return scroller.scroll;
  if (typeof window === "undefined") return 0;
  return window.scrollY || document.documentElement.scrollTop || 0;
}

/** Absolute scroll restore through Lenis (or native fallback). */
export function scrollToY(y: number, immediate = true) {
  const options = { immediate, force: true as const };
  if (scroller) scroller.scrollTo(y, options);
  else if (typeof window !== "undefined") {
    window.scrollTo({ top: y, behavior: immediate ? "auto" : "smooth" });
  }
}

export function sectionIdFromHash(hash = window.location.hash) {
  return hash.replace(/^#/, "");
}

export function scrollToSection(id: string, immediate = false) {
  const options = { immediate, force: true as const };

  if (!id) {
    if (scroller) scroller.scrollTo(0, options);
    else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
    return;
  }

  const target = document.getElementById(id);
  if (!target) return;

  if (scroller) scroller.scrollTo(target, options);
  else target.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" });
}

/**
 * Push a hash only when it changes, then scroll.
 * `deferScrollMs` lets a closing menu release scroll-lock first.
 * The hash itself is written immediately so rapid clicks cannot stack duplicates.
 */
export function navigateToSection(href: string, deferScrollMs = 0) {
  if (!href.startsWith("#")) return;

  const id = href.slice(1);
  const nextHash = id ? `#${id}` : "";

  if (window.location.hash !== nextHash) {
    const url = `${window.location.pathname}${window.location.search}${nextHash}`;
    window.history.pushState(null, "", url);
  }

  const run = () => {
    // Back or Forward can change the hash before a deferred menu scroll runs.
    if (window.location.hash !== nextHash) return;
    scrollToSection(id);
  };
  if (deferScrollMs > 0) window.setTimeout(run, deferScrollMs);
  else run();
}
