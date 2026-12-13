"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteContent } from "@/data/siteContent";

/**
 * Technical specifications as a scannable accordion.
 * Preserves full brochure wording — no summarisation.
 */
export default function SpecsAccordion() {
  const { specifications } = siteContent;
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      className="bg-ivory text-charcoal border-t border-ivory-border"
      aria-labelledby="specifications-heading"
    >
      <div className="vanae-container vanae-section">
        <p className="font-sans text-xs tracking-[0.28em] uppercase text-forest font-semibold mb-3">
          {specifications.tag}
        </p>
        <h2
          id="specifications-heading"
          className="font-serif text-fluid-xl md:text-fluid-2xl tracking-tight mb-3"
        >
          {specifications.heading}
        </h2>
        <p className="font-sans text-sm text-stone max-w-2xl mb-8 md:mb-10">
          {specifications.subheading}
        </p>

        <div className="border-t border-ivory-border">
          {specifications.categories.map((category, index) => {
            const open = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-btn-${index}`;

            return (
              <div key={category.title} className="border-b border-ivory-border">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="w-full flex items-center justify-between gap-4 py-4 md:py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                  >
                    <span className="font-serif text-base md:text-lg text-charcoal tracking-tight">
                      {category.title}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-forest transition-transform duration-200 motion-reduce:transition-none ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className={open ? "pb-5 md:pb-6" : undefined}
                >
                  {open ? (
                    <ul className="space-y-2.5 font-sans text-sm text-stone list-none m-0 p-0 max-w-3xl">
                      {category.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-forest shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
