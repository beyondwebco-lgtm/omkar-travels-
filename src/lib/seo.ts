import type { Metadata } from "next";
import { BUSINESS_CONFIG, LUXURY_EVENT_TYPES } from "@/config/business";
import { AIRPORT_SERVICES } from "@/config/airport";
import { SERVICES } from "@/config/services";
import { WEDDING_SERVICES } from "@/config/wedding";
import { DOCTOR_SERVICES } from "@/config/doctor";
import type { Vehicle } from "@/config/fleet";

export const SITE_KEYWORDS = [
  "Omkar Travels Hyderabad",
  "Travels in Kompally",
  "Car rentals in Kompally",
  "Car rentals Hyderabad",
  "Innova Crysta rental Hyderabad",
  "Tempo Traveller rental Hyderabad",
  "Luxury bus rental Hyderabad",
  "12-seater Tempo Traveller Hyderabad",
  "16-seater Tempo Traveller Hyderabad",
  "40-seater bus rental Hyderabad",
  "50-seater bus rental Hyderabad",
  "Group transportation Hyderabad",
  "Luxury car rental Hyderabad",
  "Wedding car rental Hyderabad",
  "Toyota Fortuner rental Hyderabad",
  "BMW Audi Mercedes Bentley rental Hyderabad",
  "Jaguar XF XJL wedding car Hyderabad",
  "VIP corporate car rental Kompally",
  "Hyderabad Airport Taxi Service",
  "Rajiv Gandhi International Airport Pickup and Drop",
  "Hyderabad Airport Car Rentals",
  "Airport Taxi Kompally",
  "Innova Airport Transfer Hyderabad",
  "Luxury Airport Transfers Hyderabad",
  "Tempo Traveller Airport Pickup Hyderabad",
  "Corporate Airport Transportation Hyderabad",
  "Shamshabad Airport Cab Service",
  "Wedding car rentals Hyderabad",
  "Luxury wedding cars Hyderabad",
  "Bride and groom car rental Hyderabad",
  "Bentley wedding car rental Hyderabad",
  "Jaguar wedding car rental Hyderabad",
  "Mercedes-Benz wedding car rental Hyderabad",
  "BMW wedding car rental Hyderabad",
  "Luxury event car rentals Hyderabad",
  "Wedding car rentals Kompally",
  "Wedding guest transportation Hyderabad",
  "Wedding bus rentals Hyderabad",
  "Corporate event car rentals Hyderabad",
  "Doctor Transportation Services Hyderabad",
  "Doctor Cab Services Hyderabad",
  "Hospital Staff Transportation Hyderabad",
  "Daily Cab Services for Doctors",
  "Monthly Cab Services for Doctors Hyderabad",
  "Medical Professional Transportation Hyderabad",
  "Hospital Employee Transportation",
  "Medical Conference Transportation Hyderabad",
  "Doctor Transportation Services Kompally",
  "Healthcare Corporate Transportation Hyderabad",
];

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/services/hero-innova-crysta.webp",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const canonicalUrl = `${BUSINESS_CONFIG.siteUrl}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    keywords: SITE_KEYWORDS,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_CONFIG.brandName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          width: 1280,
          height: 720,
          alt: `${BUSINESS_CONFIG.brandName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_CONFIG.brandName,
    description:
      "Serving your travel needs since 2006. Registered car rental, passenger transportation, luxury event car, Tempo Traveller, and bus rental service in Kompally, Hyderabad, Telangana.",
    foundingDate: BUSINESS_CONFIG.establishedYear,
    url: BUSINESS_CONFIG.siteUrl,
    telephone: BUSINESS_CONFIG.phoneDisplay,
    contactPoint: BUSINESS_CONFIG.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.display,
      contactType: "customer service",
      areaServed: "IN",
    })),
    founder: {
      "@type": "Person",
      name: BUSINESS_CONFIG.founder,
      jobTitle: BUSINESS_CONFIG.founderDesignation,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500055",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
    image: `${BUSINESS_CONFIG.siteUrl}/images/services/hero-innova-crysta.webp`,
    hasMap: BUSINESS_CONFIG.mapsSearchUrl,
  };
}

export function getServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Passenger Transportation & Vehicle Rentals",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_CONFIG.brandName,
      telephone: BUSINESS_CONFIG.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500055",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "Place",
      name: "Hyderabad and Telangana",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Omkar Travels Services",
      itemListElement: [
        ...SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
        ...LUXURY_EVENT_TYPES.map((evt) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: evt,
            description: `Luxury and event vehicle enquiry service for ${evt} in Hyderabad.`,
          },
        })),
      ],
    },
  };
}

export function getVehicleJsonLd(vehicle: Vehicle) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${vehicle.name} Rental — ${BUSINESS_CONFIG.brandName}`,
    description: vehicle.fullDescription,
    serviceType: `${vehicle.categoryLabel} Rental`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_CONFIG.brandName,
      telephone: BUSINESS_CONFIG.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500055",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
    image: `${BUSINESS_CONFIG.siteUrl}${vehicle.image}`,
  };
}

export function getBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${BUSINESS_CONFIG.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function getAirportServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Hyderabad Airport Pickup & Drop Services — RGIA Shamshabad",
    description:
      "Airport pickup, airport drop, luxury transfers, corporate travel, and group airport transportation for Rajiv Gandhi International Airport (RGIA), Shamshabad, Hyderabad.",
    serviceType: "Airport Transportation Service",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_CONFIG.brandName,
      telephone: BUSINESS_CONFIG.phoneDisplay,
      foundingDate: BUSINESS_CONFIG.establishedYear,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500055",
        addressCountry: "IN",
      },
    },
    areaServed: [
      {
        "@type": "City",
        name: "Hyderabad",
      },
      {
        "@type": "Airport",
        name: "Rajiv Gandhi International Airport (RGIA), Shamshabad",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Omkar Travels Airport Transfer Services",
      itemListElement: AIRPORT_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}

export function getWeddingServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wedding & Special Event Luxury Car Rentals — Omkar Travels",
    description:
      "Luxury wedding car rentals, bride and groom cars, wedding guest buses, corporate events, and VIP vehicle transportation in Kompally and across Hyderabad.",
    serviceType: "Wedding & Special Event Vehicle Rental Service",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_CONFIG.brandName,
      telephone: BUSINESS_CONFIG.phoneDisplay,
      foundingDate: BUSINESS_CONFIG.establishedYear,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500055",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Omkar Travels Wedding & Event Services",
      itemListElement: WEDDING_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}

export function getDoctorServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Doctor & Healthcare Professional Transportation Services — Omkar Travels",
    description:
      "Regular passenger transportation services for doctors, medical professionals, healthcare seminars, and hospital staff in Kompally and across Hyderabad.",
    serviceType: "Healthcare Professional Passenger Transportation Service",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_CONFIG.brandName,
      telephone: BUSINESS_CONFIG.phoneDisplay,
      foundingDate: BUSINESS_CONFIG.establishedYear,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500055",
        addressCountry: "IN",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Omkar Travels Doctor Transportation Services",
      itemListElement: DOCTOR_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}
