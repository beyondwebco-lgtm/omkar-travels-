import type { Metadata } from "next";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getWeddingServicesJsonLd,
} from "@/lib/seo";
import { WeddingEventsExperience } from "@/components/wedding/WeddingEventsExperience";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Wedding Car Rentals & Luxury Event Transportation in Hyderabad — Omkar Travels",
  description:
    "Book luxury wedding cars in Hyderabad including Bentley, Jaguar XJL, Jaguar XF, Mercedes-Benz, BMW, Audi, and Toyota Fortuner, plus floral car decoration enquiries and wedding guest buses from Omkar Travels, Kompally.",
  path: "/wedding-events",
  image: "/images/services/wedding-hero-palace.webp",
});

export default function WeddingEventsPage() {
  const weddingJsonLd = getWeddingServicesJsonLd();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Luxury & Events", path: "/luxury-events" },
    { name: "Weddings & Special Occasions", path: "/wedding-events" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <WeddingEventsExperience />
    </>
  );
}

