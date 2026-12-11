import type { Metadata } from "next";
import {
  buildPageMetadata,
  getAirportServicesJsonLd,
  getBreadcrumbJsonLd,
} from "@/lib/seo";
import { AirportTransfersExperience } from "@/components/airport/AirportTransfersExperience";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Hyderabad Airport Pickup & Drop Service | RGIA Shamshabad Transfers — Omkar Travels",
  description:
    "Book Hyderabad Airport taxi service, Innova Crysta & Luxury Airport Transfers, Tempo Traveller airport pickup, and group transportation to and from Rajiv Gandhi International Airport (RGIA), Shamshabad.",
  path: "/airport-transfers",
  image: "/images/services/airport-hero.webp",
});

export default function AirportTransfersPage() {
  const airportJsonLd = getAirportServicesJsonLd();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Airport Transfers", path: "/airport-transfers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(airportJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <AirportTransfersExperience />
    </>
  );
}
