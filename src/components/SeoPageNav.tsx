import Link from "next/link";
import PageContextLinks from "@/components/PageContextLinks";

/**
 * Compact cross-navigation for standalone SEO marketing routes.
 * Jade forest surface sits between page content and the darker ink footer.
 * Always includes a clear return path to the homepage.
 */
export default function SeoPageNav({
  links,
}: {
  links: { href: string; label: string }[];
  /** @deprecated Always dark jade — kept optional for call-site compatibility. */
  tone?: "light" | "dark";
}) {
  return (
    <nav
      aria-label="Related pages"
      className="bg-forest-jade text-ivory-soft border-t border-white/10"
    >
      <div className="vanae-container py-6 md:py-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageContextLinks links={links} tone="dark" />
        <Link
          href="/"
          className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold hover:text-ivory transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm"
        >
          ← Back to homepage
        </Link>
      </div>
    </nav>
  );
}
