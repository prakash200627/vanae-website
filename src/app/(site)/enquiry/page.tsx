import EnquiryForm from "@/components/EnquiryForm";
import SeoPageNav from "@/components/SeoPageNav";
import { BreadcrumbJsonLd } from "@/components/MarketingJsonLd";
import { siteContent } from "@/data/siteContent";
import { pageMetadata } from "@/lib/pageMetadata";

/** Document title / OG. Visible H1 uses enquiry.heading. */
const metaTitle = "Enquire About VANAE | 3 & 4 BHK Residences in Kollur";
const metaDescription =
  "Share a few details when you are ready. Our team responds personally — there is no public phone or email published on this site.";

export const metadata = pageMetadata({
  title: metaTitle,
  description: metaDescription,
  path: "/enquiry",
  absoluteTitle: true,
});

export default function EnquiryPage() {
  const { enquiry } = siteContent;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Enquiry", path: "/enquiry" },
        ]}
      />

      <section
        className="bg-forest text-ivory-soft border-b border-white/10"
        aria-labelledby="enquiry-page-title"
      >
        <div className="vanae-container py-10 md:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            <div className="lg:col-span-5 space-y-5 md:space-y-6">
              <p className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                Enquiry
              </p>
              <h1
                id="enquiry-page-title"
                className="font-serif font-normal tracking-tight text-fluid-2xl md:text-fluid-3xl leading-[1.12] text-ivory-soft"
              >
                {enquiry.heading}
              </h1>
              <p className="font-sans text-sm md:text-[15px] leading-[1.7] text-ivory/72 max-w-md">
                Share a few details and our team will respond personally about
                VANAE.
              </p>

              <div className="pt-2 space-y-5 border-t border-white/12 max-w-sm">
                <p className="m-0 flex flex-nowrap items-baseline gap-x-2 sm:gap-x-2.5 whitespace-nowrap">
                  <span className="font-serif text-[1.375rem] sm:text-2xl md:text-[1.75rem] tracking-tight text-ivory-soft leading-none">
                    VANAE
                  </span>
                  <span className="font-sans text-[8px] sm:text-[10px] md:text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] md:tracking-[0.28em] text-gold/85 leading-none">
                    By Elegans Nestmakers
                  </span>
                </p>
                <dl className="space-y-3">
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold/80 mb-1">
                      Project location
                    </dt>
                    <dd className="font-sans text-sm text-ivory/75">
                      Kollur Exit 2, Hyderabad
                    </dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[10px] uppercase tracking-[0.2em] text-gold/80 mb-1">
                      Residences
                    </dt>
                    <dd className="font-sans text-sm text-ivory/75">
                      3 &amp; 4 BHK residences
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-ivory-soft text-charcoal border border-ivory-border p-5 sm:p-7 md:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
                <EnquiryForm formTitle="Your enquiry" submitLabel="Send enquiry" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <SeoPageNav
        links={[
          { href: "/overview", label: "Overview" },
          { href: "/amenities", label: "Amenities" },
          { href: "/floor-plans", label: "Floor plans" },
          { href: "/location", label: "Location" },
        ]}
      />
    </>
  );
}
