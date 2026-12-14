import { Suspense } from "react";
import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { BookNowClient } from "@/components/booking/BookNowClient";
import { QuickBookingForm } from "@/components/booking/QuickBookingForm";
import { BookingProcessSection } from "@/components/home/BookingProcessSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Your Ride — Request a Travel Quote",
  description:
    "Submit your journey details to request availability and a travel quotation from Omkar Travels in Kompally, Hyderabad via WhatsApp.",
  path: "/book-now",
  image: "/images/services/hero-innova-crysta.webp",
});

export default function BookNowPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book Your Ride", path: "/book-now" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageBanner
        kicker="Booking Enquiry"
        title="Book Your Ride With Omkar Travels"
        description="Complete the enquiry form below to generate a structured quotation request directly on WhatsApp (+91 95505 51342)."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Book Your Ride" }]}
        bookHref="#booking-form"
        bookLabel="Fill Booking Form"
      />

      <section
        id="booking-form"
        className="py-12 sm:py-16 bg-off-white px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<QuickBookingForm />}>
            <BookNowClient />
          </Suspense>
        </div>
      </section>

      <BookingProcessSection />
    </>
  );
}
