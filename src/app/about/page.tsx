import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Calendar, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { FounderProfileSection } from "@/components/home/FounderProfileSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Omkar Travels | Kompally, Hyderabad",
  description:
    "Learn about Omkar Travels, established in 2006 by P. Sahadev Reddy in Kompally, Hyderabad. Two decades of travel excellence, registered under the Telangana Shops & Establishments Act, 1988.",
  path: "/about",
  image: "/images/services/about-fleet.webp",
});

export default function AboutPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      <PageBanner
        kicker="About Us · Since 2006"
        title="Your Journey, Our Commitment."
        description="Established in 2006 and serving your travel needs in Kompally, Hyderabad, Telangana — bringing two decades of travel excellence and registered passenger transportation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <AboutSection />

      <FounderProfileSection />

      {/* Verified Registration & Business Facts */}
      <section className="py-14 bg-pure-white border-y border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-off-white p-6 border border-navy/10">
              <Building2 className="h-6 w-6 text-brand-blue mb-3" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Founder
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-navy">
                {BUSINESS_CONFIG.founder}
              </p>
              <p className="mt-1 text-xs text-muted">
                {BUSINESS_CONFIG.experienceHighlight}
              </p>
            </div>

            <div className="rounded-2xl bg-off-white p-6 border border-navy/10">
              <Calendar className="h-6 w-6 text-brand-blue mb-3" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Established
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-navy">
                Established in {BUSINESS_CONFIG.establishedYear} ({BUSINESS_CONFIG.establishedLabel})
              </p>
              <p className="mt-1 text-xs text-muted">
                Official Registration Date: {BUSINESS_CONFIG.commencementDate}
              </p>
            </div>

            <div className="rounded-2xl bg-off-white p-6 border border-navy/10">
              <ShieldCheck className="h-6 w-6 text-brand-blue mb-3" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Registered Under
              </p>
              <p className="mt-1 font-heading text-base font-bold text-navy">
                {BUSINESS_CONFIG.registrationAct}
              </p>
              <p className="mt-1 text-xs text-muted">
                Reg. No: {BUSINESS_CONFIG.registrationNumber}
              </p>
            </div>

            <div className="rounded-2xl bg-off-white p-6 border border-navy/10">
              <MapPin className="h-6 w-6 text-brand-blue mb-3" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Location
              </p>
              <p className="mt-1 font-heading text-base font-bold text-navy">
                {BUSINESS_CONFIG.locationShort}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-navy text-pure-white p-6 sm:p-8">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold">
                Ready to plan your next trip from Hyderabad?
              </h2>
              <p className="mt-1 text-sm text-pure-white/75">
                Explore our 18 vehicle models across sedans, SUVs, Tempo
                Travellers, luxury buses, and Luxury &amp; Event Cars.
              </p>
            </div>
            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
            >
              <span>Explore Our Fleet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseSection />
    </>
  );
}
