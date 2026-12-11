import type { Metadata } from "next";
import {
  buildPageMetadata,
  getBreadcrumbJsonLd,
  getDoctorServicesJsonLd,
} from "@/lib/seo";
import { DoctorTransportationExperience } from "@/components/doctor/DoctorTransportationExperience";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Doctor & Healthcare Professional Transportation in Hyderabad — Omkar Travels",
  description:
    "Daily home-to-hospital cab services for doctors, monthly commuter plans, medical conference travel, and hospital staff buses in Kompally and across Hyderabad.",
  path: "/doctor-transportation",
  image: "/images/services/doctor-hero.webp",
});

export default function DoctorTransportationPage() {
  const doctorJsonLd = getDoctorServicesJsonLd();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Doctor Transportation", path: "/doctor-transportation" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <DoctorTransportationExperience />
    </>
  );
}

