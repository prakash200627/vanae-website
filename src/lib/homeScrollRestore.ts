import { SEO_DETAIL_ROUTES } from "@/lib/seoRoutes";

const STORAGE_KEY = "vanae:home-scroll-y";

const SEO_PATHS = new Set<string>(SEO_DETAIL_ROUTES.map((route) => route.href));

/** Set once per full document load — SPA client navigations do not remount. */
let documentPolicyReady = false;
/** True when this document load was a browser refresh. */
let forceTopOnThisLoad = false;

export function isSeoDetailPath(pathname: string): boolean {
  return SEO_PATHS.has(pathname);
}

/**
 * Global scroll policy for full document loads (including refresh).
 * Call synchronously on the client before any restore/intro logic.
 *
 * - Disables the browser's automatic scroll restoration.
 * - Clears SPA home-Y restore so it cannot survive a refresh.
 * - On reload, pins scroll to top and suppresses hash auto-scroll for this load.
 * - Soft client navigations never re-run this (layout stays mounted).
 */
export function ensureDocumentScrollPolicy() {
  if (typeof window === "undefined" || documentPolicyReady) return;
  documentPolicyReady = true;

  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }

  const nav = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  const loadType = nav?.type ?? "navigate";

  // Home-Y restore is only for in-app SEO → home transitions.
  clearHomeScrollRestore();

  if (loadType === "reload") {
    forceTopOnThisLoad = true;
    window.scrollTo(0, 0);
    return;
  }

  // Fresh document loads without a hash: defeat any residual browser restore.
  if (!window.location.hash) {
    window.scrollTo(0, 0);
  }
}

/** Browser refresh for this document — keep scroll at top (ignore hash restore). */
export function shouldForceTopOnLoad(): boolean {
  if (typeof window === "undefined") return false;
  ensureDocumentScrollPolicy();
  return forceTopOnThisLoad;
}

/**
 * End the refresh-only top pin so later client navigations, hash links,
 * and SEO→home scroll restore behave normally for the rest of the session.
 */
export function clearForceTopOnLoad() {
  forceTopOnThisLoad = false;
}

export function peekHomeScrollRestore(): number | null {
  if (typeof window === "undefined") return null;
  ensureDocumentScrollPolicy();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw == null || raw === "") return null;
    const y = Number(raw);
    if (!Number.isFinite(y) || y < 0) return null;
    return y;
  } catch {
    return null;
  }
}

export function captureHomeScroll(y: number) {
  if (typeof window === "undefined") return;
  try {
    const value = Math.max(0, Math.round(y));
    window.sessionStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // sessionStorage may be unavailable
  }
}

export function clearHomeScrollRestore() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
