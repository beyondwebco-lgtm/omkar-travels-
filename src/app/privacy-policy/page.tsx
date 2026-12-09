import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Omkar Travels static website regarding booking and contact enquiry information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        kicker="Legal"
        title="Privacy Policy"
        description={`How ${BUSINESS_CONFIG.brandName} handles enquiry details submitted on this website.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-off-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-pure-white border border-navy/10 p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-charcoal/85">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                1. Overview
              </h2>
              <p>
                {BUSINESS_CONFIG.brandName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
                or &ldquo;us&rdquo;), located at {BUSINESS_CONFIG.address.full},
                operates this website to provide information about our passenger
                transportation fleet and enable direct booking enquiries.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                2. Information You Provide in Enquiry Forms
              </h2>
              <p>
                When you use our Quick Booking or Contact enquiry forms, details
                such as your name, mobile number, pickup/drop locations, travel
                dates, passenger count, and vehicle selection are validated
                directly in your browser and formatted into a WhatsApp message
                addressed to {BUSINESS_CONFIG.phoneDisplay}. This static website
                does not maintain a user account system or online database that
                stores form submissions on a server.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                3. Third-Party Services
              </h2>
              <p>
                Choosing to send an enquiry via WhatsApp or opening directions
                via Google Maps redirects you to those external platforms, which
                are governed by their respective privacy policies.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy mb-2">
                4. Contact for Privacy Questions
              </h2>
              <p>
                For any questions regarding this Privacy Policy, please contact{" "}
                {BUSINESS_CONFIG.brandName} at{" "}
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="font-semibold text-brand-blue underline"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>{" "}
                or{" "}
                <a
                  href={BUSINESS_CONFIG.secondaryPhoneHref}
                  className="font-semibold text-brand-blue underline"
                >
                  {BUSINESS_CONFIG.secondaryPhoneDisplay}
                </a>{" "}
                or visit {BUSINESS_CONFIG.address.compact}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
