export type VehicleCategorySlug =
  | "sedans"
  | "suvs-mpvs"
  | "tempo-travellers"
  | "luxury-buses"
  | "large-buses"
  | "luxury-event-cars";

export type VehicleCategoryLabel =
  | "Sedans"
  | "SUVs & MPVs"
  | "Tempo Travellers"
  | "Luxury Buses"
  | "Large Buses"
  | "Luxury & Event Cars";

export interface VehicleCategoryFilter {
  id: "all" | VehicleCategorySlug;
  label: string;
}

export const VEHICLE_CATEGORY_FILTERS: VehicleCategoryFilter[] = [
  { id: "all", label: "All Vehicles" },
  { id: "sedans", label: "Sedans" },
  { id: "suvs-mpvs", label: "SUVs & MPVs" },
  { id: "tempo-travellers", label: "Tempo Travellers" },
  { id: "luxury-buses", label: "Luxury Buses" },
  { id: "large-buses", label: "Large Buses" },
  { id: "luxury-event-cars", label: "Luxury & Event Cars" },
];

export const LUXURY_OTHER_VEHICLE_SLUG = "other-luxury-cars";
export const LUXURY_OTHER_VEHICLE_LABEL =
  "Other Luxury Cars — Available on Request";

export interface Vehicle {
  slug: string;
  name: string;
  shortName: string;
  categorySlug: VehicleCategorySlug;
  categoryLabel: VehicleCategoryLabel;
  seatingDisplay: string | null;
  maxPassengers: number | null;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  idealFor: string[];
  suitableEvents?: string[];
  isLuxury?: boolean;
  image: string;
  imageAlt: string;
  imageNote?: string;
  ctaLabel: "Book Now" | "Enquire Now";
}

