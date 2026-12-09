import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd, getServicesJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { LuxuryEventsSection } from "@/components/luxury/LuxuryEventsSection";
import { QuickBookingForm } from "@/components/booking/QuickBookingForm";
import { LUXURY_VEHICLES } from "@/config/fleet";

export const metadata: Metadata = buildPageMetadata({
  title: "Luxury & Event Cars — Weddings, VIP & Corporate Rentals in Hyderabad",
  description:
    "Explore Omkar Travels Luxury & Event Cars in Hyderabad: Toyota Fortuner, BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, Bentley, and other luxury cars on request for weddings, engagements, corporate events, and VIP transportation.",
  path: "/luxury-events",
  image: "/images/vehicles/bentley.webp",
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

      <PageBanner
        kicker="Luxury & Event Division"
        title="Arrive in Extraordinary Style"
        description="Discover our premium collection of luxury vehicles for weddings, corporate events, celebrations and special occasions."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Luxury & Events" },
        ]}
      />

      <LuxuryEventsSection isStandalonePage />

      <section
        id="luxury-booking-form"
        aria-label="Luxury & Event Vehicle Booking Enquiry"
        className="py-16 sm:py-20 bg-off-white px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <QuickBookingForm
            initialMode="luxury"
            initialLuxuryVehicleSlug={LUXURY_VEHICLES[0]?.slug}
          />
        </div>
      </section>
    </>
  );
}
