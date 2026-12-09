import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Website Terms & Conditions for Omkar Travels in Kompally, Hyderabad.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms & Conditions", path: "/terms-and-conditions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        kicker="Legal"
        title="Terms & Conditions"
        description={`Terms governing the use of the ${BUSINESS_CONFIG.brandName} website and booking enquiries.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-off-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-pure-white border border-navy/10 p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-charcoal/85">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                1. Enquiry-Only Website
              </h2>
              <p>
                This website is an informational and booking-enquiry platform
                for {BUSINESS_CONFIG.brandName}. Submitting an enquiry form or
                generating a WhatsApp message constitutes a request for a
                quotation and availability check—not an automated or confirmed
                booking.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                2. Quotations, Availability & Trip Terms
              </h2>
              <p>
                Vehicle availability, trip routes, quotations, and applicable
                booking terms are discussed and confirmed directly between the
                traveller and the {BUSINESS_CONFIG.brandName} team via phone or
                WhatsApp ({BUSINESS_CONFIG.phoneDisplay} /{" "}
                {BUSINESS_CONFIG.secondaryPhoneDisplay}) prior to trip
                commencement.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                3. Accuracy of Information Provided
              </h2>
              <p>
                Travellers are requested to provide accurate passenger counts,
                pickup/drop locations, and journey dates so that an appropriate
                vehicle category and quotation can be shared.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                4. Business Registration
              </h2>
              <p>
                {BUSINESS_CONFIG.brandName} is registered under the{" "}
                {BUSINESS_CONFIG.registrationAct} (Registration Number:{" "}
                {BUSINESS_CONFIG.registrationNumber}), with registered office at{" "}
                {BUSINESS_CONFIG.address.full}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
