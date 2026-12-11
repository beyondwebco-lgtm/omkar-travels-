import { Suspense } from "react";
import type { Metadata } from "next";
import { buildPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { FleetPageClient } from "@/components/fleet/FleetPageClient";
import { FleetSection } from "@/components/fleet/FleetSection";
import { BookingProcessSection } from "@/components/home/BookingProcessSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Fleet — Cars, Innova Crysta, Tempo Travellers & Luxury Buses",
  description:
    "Explore the Omkar Travels vehicle catalogue in Kompally, Hyderabad: Maruti Swift Dzire, Toyota Etios, Toyota Innova 7+1, Innova Crysta 6+1 & 7+1, Tempo Traveller 12+1 & 16+1, SML Ultra Luxury Bus 21+1 & 27+1, 40-Seater & 50-Seater buses.",
  path: "/fleet",
  image: "/images/services/hero-innova-crysta.webp",
});

export default function FleetPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Fleet", path: "/fleet" },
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
        kicker="Vehicle Catalogue"
        title="Our Fleet in Hyderabad"
        description="Browse all 18 passenger vehicle configurations—from comfortable city sedans, SUVs, Tempo Travellers, and buses to Luxury & Event Cars."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Fleet" }]}
      />

      <Suspense fallback={<FleetSection showHeading={false} />}>
        <FleetPageClient />
      </Suspense>

      <BookingProcessSection />
    </>
  );
}