export const VEHICLES: Vehicle[] = [
  {
    slug: "maruti-suzuki-swift-dzire",
    name: "Maruti Suzuki Swift Dzire",
    shortName: "Swift Dzire",
    categorySlug: "sedans",
    categoryLabel: "Sedans",
    seatingDisplay: null,
    maxPassengers: null,
    shortDescription:
      "Comfortable city and outstation travel, suited for individuals and small families.",
    fullDescription:
      "The Maruti Suzuki Swift Dzire offers an agile, fuel-efficient sedan option for daily travel across Hyderabad, airport pickups, and relaxed weekend outstation journeys for individuals and small families.",
    highlights: [
      "Comfortable sedan cabin for city & highway drives",
      "Smooth suspension for Hyderabad urban commutes",
      "Dedicated boot space for airport and weekend luggage",
      "Air-conditioned passenger comfort",
    ],
    idealFor: [
      "Individual business commutes",
      "Small family city & outstation travel",
      "Rajiv Gandhi International Airport transfers",
    ],
    image: "/images/vehicles/swift-dzire.webp",
    imageAlt: "Pearl white Maruti Suzuki Swift Dzire sedan on a modern urban avenue in Hyderabad",
    ctaLabel: "Book Now",
  },
  {
    slug: "toyota-etios-sedan",
    name: "Toyota Etios Sedan",
    shortName: "Toyota Etios",
    categorySlug: "sedans",
    categoryLabel: "Sedans",
    seatingDisplay: null,
    maxPassengers: null,
    shortDescription:
      "Comfortable passenger transportation suited for airport transfers and long-distance journeys.",
    fullDescription:
      "Known for generous rear legroom and a deep luggage boot, the Toyota Etios Sedan provides dependable passenger comfort for airport runs, full-day city rentals, and intercity highway trips.",
    highlights: [
      "Spacious rear-seat legroom for longer rides",
      "Generous luggage capacity for travel bags",
      "Balanced ride quality on highways",
      "Air-conditioned passenger cabin",
    ],
    idealFor: [
      "Airport transfers with luggage",
      "Long-distance outstation journeys",
      "Corporate and personal day rentals",
    ],
    image: "/images/vehicles/toyota-etios.webp",
    imageAlt: "Metallic silver Toyota Etios sedan parked on a modern paved street",
    ctaLabel: "Book Now",
  },
  {
    slug: "toyota-innova-7-plus-1",
    name: "Toyota Innova — 7+1 Seater",
    shortName: "Toyota Innova (7+1)",
    categorySlug: "suvs-mpvs",
    categoryLabel: "SUVs & MPVs",
    seatingDisplay: "7+1 Seater",
    maxPassengers: 7,
    shortDescription:
      "Spacious family transportation designed for comfortable long-distance journeys.",
    fullDescription:
      "The Toyota Innova 7+1 Seater delivers proven multi-purpose versatility with three rows of seating, making it a dependable choice for family road trips, temple visits, and intercity travel.",
    highlights: [
      "Confirmed 7+1 seating configuration",
      "Three-row passenger cabin with rear AC vents",
      "Proven highway stability for outstation trips",
      "Flexible rear folding seats for extra luggage",
    ],
    idealFor: [
      "Extended family outstation holidays",
      "Intercity highway travel",
      "Airport pickups for larger families",
    ],
    image: "/images/vehicles/toyota-innova.webp",
    imageAlt: "Technical studio profile illustration of a Toyota Innova 7+1 Seater MPV",
    imageNote: "Illustrative studio profile; dedicated vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "toyota-innova-crysta-6-plus-1",
    name: "Toyota Innova Crysta — 6+1 Seater",
    shortName: "Innova Crysta (6+1)",
    categorySlug: "suvs-mpvs",
    categoryLabel: "SUVs & MPVs",
    seatingDisplay: "6+1 Seater",
    maxPassengers: 6,
    shortDescription:
      "Premium passenger comfort with executive seating for family and corporate travel.",
    fullDescription:
      "Configured with individual captain seats in the second row (6+1), the Toyota Innova Crysta elevates long-distance family journeys and corporate executive movements with spacious legroom and refined ride quality.",
    highlights: [
      "Confirmed 6+1 seating with second-row captain seats",
      "Executive-grade cabin comfort and quiet ride",
      "Multi-zone climate control for passenger comfort",
      "Ideal balance of seating luxury and highway power",
    ],
    idealFor: [
      "Corporate executive travel in Hyderabad",
      "Premium family outstation trips",
      "VIP airport transfers",
    ],
    image: "/images/vehicles/innova-crysta-6.webp",
    imageAlt: "Pearl white Toyota Innova Crysta MPV driving on a Hyderabad expressway at twilight",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "toyota-innova-crysta-7-plus-1",
    name: "Toyota Innova Crysta — 7+1 Seater",
    shortName: "Innova Crysta (7+1)",
    categorySlug: "suvs-mpvs",
    categoryLabel: "SUVs & MPVs",
    seatingDisplay: "7+1 Seater",
    maxPassengers: 7,
    shortDescription:
      "Spacious 7+1 seating configuration tailored for group and family trips.",
    fullDescription:
      "Offering an extra passenger seat in the middle bench compared to the 6+1 layout, the Toyota Innova Crysta 7+1 Seater combines premium Innova Crysta road presence with practical capacity for family and small-group tours.",
    highlights: [
      "Confirmed 7+1 seating configuration",
      "Spacious three-row interior for up to 7 passengers",
      "Refined highway performance for Telangana & interstate routes",
      "Climate-controlled cabin with rear vents",
    ],
    idealFor: [
      "Family pilgrimage and holiday tours",
      "Small-group outstation travel",
      "Wedding guest & VIP logistics",
    ],
    image: "/images/vehicles/innova-crysta-7.webp",
    imageAlt: "Pearl white Toyota Innova Crysta 7+1 Seater MPV exterior profile",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "tempo-traveller-12-plus-1",
    name: "Tempo Traveller — 12+1 Seater",
    shortName: "Tempo Traveller (12+1)",
    categorySlug: "tempo-travellers",
    categoryLabel: "Tempo Travellers",
    seatingDisplay: "12+1 Seater",
    maxPassengers: 12,
    shortDescription:
      "Ideal for small group tours, family functions and coordinated group transportation.",
    fullDescription:
      "The 12+1 Seater Tempo Traveller keeps your entire small group travelling together comfortably under one roof, featuring high-ceiling headroom, wide aisles, and dedicated AC vents for every row.",
    highlights: [
      "Confirmed 12+1 passenger seating configuration",
      "High-roof walk-in cabin with generous headroom",
      "Individual push-back seats and rooftop AC",
      "Wide panoramic windows for sightseeing journeys",
    ],
    idealFor: [
      "Small group outstation tours",
      "Family functions & wedding travel",
      "Team outings from Hyderabad",
    ],
    image: "/images/vehicles/tempo-traveller-12.webp",
    imageAlt: "Pearl white Force Tempo Traveller 12+1 Seater parked at a modern paved courtyard",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "tempo-traveller-16-plus-1",
    name: "Tempo Traveller — 16+1 Seater",
    shortName: "Tempo Traveller (16+1)",
    categorySlug: "tempo-travellers",
    categoryLabel: "Tempo Travellers",
    seatingDisplay: "16+1 Seater",
    maxPassengers: 16,
    shortDescription:
      "Built for larger group journeys, corporate outings and extended sightseeing tours.",
    fullDescription:
      "With a longer wheelbase accommodating 16 passengers plus driver, the 16+1 Tempo Traveller bridges the gap between vans and mini-buses—perfect for mid-sized corporate teams, wedding parties, and group tours.",
    highlights: [
      "Confirmed 16+1 passenger seating configuration",
      "Extended cabin for 16 passengers and group luggage",
      "High-roof interior with rooftop air conditioning",
      "Comfortable reclining seats for highway distances",
    ],
    idealFor: [
      "Corporate offsites & team outings",
      "Extended family group tours",
      "Interstate pilgrimage & weekend trips",
    ],
    image: "/images/vehicles/tempo-traveller-16.webp",
    imageAlt: "Pearl white Force Tempo Traveller 16+1 Seater at a modern travel hub",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "sml-ultra-luxury-bus-21-plus-1",
    name: "SML Ultra Luxury Bus — 21+1 Seater",
    shortName: "SML Luxury Bus (21+1)",
    categorySlug: "luxury-buses",
    categoryLabel: "Luxury Buses",
    seatingDisplay: "21+1 Seater",
    maxPassengers: 21,
    shortDescription:
      "Premium group transportation suited for corporate delegations and private events.",
    fullDescription:
      "The SML Ultra Luxury 21+1 Seater mini coach pairs a compact, city-friendly footprint with full coach aesthetics—panoramic tinted glass, air-conditioned cabin, and comfortable seating for corporate and private occasions.",
    highlights: [
      "Confirmed 21+1 luxury coach seating",
      "Panoramic tinted windows and sleek coach styling",
      "Air-conditioned passenger cabin",
      "Under-chassis & overhead storage for event luggage",
    ],
    idealFor: [
      "Corporate delegations & conferences",
      "Private wedding & reception guest transfers",
      "Premium small-batch group tours",
    ],
    image: "/images/vehicles/sml-luxury-bus-21.webp",
    imageAlt: "Pearl white SML Ultra Luxury 21+1 Seater mini coach bus with subtle gold trim",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "sml-ultra-luxury-bus-27-plus-1",
    name: "SML Ultra Luxury Bus — 27+1 Seater",
    shortName: "SML Luxury Bus (27+1)",
    categorySlug: "luxury-buses",
    categoryLabel: "Luxury Buses",
    seatingDisplay: "27+1 Seater",
    maxPassengers: 27,
    shortDescription:
      "Spacious group transportation tailored for extended tours and special occasions.",
    fullDescription:
      "Stepping up to 27 passenger seats, the SML Ultra Luxury 27+1 Seater midi coach delivers spacious aisle access, full climate control, and refined exterior styling for organized tours and wedding movements.",
    highlights: [
      "Confirmed 27+1 luxury midi-coach seating",
      "Spacious coach interior for medium-large groups",
      "Roof-mounted air conditioning for all rows",
      "Dedicated luggage bays for multi-day trips",
    ],
    idealFor: [
      "Wedding guest transport across Hyderabad",
      "Educational & corporate group tours",
      "Special occasion group travel",
    ],
    image: "/images/vehicles/sml-luxury-bus-27.webp",
    imageAlt: "Metallic silver-white SML Ultra Luxury 27+1 Seater midi coach bus on an avenue",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "40-seater-bus",
    name: "40-Seater Bus",
    shortName: "40-Seater Bus",
    categorySlug: "large-buses",
    categoryLabel: "Large Buses",
    seatingDisplay: "40-Seater",
    maxPassengers: 40,
    shortDescription:
      "High-capacity coach built for large groups, corporate events, weddings and tours.",
    fullDescription:
      "Designed for full-scale group logistics, our 40-Seater Bus offers unified transportation for large wedding guest lists, corporate events, institutional outings, and long-distance group excursions.",
    highlights: [
      "Confirmed 40-passenger coach capacity",
      "Full-size touring coach layout with wide aisle",
      "Spacious underfloor luggage compartments",
      "Built for organized city & highway group movements",
    ],
    idealFor: [
      "Large corporate conferences & offsites",
      "Wedding baraat and guest shuttles",
      "Large group tours from Hyderabad",
    ],
    image: "/images/vehicles/bus-40-seater.webp",
    imageAlt: "White and midnight-navy 40-Seater full-size luxury passenger coach bus",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "50-seater-bus",
    name: "50-Seater Bus",
    shortName: "50-Seater Bus",
    categorySlug: "large-buses",
    categoryLabel: "Large Buses",
    seatingDisplay: "50-Seater",
    maxPassengers: 50,
    shortDescription:
      "Large-scale passenger transportation for mega group tours and event logistics.",
    fullDescription:
      "Our highest-capacity fleet option, the 50-Seater Bus accommodates up to 50 passengers in a single full-length coach—minimizing multi-vehicle coordination for major weddings, conventions, and group tours.",
    highlights: [
      "Confirmed 50-passenger coach capacity",
      "Extra-long touring coach body with wide visibility",
      "Generous underfloor luggage bays for bulk baggage",
      "Streamlined single-vehicle coordination for 50 guests",
    ],
    idealFor: [
      "Large-scale wedding & family celebrations",
      "Major corporate & institutional events",
      "Multi-day intercity group tours",
    ],
    image: "/images/vehicles/bus-50-seater.webp",
    imageAlt: "Full-length white and midnight-navy 50-Seater intercity passenger coach bus",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    shortName: "Toyota Fortuner",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Commanding full-size luxury SUV ideal for VIP event arrivals, weddings, and executive convoys.",
    fullDescription:
      "The Toyota Fortuner brings bold SUV presence and elevated ride comfort to wedding processions, VIP movements, corporate gatherings, and special celebrations across Hyderabad. Available for event and occasion enquiries on request.",
    highlights: [
      "Commanding SUV road presence for VIP & wedding arrivals",
      "Spacious and composed cabin for formal occasions",
      "Well suited for city venues and destination celebrations",
      "Available for bespoke event bookings on request",
    ],
    idealFor: [
      "Wedding Car Rentals & Groom/Family Arrivals",
      "Corporate Events & Executive VIP Movements",
      "Special Occasions & Celebrations",
    ],
    suitableEvents: [
      "Wedding Car Rentals",
      "Corporate Events",
      "VIP Transportation",
    ],
    image: "/images/vehicles/toyota-fortuner.webp",
    imageAlt: "Showroom profile visual of a Toyota Fortuner luxury event SUV",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "bmw",
    name: "BMW",
    shortName: "BMW",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Refined German luxury sedan tailored for weddings, engagements, corporate hospitality, and milestone celebrations.",
    fullDescription:
      "Make an unforgettable entrance with a BMW luxury vehicle arranged through Omkar Travels for weddings, receptions, corporate VIP hosting, and milestone photoshoots in Hyderabad. Model availability and quotation shared on request.",
    highlights: [
      "Refined luxury styling suited for formal ceremonies",
      "Tailored for bridal entries, receptions, and corporate guests",
      "Ideal backdrop for pre-wedding photoshoots and celebrations",
      "Available by prior enquiry and quotation",
    ],
    idealFor: [
      "Wedding Car Rentals & Receptions",
      "VIP Corporate Hospitality",
      "Pre-Wedding Photoshoots & Anniversaries",
    ],
    suitableEvents: [
      "Wedding Car Rentals",
      "Engagements & Receptions",
      "Pre-Wedding Photoshoots",
    ],
    image: "/images/vehicles/bmw.webp",
    imageAlt: "Showroom profile visual of a BMW luxury event sedan",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "audi",
    name: "Audi",
    shortName: "Audi",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Contemporary luxury sedan offering poised arrival for weddings, corporate events, and special occasions.",
    fullDescription:
      "Combining understated modern aesthetics with refined passenger comfort, our Audi luxury event enquiry option suits engagements, receptions, corporate leadership arrivals, and celebratory evenings.",
    highlights: [
      "Sleek modern executive presence for formal events",
      "Suited for engagements, receptions, and celebratory evenings",
      "Popular choice for pre-wedding shoots and milestone arrivals",
      "Availability and customized quotation provided on enquiry",
    ],
    idealFor: [
      "Engagements & Receptions",
      "Corporate Events & VIP Guests",
      "Birthday & Anniversary Celebrations",
    ],
    suitableEvents: [
      "Engagements & Receptions",
      "Corporate Events",
      "Birthday & Anniversary Celebrations",
    ],
    image: "/images/vehicles/audi.webp",
    imageAlt: "Showroom profile visual of an Audi luxury event sedan",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "jaguar-xf",
    name: "Jaguar XF",
    shortName: "Jaguar XF",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Distinctive British luxury saloon crafted for elegant wedding entries, photoshoots, and VIP occasions.",
    fullDescription:
      "The Jaguar XF stands out with sculpted British lines and graceful proportion, making it an acclaimed choice for wedding entries, engagement ceremonies, pre-wedding photography, and special occasions in Hyderabad.",
    highlights: [
      "Distinctive British luxury saloon silhouette",
      "Elegant visual appeal for wedding & engagement photography",
      "Poised cabin comfort for celebratory travel",
      "Enquire for date availability and customized quotation",
    ],
    idealFor: [
      "Wedding Car Rentals",
      "Pre-Wedding Photoshoots",
      "Engagements & Receptions",
    ],
    suitableEvents: [
      "Wedding Car Rentals",
      "Pre-Wedding Photoshoots",
      "Special Occasions",
    ],
    image: "/images/vehicles/jaguar-xf.webp",
    imageAlt: "Showroom profile visual of a Jaguar XF British luxury saloon",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "jaguar-xjl",
    name: "Jaguar XJL",
    shortName: "Jaguar XJL",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Flagship long-wheelbase luxury saloon offering grand rear-cabin poise for VIPs and bridal entries.",
    fullDescription:
      "With its extended flagship silhouette and unmistakable presence, the Jaguar XJL is tailored for high-profile wedding arrivals, VIP transportation, and milestone celebrations where extra rear-cabin poise matters.",
    highlights: [
      "Flagship long-wheelbase executive saloon profile",
      "Generous rear-cabin space suited for formal wedding attire",
      "Commanding arrival aesthetic for red-carpet & VIP events",
      "Arranged on prior enquiry with custom quote",
    ],
    idealFor: [
      "Grand Wedding Arrivals & Receptions",
      "VIP Transportation",
      "Special Occasions & Milestone Celebrations",
    ],
    suitableEvents: [
      "Wedding Car Rentals",
      "VIP Transportation",
      "Engagements & Receptions",
    ],
    image: "/images/vehicles/jaguar-xjl.webp",
    imageAlt: "Showroom profile visual of a Jaguar XJL flagship long-wheelbase saloon",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    shortName: "Mercedes-Benz",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Timeless prestige sedan trusted for corporate events, VIP movements, weddings, and celebrations.",
    fullDescription:
      "Synonymous with prestige hospitality, a Mercedes-Benz vehicle arranged through Omkar Travels brings timeless elegance to corporate summits, VIP airport or hotel movements, wedding entries, and milestone celebrations.",
    highlights: [
      "Timeless prestige presence for corporate & social events",
      "Suited for VIP guest hosting and wedding ceremonies",
      "Polished styling for pre-wedding shoots and formal galas",
      "Enquire directly for vehicle availability and quotation",
    ],
    idealFor: [
      "Corporate Events & VIP Transportation",
      "Wedding Car Rentals & Receptions",
      "Birthday & Anniversary Celebrations",
    ],
    suitableEvents: [
      "Corporate Events",
      "VIP Transportation",
      "Wedding Car Rentals",
    ],
    image: "/images/vehicles/mercedes-benz.webp",
    imageAlt: "Showroom profile visual of a Mercedes-Benz prestige luxury sedan",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
  {
    slug: "bentley",
    name: "Bentley",
    shortName: "Bentley",
    categorySlug: "luxury-event-cars",
    categoryLabel: "Luxury & Event Cars",
    seatingDisplay: null,
    maxPassengers: null,
    isLuxury: true,
    shortDescription:
      "Ultra-luxury grand saloon reserved for signature weddings, royal entries, and landmark celebrations.",
    fullDescription:
      "For extraordinary milestones that call for unmistakable prestige, Omkar Travels accepts enquiries for Bentley luxury event arrangements—tailored for signature wedding entries, milestone anniversaries, and VIP occasions.",
    highlights: [
      "Ultra-luxury coachbuilt grand arrival presence",
      "Curated for signature weddings and landmark celebrations",
      "Iconic visual stature for editorial wedding photoshoots",
      "Arranged exclusively via advance enquiry and custom quote",
    ],
    idealFor: [
      "Signature Wedding Arrivals",
      "Special Occasions & Milestone Anniversaries",
      "Pre-Wedding Editorial Photoshoots",
    ],
    suitableEvents: [
      "Wedding Car Rentals",
      "Special Occasions",
      "Pre-Wedding Photoshoots",
    ],
    image: "/images/vehicles/bentley.webp",
    imageAlt: "Showroom profile visual of a Bentley ultra-luxury grand saloon",
    imageNote: "Showroom silhouette visual; real vehicle photography pending owner upload.",
    ctaLabel: "Enquire Now",
  },
];

export const LUXURY_VEHICLES = VEHICLES.filter((v) => v.isLuxury);

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}
