import Link from "next/link";

/**
 * Small editorial text link to a detailed SEO route.
 * Homepage sections and SEO cross-nav share this treatment.
 */
export default function SeoDetailLink({
  href,
  children,
  tone = "light",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark" | "gold";
  className?: string;
}) {
  const toneClass =
    tone === "dark"
      ? "text-ivory/70 hover:text-gold"
      : tone === "gold"
        ? "text-gold hover:text-ivory"
        : "text-forest hover:text-gold";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 rounded-sm ${toneClass} ${className}`}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}
