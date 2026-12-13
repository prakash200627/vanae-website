import { siteContent } from "@/data/siteContent";

/**
 * Standalone overview facts — brochure-approved projectDetails only.
 */
export default function ProjectFactsBand() {
  const { overview, branding } = siteContent;

  return (
    <section
      className="bg-forest text-ivory border-b border-white/10"
      aria-labelledby="project-facts-heading"
    >
      <div className="vanae-container py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-gold mb-2">
              {branding.tagline}
            </p>
            <h2
              id="project-facts-heading"
              className="font-serif text-fluid-xl md:text-fluid-2xl text-ivory tracking-tight"
            >
              Project facts
            </h2>
          </div>
          <p className="font-sans text-sm text-ivory/70 max-w-md">
            {overview.badge}
          </p>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 border border-white/10 list-none m-0 p-0">
          {overview.projectDetails.map((detail) => (
            <li
              key={detail.label}
              className="bg-forest-deep/60 px-4 py-5 sm:px-5 sm:py-6"
            >
              <p className="font-serif text-xl sm:text-2xl text-ivory tracking-tight">
                {detail.value}
              </p>
              <p className="mt-2 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ivory/55">
                {detail.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
