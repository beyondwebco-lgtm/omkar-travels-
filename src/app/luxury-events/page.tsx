import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Diamond, Phone } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { buildPageMetadata, getBreadcrumbJsonLd, getServicesJsonLd } from "@/lib/seo";
import { LuxuryEventsSection } from "@/components/luxury/LuxuryEventsSection";
import { QuickBookingForm } from "@/components/booking/QuickBookingForm";
import { LUXURY_VEHICLES } from "@/config/fleet";

export const metadata: Metadata = buildPageMetadata({
  title: "Luxury & Event Cars — Weddings, VIP & Corporate Rentals in Hyderabad",
  description:
    "Explore Omkar Travels Luxury & Event Cars in Hyderabad: Toyota Fortuner, BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, Bentley, and other luxury cars on request for weddings, engagements, corporate events, and VIP transportation.",
  path: "/luxury-events",
  image: "/images/fleet/bentley.webp",
});

export default function LuxuryEventsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Luxury & Events", path: "/luxury-events" },
  ]);
  const servicesJsonLd = getServicesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      {/* Obsidian & Champagne Architectural Header */}
      <section className="relative bg-[#050507] text-pure-white pt-28 pb-14 sm:pt-34 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_10%,rgba(230,199,138,0.22),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#C9C3B8]">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="hover:text-[#EED29A] transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 text-white/35" aria-hidden="true" />
                <span className="text-[#EED29A] font-medium" aria-current="page">
                  Luxury &amp; Events
                </span>
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/35 bg-[#D8B673]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#EED29A] mb-4">
            <Diamond className="h-3 w-3 text-[#D8B673]" aria-hidden="true" />
            <span>Private Luxury &amp; Event Division</span>
          </div>

          <h1 className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-4xl leading-[1.06]">
            <span className="text-[#FAF6EE]">Grand Arrivals, </span>
            <span className="italic bg-gradient-to-r from-[#FAF0DC] via-[#E3C17D] to-[#BD9247] bg-clip-text text-transparent">
              Tailored for Every Milestone
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#C9C3B8]">
            Discover our premium collection of luxury vehicles for weddings,
            corporate events, celebrations and special occasions across
            Hyderabad.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/wedding-events"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-6 py-3 text-sm font-semibold text-[#050608] hover:brightness-105 transition-all"
            >
              <span>Explore Weddings &amp; Event Cars →</span>
            </Link>
            <Link
              href="#luxury-booking-form"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 px-6 py-3 text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673]/10 transition-colors"
            >
              <span>Request a Luxury Quote</span>
            </Link>
            <a
              href={BUSINESS_CONFIG.phoneHref}
              data-cta-location="luxury_hero"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-pure-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D8B673]" aria-hidden="true" />
              <span>Call {BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <LuxuryEventsSection isStandalonePage />

      <section
        id="luxury-booking-form"
        aria-label="Luxury & Event Vehicle Booking Enquiry"
        className="py-16 sm:py-22 bg-[#050507] px-4 sm:px-6 lg:px-8 border-t border-[#D8B673]/25"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8B673]">
              Private Reservation Desk
            </p>
            <h2 className="mt-2 font-luxury text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
              Request a Tailored Luxury Quote
            </h2>
          </div>
          <QuickBookingForm
            initialMode="luxury"
            initialLuxuryVehicleSlug={LUXURY_VEHICLES[0]?.slug}
          />
        </div>
      </section>
    </>
  );
}
