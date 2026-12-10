export const BUSINESS_CONFIG = {
  brandName: "Omkar Travels",
  legalEntity: "Omkar Travels",
  founder: "P. Sahadev Reddy",
  founderDesignation: "Founder, Omkar Travels",
  founderPortrait: "/images/founder/founder-portrait.webp" as string | null,
  establishedYear: "2006",
  establishedLabel: "Since 2006",
  experienceHighlight: "20+ Years of Travel Experience",
  tagline: "Every Journey. Every Destination.",
  subTagline: "Travel Better with Omkar Travels.",
  phoneDisplay: "+91 98665 96584",
  phoneHref: "tel:+919866596584",
  secondaryPhoneDisplay: "+91 95505 51342",
  secondaryPhoneHref: "tel:+919550551342",
  phones: [
    { display: "+91 98665 96584", href: "tel:+919866596584" },
    { display: "+91 95505 51342", href: "tel:+919550551342" },
  ],
  whatsappNumber: "919866596584",
  whatsappDisplay: "+91 98665 96584",
  secondaryWhatsappNumber: "919550551342",
  secondaryWhatsappDisplay: "+91 95505 51342",
  whatsappContacts: [
    { number: "919866596584", display: "+91 98665 96584" },
    { number: "919550551342", display: "+91 95505 51342" },
  ],
  locationShort: "Kompally, Hyderabad, Telangana",
  commencementDate: "9 November 2026",
  registrationAct: "Telangana Shops & Establishments Act, 1988",
  registrationNumber: "SEA/MED/ALO/QB/1432695/2026",
  address: {
    line1: "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor",
    line2: "D-Mart Backside, Kompally",
    city: "Hyderabad",
    postalCode: "500055",
    state: "Telangana",
    country: "India",
    full: "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally, Hyderabad – 500055, Telangana, India.",
    compact:
      "H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally, Hyderabad – 500055, Telangana.",
  },
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=NCL+Enclave+D-Mart+Backside+Kompally+Hyderabad+500055+Telangana+India",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://omkartravels.in",
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Luxury & Events", href: "/luxury-events" },
  { label: "Services", href: "/services" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact", href: "/contact" },
] as const;

export const TRIP_TYPES = [
  "Local Trip",
  "Outstation Trip",
  "Airport Transfer",
  "Round Trip",
  "One-Way Trip",
  "Group Travel",
] as const;

export type TripType = (typeof TRIP_TYPES)[number];

export const LUXURY_EVENT_TYPES = [
  "Wedding Car Rentals",
  "Engagements & Receptions",
  "Corporate Events",
  "VIP Transportation",
  "Birthday & Anniversary Celebrations",
  "Pre-Wedding Photoshoots",
  "Special Occasions",
] as const;

export type LuxuryEventType = (typeof LUXURY_EVENT_TYPES)[number];

export const LUXURY_DURATION_OPTIONS = [
  "4 Hours",
  "8 Hours",
  "12 Hours / Full Day",
  "Multi-Day Event",
  "Custom Duration (Specify in Notes)",
] as const;
