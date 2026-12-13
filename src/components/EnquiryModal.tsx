"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { gsap } from "gsap";
import EnquiryForm from "@/components/EnquiryForm";
import { MOTION, prefersReducedMotion } from "@/lib/motion";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  formTitle?: string;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input:not([disabled]), select, [tabindex]:not([tabindex="-1"])';

export default function EnquiryModal({
  isOpen,
  onClose,
  title = "Enquire about Vanae",
  formTitle = "Your enquiry",
  triggerRef,
}: EnquiryModalProps) {
  const isRegisterFlow = /register/i.test(`${title} ${formTitle}`);
  const submitLabel = isRegisterFlow ? "Register interest" : "Send enquiry";

  const dialogRef = useRef<HTMLDivElement>(null);
  const panelAnimRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen || !panelAnimRef.current || prefersReducedMotion()) return;
    const backdrop = dialogRef.current?.querySelector("[data-enquiry-backdrop]");
    const panel = panelAnimRef.current;
    const ctx = gsap.context(() => {
      if (backdrop) {
        gsap.fromTo(
          backdrop,
          { opacity: 0 },
          { opacity: 1, duration: MOTION.durationModal, ease: MOTION.ease }
        );
      }
      gsap.fromTo(
        panel,
        { opacity: 0, y: 18, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: MOTION.durationModal + 0.05,
          ease: MOTION.easeSoft,
        }
      );
    });
    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setFormKey((k) => k + 1);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backgroundTargets = [
      document.querySelector("main"),
      document.querySelector('aside[aria-label="Contact"]'),
      document.querySelector('aside[aria-label="Floating quick actions"]'),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);

    backgroundTargets.forEach((el) => el.setAttribute("inert", ""));

    const timer = window.setTimeout(() => {
      const firstField = dialogRef.current?.querySelector<HTMLElement>(
        "input:not([type=hidden]), textarea, button"
      );
      (firstField ?? closeButtonRef.current)?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => {
        const style = window.getComputedStyle(el);
        return style.visibility !== "hidden" && style.display !== "none";
      });

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const triggerEl = triggerRef?.current ?? null;

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      backgroundTargets.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", handleKeyDown);
      triggerEl?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen || !mounted) return null;

  const dialog = (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-heading"
      className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto"
    >
      <div
        data-enquiry-backdrop
        onClick={onClose}
        className="fixed inset-0 bg-forest-nearBlack/70 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div
        ref={panelAnimRef}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-lg my-auto bg-ivory-soft border border-ivory-border rounded-2xl p-5 sm:p-7 md:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.35)] text-charcoal"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full border border-ivory-border bg-white/90 hover:bg-forest text-charcoal hover:text-ivory-soft flex items-center justify-center transition-colors shadow-sm z-20 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="pr-10 mb-4 sm:mb-5">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-gold-dark font-semibold block mb-1">
            VANAE RESIDENCES
          </span>
          <h2
            id="enquiry-modal-heading"
            className="font-serif text-2xl sm:text-3xl text-charcoal font-normal tracking-tight leading-snug"
          >
            {title}
          </h2>
          <div
            className="h-px w-12 sm:w-16 bg-gold/50 mt-2.5 sm:mt-3"
            aria-hidden="true"
          />
        </div>

        <EnquiryForm
          key={formKey}
          formTitle={formTitle}
          submitLabel={submitLabel}
          onSuccess={() => {
            window.setTimeout(() => onClose(), 2400);
          }}
        />
      </div>
    </div>
  );

  return createPortal(dialog, document.body);
}
