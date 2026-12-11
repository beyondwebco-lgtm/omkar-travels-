import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getServicesJsonLd,
} from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { ServicesSection } from "@/components/home/ServicesSection";
import { BookingProcessSection } from "@/components/home/BookingProcessSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Services — Car Rentals, Airport Transfers & Group Coaches",
  description:
    "Explore transportation services from Omkar Travels in Hyderabad: local car rentals, outstation trips, airport transfers, corporate travel, weddings, family tours, luxury buses, and events.",
  path: "/services",
  image: "/images/services/hero-sedan.webp",
});

export default function ServicesPage() {
  const servicesJsonLd = getServicesJsonLd();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        kicker="Our Services"
        title="Transportation Designed Around Your Schedule"
        description="From everyday local car rentals in Hyderabad to coordinated wedding, corporate, and group coach travel."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <ServicesSection showHeader={false} />

      <div className="bg-pure-white pb-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-navy text-pure-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              Need a custom quote for your upcoming travel?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-pure-white/75 max-w-2xl">
              Share your itinerary, preferred vehicle category, and passenger
              count to receive availability and quotation details directly.
            </p>
          </div>
          <Link
            href="/book-now"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors shrink-0"
          >
            <span>Book Your Ride</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <BookingProcessSection />
    </>
  );
}
