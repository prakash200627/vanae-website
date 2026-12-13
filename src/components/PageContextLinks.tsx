import Link from "next/link";

/**
 * Small contextual links for standalone SEO pages only.
 * Not used on the continuous homepage.
 */
export default function PageContextLinks({
  links,
  tone = "light",
}: {
  links: { href: string; label: string }[];
  tone?: "light" | "dark";
}) {
  if (!links.length) return null;

  const linkClass =
    tone === "dark"
      ? "font-sans text-[11px] uppercase tracking-[0.2em] text-ivory/65 hover:text-gold transition-colors duration-300 motion-reduce:transition-none"
      : "font-sans text-[11px] uppercase tracking-[0.2em] text-forest/85 hover:text-gold transition-colors duration-300 motion-reduce:transition-none";

  return (
    <nav
      aria-label="Related pages"
      className="flex flex-wrap items-center gap-x-1 gap-y-2"
    >
      {links.map((link, index) => (
        <span key={link.href} className="inline-flex items-center">
          {index > 0 ? (
            <span
              className={`mx-3 h-3 w-px ${
                tone === "dark" ? "bg-white/20" : "bg-forest/20"
              }`}
              aria-hidden="true"
            />
          ) : null}
          <Link href={link.href} className={linkClass}>
            {link.label}
          </Link>
        </span>
      ))}
    </nav>
  );
}
