export const WEDDING_BOOKING_EVENT_TYPES = [
  "Wedding",
  "Engagement",
  "Reception",
  "Pre-Wedding Photoshoot",
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "VIP Event",
  "Film or Commercial Shoot",
  "Private Celebration",
  "Other",
] as const;

export type WeddingBookingEventType =
  (typeof WEDDING_BOOKING_EVENT_TYPES)[number];

export interface WeddingServiceCategory {
  id: string;
  numeral: string;
  title: string;
  description: string;
  categoryGroup: "wedding" | "celebration" | "corporate";
  iconName:
    | "Crown"
    | "Heart"
    | "Sparkles"
    | "Gem"
    | "Camera"
    | "Wine"
    | "Briefcase"
    | "ShieldCheck"
    | "Film"
    | "PartyPopper"
    | "Users"
    | "Bus";
}

export const WEDDING_SERVICES: WeddingServiceCategory[] = [
  {
    id: "luxury-wedding-cars",
    numeral: "01",
    title: "Luxury Wedding Car Rentals",
    description:
      "Prestigious luxury marques arranged for ceremonies, baraat processions, and formal wedding arrivals.",
    categoryGroup: "wedding",
    iconName: "Crown",
  },
  {
    id: "bride-groom-transport",
    numeral: "02",
    title: "Bride & Groom Transportation",
    description:
      "Serene, distinguished vehicles dedicated to the couple between venues, hotels, and ceremony halls.",
    categoryGroup: "wedding",
    iconName: "Heart",
  },
  {
    id: "bridal-entry-cars",
    numeral: "03",
    title: "Bridal Entry Cars",
    description:
      "Commanding flagship sedans and luxury cars designed to frame an unforgettable ceremonial entrance.",
    categoryGroup: "wedding",
    iconName: "Sparkles",
  },
  {
    id: "engagement-reception",
    numeral: "04",
    title: "Engagement & Reception Cars",
    description:
      "Refined luxury arrivals tailored for engagement rings, sangeet nights, and evening wedding receptions.",
    categoryGroup: "wedding",
    iconName: "Gem",
  },
  {
    id: "pre-wedding-photoshoot",
    numeral: "05",
    title: "Pre-Wedding Photoshoot Cars",
    description:
      "Signature luxury vehicles available on request for editorial couple shoots and destination portraits.",
    categoryGroup: "celebration",
    iconName: "Camera",
  },
  {
    id: "birthday-anniversary",
    numeral: "06",
    title: "Birthday & Anniversary Celebrations",
    description:
      "Memorable chauffeured luxury car enquiries for milestone birthdays, silver jubilees, and surprises.",
    categoryGroup: "celebration",
    iconName: "Wine",
  },
  {
    id: "corporate-events",
    numeral: "07",
    title: "Corporate Events",
    description:
      "Executive fleet coordination for annual summits, award galas, conferences, and board hospitality.",
    categoryGroup: "corporate",
    iconName: "Briefcase",
  },
  {
    id: "vip-executive",
    numeral: "08",
    title: "VIP & Executive Transportation",
    description:
      "Discreet, flagship vehicle enquiries suited for visiting dignitaries, speakers, and VIP families.",
    categoryGroup: "corporate",
    iconName: "ShieldCheck",
  },
  {
    id: "film-commercial-shoot",
    numeral: "09",
    title: "Film & Commercial Shoot Vehicle Enquiries",
    description:
      "Static or production-schedule luxury car enquiries for film sets, advertisements, and studio shoots.",
    categoryGroup: "corporate",
    iconName: "Film",
  },
  {
    id: "private-parties",
    numeral: "10",
    title: "Private Parties & Special Occasions",
    description:
      "Bespoke luxury mobility curated for private soirées, family gatherings, and exclusive evening events.",
    categoryGroup: "celebration",
    iconName: "PartyPopper",
  },
  {
    id: "wedding-guest-transport",
    numeral: "11",
    title: "Wedding Guest Transportation",
    description:
      "Coordinated sedans, Innova Crysta MPVs, and SML luxury coaches for outstation family & hotel guests.",
    categoryGroup: "wedding",
    iconName: "Users",
  },
  {
    id: "group-event-transport",
    numeral: "12",
    title: "Group Event Transportation",
    description:
      "Tempo Travellers (12+1 / 16+1) and 40 & 50-seater buses for large wedding parties and event groups.",
    categoryGroup: "wedding",
    iconName: "Bus",
  },
];

