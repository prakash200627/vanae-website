/**
 * Premium designed category panel when no approved photograph is available.
 * Never shows placeholder / pending copy.
 */
export default function AmenityCategoryPanel({
  tone,
  eyebrow,
  title,
  detail,
}: {
  tone: "light" | "dark";
  eyebrow: string;
  title: string;
  detail: string;
}) {
  const isDark = tone === "dark";

  return (
    <div
      data-reveal="image"
      className={`relative aspect-[4/5] overflow-hidden rounded-none border flex flex-col justify-end p-6 sm:p-8 ${
        isDark
          ? "bg-forest-deep/80 border-white/10"
          : "bg-sage/50 border-ivory-border"
      }`}
      role="img"
      aria-label={`${title}. ${detail}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${
          isDark
            ? "bg-[radial-gradient(ellipse_at_top_left,rgba(195,150,99,0.18),transparent_55%)]"
            : "bg-[radial-gradient(ellipse_at_top_left,rgba(13,90,70,0.12),transparent_55%)]"
        }`}
        aria-hidden="true"
      />
      <div className="relative">
        <p
          className={`font-sans text-[10px] uppercase tracking-[0.28em] mb-3 ${
            isDark ? "text-gold" : "text-forest"
          }`}
        >
          {eyebrow}
        </p>
        <p
          className={`font-serif text-2xl sm:text-3xl tracking-tight max-w-[14rem] ${
            isDark ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </p>
        <span
          className={`mt-5 block h-px w-12 ${isDark ? "bg-gold/55" : "bg-forest/40"}`}
          aria-hidden="true"
        />
        <p
          className={`mt-4 font-sans text-[11px] uppercase tracking-[0.18em] ${
            isDark ? "text-ivory/60" : "text-stone"
          }`}
        >
          {detail}
        </p>
      </div>
    </div>
  );
}
