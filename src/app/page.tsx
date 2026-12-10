import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { QuickBookingForm } from "@/components/booking/QuickBookingForm";
import { FleetSection } from "@/components/fleet/FleetSection";
import { LuxuryEventsSection } from "@/components/luxury/LuxuryEventsSection";
import { HomeWeddingSection } from "@/components/wedding/HomeWeddingSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HomeAirportSection } from "@/components/airport/HomeAirportSection";
import { HomeDoctorSection } from "@/components/doctor/HomeDoctorSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FounderProfileSection } from "@/components/home/FounderProfileSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { BookingProcessSection } from "@/components/home/BookingProcessSection";
import { DestinationsSection } from "@/components/home/DestinationsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { buildPageMetadata, getServicesJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Omkar Travels | Car Rentals, Innova Crysta, Tempo Traveller & Luxury Bus Rental in Kompally, Hyderabad",
  description:
    "Serving your travel needs since 2006. Book sedans, Toyota Innova Crysta (6+1 & 7+1), luxury event cars, 12+1 & 16+1 Tempo Travellers, SML Ultra Luxury Buses, and 40 & 50-seater buses with Omkar Travels in Kompally, Hyderabad.",
  path: "/",
});

export default function HomePage() {
  const servicesJsonLd = getServicesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesJsonLd),
        }}
      />

      <HeroSection />

      {/* Quick Booking Enquiry Card Overlapping Hero */}
      <section
        id="quick-booking"
        aria-label="Quick Booking Enquiry"
        className="relative z-20 -mt-12 sm:-mt-16 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <QuickBookingForm />
        </div>
      </section>

      <FleetSection />
      <LuxuryEventsSection />
      <HomeWeddingSection />
      <ServicesSection />
      <HomeAirportSection />
      <HomeDoctorSection />
      <AboutSection />
      <FounderProfileSection />
      <WhyChooseSection />
      <BookingProcessSection />
      <DestinationsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