export const WEDDING_DECORATION_OPTIONS = [
  {
    id: "floral-car-decoration",
    title: "Floral Car Decoration",
    description:
      "Classic fresh-flower arrangements styled gracefully across the bonnet and door handles as an optional enquiry.",
    image: "/images/wedding/wedding-floral-mercedes.webp",
    imageAlt:
      "Illustrative luxury white Mercedes-Benz dressed with red roses and white orchids under a wedding portico",
  },
  {
    id: "rose-themed-decoration",
    title: "Rose-Themed Decoration",
    description:
      "Romantic red, blush, or ivory rose compositions paired with fine satin ribbons tailored to event themes.",
    image: "/images/wedding/wedding-hero-palace.webp",
    imageAlt:
      "Illustrative champagne Bentley and black Mercedes-Benz with ivory rose bonnet garland outside a heritage palace courtyard",
  },
  {
    id: "traditional-indian-decoration",
    title: "Traditional Indian Wedding Decoration",
    description:
      "Vibrant marigold, jasmine, and rose wedding garlands suited for auspicious Hindu ceremonies and baraats.",
    image: "/images/wedding/wedding-floral-mercedes.webp",
    imageAlt:
      "Illustrative Indian wedding luxury car floral garland arrangement at a grand banquet entrance",
  },
  {
    id: "minimal-luxury-decoration",
    title: "Minimal Luxury Decoration",
    description:
      "Understated pastel florals and discreet mirror accents crafted to preserve the vehicle's clean silhouette.",
    image: "/images/wedding/wedding-minimal-jaguar.webp",
    imageAlt:
      "Illustrative white Jaguar luxury wedding car with minimalist pastel rose accents at dusk",
  },
  {
    id: "customized-wedding-decoration",
    title: "Customized Wedding Decoration",
    description:
      "Share your wedding palette or florist brief in your enquiry so our team can coordinate availability.",
    image: "/images/wedding/wedding-hero-palace.webp",
    imageAlt:
      "Illustrative bespoke decorated luxury wedding vehicles at a twilight reception venue",
  },
  {
    id: "undecorated-luxury-cars",
    title: "Undecorated Luxury Cars",
    description:
      "Factory-finish luxury vehicles ideal for corporate galas, VIP arrivals, receptions, and editorial shoots.",
    image: "/images/vehicles/bentley-luxury.webp",
    imageAlt:
      "Undecorated Bentley luxury SUV displayed in a champagne showroom setting",
  },
] as const;

export const COMPLETE_WEDDING_FLEET_TIERS = [
  {
    id: "luxury-bride-groom",
    title: "Luxury Cars",
    role: "Bride & Groom Transportation",
    vehicles: "Bentley, Jaguar XJL, Jaguar XF, Mercedes-Benz, BMW, Audi",
    description:
      "Signature flagship sedans and SUVs tailored for the bridal couple's arrival and ceremonial send-off.",
    fleetFilterHref: "/wedding-events#wedding-collection",
  },
  {
    id: "sedans-guests",
    title: "Sedans",
    role: "Individual Guest Transportation",
    vehicles: "Maruti Suzuki Swift Dzire, Toyota Etios Sedan",
    description:
      "Comfortable air-conditioned sedans for airport guest pickups, hotel shuttles, and family errands.",
    fleetFilterHref: "/fleet?category=sedans",
  },
  {
    id: "innova-fortuner-family",
    title: "Innova & Fortuner",
    role: "Family Transportation",
    vehicles: "Toyota Innova (7+1), Innova Crysta (6+1 & 7+1), Toyota Fortuner",
    description:
      "Spacious family MPVs and commanding SUVs ideal for close relatives and elders moving between venues.",
    fleetFilterHref: "/fleet?category=suvs-mpvs",
  },
  {
    id: "tempo-small-groups",
    title: "Tempo Travellers",
    role: "Small Wedding Groups",
    vehicles: "Tempo Traveller 12+1 & 16+1 Seater",
    description:
      "Unified push-back seating for cousins, bridal party groups, and multi-venue sangeet transfers.",
    fleetFilterHref: "/fleet?category=tempo-travellers",
  },
  {
    id: "sml-luxury-buses",
    title: "SML Luxury Buses",
    role: "Wedding Guest Transportation",
    vehicles: "SML Ultra Luxury Bus 21+1 & 27+1 Seater",
    description:
      "Spacious, refined coach interiors suited for medium wedding guest contingents and resort venues.",
    fleetFilterHref: "/fleet?category=luxury-buses",
  },
  {
    id: "large-wedding-buses",
    title: "40 & 50-Seater Buses",
    role: "Large Wedding Groups",
    vehicles: "40-Seater Bus & 50-Seater Bus",
    description:
      "High-capacity coaches organized for outstation baraat travel, large family groups, and convention halls.",
    fleetFilterHref: "/fleet?category=large-buses",
  },
] as const;

export interface WeddingGalleryItem {
  id: string;
  title: string;
  category:
    | "All"
    | "Wedding Arrivals"
    | "Decorated Cars"
    | "Luxury Marques"
    | "Guest Coaches";
  caption: string;
  image: string;
  imageAlt: string;
}

