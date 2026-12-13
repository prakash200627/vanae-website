"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only two-stage decorative cursor.
 * Native pointer = immediate target (never animated).
 * Gold dot = fast follower. Gold ring = slower follower of the dot.
 *
 * Skipped on touch devices and when prefers-reduced-motion is set.
 */

/** Dot lag vs native pointer (px). */
const MAX_DOT_TRAIL_PX = 8;
/** Ring lag vs the dot (px); preserves the existing outer-ring trail feel. */
const MAX_RING_TRAIL_PX = 30;
/** Snap when motion and remaining offsets are tiny. */
const SETTLE_SPEED = 0.15;
const SETTLE_DIST = 1;

const INTERACTIVE_SELECTOR = [
  "a[href]",
  "button:not(:disabled):not([aria-disabled='true'])",
  "[role='button']:not([aria-disabled='true'])",
  "summary",
  "label[for]",
  ".cursor-hoverable",
].join(",");

const NATIVE_TEXT_SELECTOR = [
  "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']):not([type='range']):not([type='file']):not([type='color']):not([type='image'])",
  "textarea",
  "select",
  "[contenteditable='true']",
].join(",");

function clampToward(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  maxDist: number
) {
  const dx = toX - fromX;
  const dy = toY - fromY;
  const dist = Math.hypot(dx, dy);
  if (dist <= maxDist || dist === 0) {
    return { x: fromX, y: fromY };
  }
  const scale = maxDist / dist;
  return { x: toX - dx * scale, y: toY - dy * scale };
}

export default function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      setEnabled(finePointer.matches && !motionQuery.matches);
    };
    syncEnabled();

    finePointer.addEventListener("change", syncEnabled);
    motionQuery.addEventListener("change", syncEnabled);
    return () => {
      finePointer.removeEventListener("change", syncEnabled);
      motionQuery.removeEventListener("change", syncEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const html = document.documentElement;
    // Class scopes decorative styles only — does NOT hide the native cursor.
    html.classList.add("vanae-custom-cursor");

    // Three independent coordinate states.
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let dotX = 0;
    let dotY = 0;
    let ringX = 0;
    let ringY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let smoothSpeed = 0;
    let primed = false;
    let rafId = 0;
    let visible = false;
    let hovered = false;
    let nativeText = false;

    const applyOpacity = () => {
      // Hide decorative elements over text fields so the I-beam stays clear.
      const opacity = visible && !nativeText ? "1" : "0";
      if (rootRef.current) rootRef.current.style.opacity = opacity;
    };

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      applyOpacity();
    };

    const setHovered = (next: boolean) => {
      if (hovered === next) return;
      hovered = next;
      rootRef.current?.classList.toggle("is-hover", next);
    };

    const setNativeText = (next: boolean) => {
      if (nativeText === next) return;
      nativeText = next;
      applyOpacity();
    };

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        return { interactive: false, text: false };
      }
      if (target.closest(NATIVE_TEXT_SELECTOR)) {
        return { interactive: false, text: true };
      }
      const interactive = target.closest(INTERACTIVE_SELECTOR);
      if (!interactive) {
        return { interactive: false, text: false };
      }
      if (
        interactive.matches(":disabled") ||
        interactive.getAttribute("aria-disabled") === "true" ||
        interactive.classList.contains("cursor-not-allowed") ||
        interactive.getAttribute("aria-hidden") === "true"
      ) {
        return { interactive: false, text: false };
      }
      return { interactive: true, text: false };
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Native pointer target only — never written to decorative transforms here.
      pointerTargetX = e.clientX;
      pointerTargetY = e.clientY;
      if (!primed) {
        primed = true;
        dotX = pointerTargetX;
        dotY = pointerTargetY;
        ringX = pointerTargetX;
        ringY = pointerTargetY;
        lastPointerX = pointerTargetX;
        lastPointerY = pointerTargetY;
        smoothSpeed = 0;
      }
      setVisible(true);
    };

    const handlePointerOver = (e: PointerEvent) => {
      const { interactive, text } = resolveTarget(e.target);
      setNativeText(text);
      setHovered(interactive);
    };

    const handlePointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) {
        setHovered(false);
        setNativeText(false);
        setVisible(false);
        return;
      }
      if (!(e.relatedTarget instanceof Element)) {
        setHovered(false);
        setNativeText(false);
        return;
      }
      const { interactive, text } = resolveTarget(e.relatedTarget);
      setNativeText(text);
      setHovered(interactive);
    };

    const place = (el: HTMLDivElement | null, x: number, y: number) => {
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const loop = () => {
      if (primed) {
        const frameDx = pointerTargetX - lastPointerX;
        const frameDy = pointerTargetY - lastPointerY;
        const frameSpeed = Math.hypot(frameDx, frameDy);
        smoothSpeed = smoothSpeed * 0.8 + frameSpeed * 0.2;
        lastPointerX = pointerTargetX;
        lastPointerY = pointerTargetY;

        const dotToPointer = Math.hypot(
          pointerTargetX - dotX,
          pointerTargetY - dotY
        );
        const ringToDot = Math.hypot(dotX - ringX, dotY - ringY);

        if (
          smoothSpeed < SETTLE_SPEED &&
          dotToPointer < SETTLE_DIST &&
          ringToDot < SETTLE_DIST
        ) {
          // Stopped — all three positions share the exact target.
          dotX = pointerTargetX;
          dotY = pointerTargetY;
          ringX = pointerTargetX;
          ringY = pointerTargetY;
        } else {
          const speedT = Math.min(smoothSpeed / 22, 1);

          // Stage 1: fast follower — small visible lag (≈4–8px).
          // equilibrium lag ≈ frameSpeed / lerp
          const dotLerp = 0.55 - speedT * 0.12; // ~0.55 slow … ~0.43 fast
          dotX += (pointerTargetX - dotX) * dotLerp;
          dotY += (pointerTargetY - dotY) * dotLerp;
          ({ x: dotX, y: dotY } = clampToward(
            dotX,
            dotY,
            pointerTargetX,
            pointerTargetY,
            MAX_DOT_TRAIL_PX
          ));

          // Stage 2: slower follower of the dot — preserves outer-ring trail feel.
          const ringLerp = 0.22 - speedT * 0.1; // ~0.22 slow … ~0.12 fast
          ringX += (dotX - ringX) * ringLerp;
          ringY += (dotY - ringY) * ringLerp;
          ({ x: ringX, y: ringY } = clampToward(
            ringX,
            ringY,
            dotX,
            dotY,
            MAX_RING_TRAIL_PX
          ));
        }
      }

      place(dotRef.current, dotX, dotY);
      place(ringRef.current, ringX, ringY);
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver, true);
    document.addEventListener("pointerout", handlePointerOut, true);

    loop();

    return () => {
      html.classList.remove("vanae-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver, true);
      document.removeEventListener("pointerout", handlePointerOut, true);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="vanae-cursor fixed inset-0 pointer-events-none z-[999999] opacity-0"
    >
      <div
        ref={ringRef}
        className="vanae-cursor-ring absolute top-0 left-0 rounded-full"
      />
      <div
        ref={dotRef}
        className="vanae-cursor-dot absolute top-0 left-0 rounded-full bg-gold"
      />
    </div>
  );
}