export const WEDDING_GALLERY_ITEMS: WeddingGalleryItem[] = [
  {
    id: "palace-bentley-mercedes",
    title: "Bentley & Palace Wedding Arrival",
    category: "Wedding Arrivals",
    caption:
      "Illustrative showcase: Bentley and Mercedes-Benz outside a heritage wedding palace courtyard.",
    image: "/images/wedding/wedding-hero-palace.webp",
    imageAlt:
      "Illustrative champagne Bentley and black Mercedes-Benz parked outside a heritage wedding palace entrance at twilight",
  },
  {
    id: "floral-mercedes-portico",
    title: "Mercedes-Benz Wedding Decoration",
    category: "Decorated Cars",
    caption:
      "Illustrative showcase: White Mercedes-Benz styled with roses and orchids under a banquet portico.",
    image: "/images/wedding/wedding-floral-mercedes.webp",
    imageAlt:
      "Illustrative decorated white Mercedes-Benz wedding car with floral rose arrangement at a luxury hotel entrance",
  },
  {
    id: "jaguar-minimal-dusk",
    title: "Minimal Luxury Jaguar Wedding Car",
    category: "Decorated Cars",
    caption:
      "Illustrative showcase: Pearl-white Jaguar sedan dressed with minimal pastel floral accents.",
    image: "/images/wedding/wedding-minimal-jaguar.webp",
    imageAlt:
      "Illustrative white Jaguar luxury wedding car with minimalist pastel rose floral trim outside a modern venue",
  },
  {
    id: "bentley-showroom",
    title: "Bentley — Flagship Ceremonial Presence",
    category: "Luxury Marques",
    caption:
      "Illustrative showcase: Bentley bespoke luxury vehicle for weddings, VIPs, and grand entrances.",
    image: "/images/vehicles/bentley-luxury.webp",
    imageAlt: "Bentley luxury vehicle in a refined champagne evening showcase",
  },
  {
    id: "jaguar-xjl-bridal",
    title: "Jaguar XJL — Bride & Groom Transportation",
    category: "Wedding Arrivals",
    caption:
      "Illustrative showcase: Long-wheelbase Jaguar XJL executive silhouette for bridal entries.",
    image: "/images/vehicles/jaguar-xjl-luxury.webp",
    imageAlt: "Jaguar XJL luxury wedding sedan displayed against a dramatic evening backdrop",
  },
  {
    id: "bmw-audi-events",
    title: "BMW & Audi — Reception & Event Cars",
    category: "Luxury Marques",
    caption:
      "Illustrative showcase: Modern BMW and Audi styling suited for receptions and VIP corporate events.",
    image: "/images/vehicles/bmw-luxury.webp",
    imageAlt: "BMW luxury event sedan illuminated in an upscale twilight setting",
  },
  {
    id: "audi-corporate-gala",
    title: "Audi — VIP & Engagement Arrivals",
    category: "Luxury Marques",
    caption:
      "Illustrative showcase: Sleek Audi sedan tailored for engagements, shoots, and executive travel.",
    image: "/images/vehicles/audi-luxury.webp",
    imageAlt: "Audi luxury sedan presented in a dark champagne showroom ambiance",
  },
  {
    id: "wedding-guest-buses",
    title: "SML & Large Coaches — Guest Transportation",
    category: "Guest Coaches",
    caption:
      "Illustrative showcase: Organized multi-passenger buses for wedding guest shuttles and baraats.",
    image: "/images/hero/hero-luxury-bus.webp",
    imageAlt: "Luxury passenger coach bus for coordinated wedding guest and group transportation",
  },
];

export const WEDDING_FAQS = [
  {
    id: "wedding-how-to-enquire",
    question: "How do I enquire about a luxury wedding car in Hyderabad?",
    answer:
      "Fill out the Wedding & Event Booking Form with your preferred luxury car, event type, date, time, venue, and whether car decoration or guest transportation is needed. Submitting prepares a direct WhatsApp enquiry for +91 98665 96584 where our team confirms availability and pricing.",
  },
  {
    id: "wedding-decoration-policy",
    question: "Is floral wedding car decoration included automatically?",
    answer:
      "Car decoration (Floral, Rose-Themed, Traditional Indian, Minimal Luxury, or Customized) is an optional enquiry service subject to business-owner confirmation and quotation. You can indicate Yes or No in the booking form.",
  },
  {
    id: "wedding-multiple-vehicles",
    question: "Can we book bride & groom cars along with guest buses together?",
    answer:
      "Yes. Under One Celebration. Complete Transportation, you can enquire for a flagship wedding car alongside Sedans, Innova Crystas, Tempo Travellers, SML Luxury Buses, or 40 & 50-Seater coaches in a single event enquiry.",
  },
  {
    id: "wedding-other-cars",
    question: "What if we are looking for another luxury car not listed?",
    answer:
      "Select 'Other Luxury Car — Available on Request' in the Preferred Luxury Car dropdown or mention the model you are looking for under Additional Requirements so our team can check sourcing availability.",
  },
  {
    id: "pre-wedding-corporate",
    question: "Are luxury cars available for pre-wedding shoots, corporate events, and film shoots?",
    answer:
      "Yes. Our Wedding & Event Booking Form supports Pre-Wedding Photoshoots, Engagements, Receptions, Corporate Events, VIP Events, Birthdays, Anniversaries, and Film or Commercial Shoot enquiries.",
  },
] as const;

