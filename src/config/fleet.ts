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

export interface VehicleGalleryItem {
  src: string;
  alt: string;
  label: string;
  isRepresentative?: boolean;
}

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
  luxuryImage?: string;
  imageAlt: string;
  imageNote?: string;
  gallery?: VehicleGalleryItem[];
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
    image: "/images/fleet/swift-dzire.webp",
    imageAlt:
      "Pearl white Maruti Suzuki Swift Dzire sedan in front three-quarter view outside a modern corporate building",
    imageNote:
      "Representative fleet photograph; exterior color and trim may vary by assignment.",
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
    image: "/images/fleet/toyota-etios.webp",
    imageAlt:
      "Metallic silver Toyota Etios sedan in front three-quarter view on a modern urban avenue",
    imageNote:
      "Representative fleet photograph; exterior color and trim may vary by assignment.",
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
    image: "/images/fleet/toyota-innova.webp",
    imageAlt:
      "Metallic silver Toyota Innova 7+1 Seater MPV in front three-quarter view outside contemporary commercial architecture",
    imageNote:
      "Representative fleet photograph; exterior color and trim may vary by assignment.",
    gallery: [
      {
        src: "/images/fleet/toyota-innova.webp",
        alt: "Metallic silver Toyota Innova 7+1 Seater MPV front three-quarter exterior view",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-interior.webp",
        alt: "Toyota Innova right-hand-drive dashboard and front cabin layout",
        label: "Dashboard & Cabin",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/innova-crysta-6.webp",
    imageAlt:
      "Pearl white Toyota Innova Crysta 6+1 Seater MPV in front three-quarter view outside a modern glass-and-stone building",
    imageNote:
      "Representative fleet photograph; actual vehicle color and interior trim may vary by assignment.",
    gallery: [
      {
        src: "/images/fleet/innova-crysta-6.webp",
        alt: "Pearl white Toyota Innova Crysta 6+1 front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-side.webp",
        alt: "Pearl white Toyota Innova Crysta full side profile showing three-row cabin length",
        label: "Side Profile",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-rear.webp",
        alt: "Pearl white Toyota Innova Crysta rear three-quarter exterior and tailgate",
        label: "Rear Exterior",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-interior.webp",
        alt: "Toyota Innova Crysta right-hand-drive dashboard, infotainment, and front seating",
        label: "Dashboard & Interior",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/innova-crysta-7.webp",
    imageAlt:
      "Metallic silver Toyota Innova Crysta 7+1 Seater MPV in front three-quarter view at a modern hotel portico",
    imageNote:
      "Representative fleet photograph; actual vehicle color and interior trim may vary by assignment.",
    gallery: [
      {
        src: "/images/fleet/innova-crysta-7.webp",
        alt: "Metallic silver Toyota Innova Crysta 7+1 front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-side.webp",
        alt: "Toyota Innova Crysta full side profile",
        label: "Side Profile",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-rear.webp",
        alt: "Toyota Innova Crysta rear three-quarter exterior",
        label: "Rear Exterior",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/innova-crysta-interior.webp",
        alt: "Toyota Innova Crysta right-hand-drive dashboard and cabin interior",
        label: "Dashboard & Interior",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/tempo-traveller-12.webp",
    imageAlt:
      "White Force Tempo Traveller 12+1 Seater high-roof minibus in front three-quarter view at a sunlit resort plaza",
    imageNote:
      "Representative fleet photograph showcasing the 12+1 high-roof configuration.",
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
    image: "/images/fleet/tempo-traveller-16.webp",
    imageAlt:
      "White Force Tempo Traveller 16+1 Seater long-wheelbase minibus in front three-quarter view at an open travel plaza",
    imageNote:
      "Representative fleet photograph showcasing the extended 16+1 wheelbase configuration.",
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
    image: "/images/fleet/sml-luxury-bus-21.webp",
    imageAlt:
      "White and champagne-gold SML Ultra Luxury 21+1 Seater midi coach bus in front three-quarter view at a modern travel terminal",
    imageNote:
      "Representative fleet photograph; coach livery and seating upholstery may vary by vehicle.",
    gallery: [
      {
        src: "/images/fleet/sml-luxury-bus-21.webp",
        alt: "SML Ultra Luxury 21+1 Seater midi coach front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/coach-interior.webp",
        alt: "Representative reclining coach passenger seating aisle with overhead luggage racks",
        label: "Passenger Seating",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/sml-luxury-bus-27.webp",
    imageAlt:
      "White and deep-navy SML Ultra Luxury 27+1 Seater coach bus in front three-quarter view at a modern architectural hub",
    imageNote:
      "Representative fleet photograph; coach livery and seating upholstery may vary by vehicle.",
    gallery: [
      {
        src: "/images/fleet/sml-luxury-bus-27.webp",
        alt: "SML Ultra Luxury 27+1 Seater coach front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/coach-interior.webp",
        alt: "Representative reclining coach passenger seating aisle with overhead luggage racks",
        label: "Passenger Seating",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/bus-40-seater.webp",
    imageAlt:
      "Pearl white and navy-gold 40-Seater AC Luxury Coach bus in front three-quarter view at a modern travel terminal",
    imageNote:
      "Representative fleet photograph; coach livery and interior layout may vary by assignment.",
    gallery: [
      {
        src: "/images/fleet/bus-40-seater.webp",
        alt: "40-Seater AC Luxury Coach bus front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/coach-interior.webp",
        alt: "Representative 2+2 reclining passenger seating and overhead luggage racks",
        label: "Passenger Seating",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/bus-50-seater.webp",
    imageAlt:
      "Pearl white and metallic silver 50-Seater AC Luxury Touring Coach bus in front three-quarter view at a convention plaza",
    imageNote:
      "Representative fleet photograph; coach livery and interior layout may vary by assignment.",
    gallery: [
      {
        src: "/images/fleet/bus-50-seater.webp",
        alt: "50-Seater AC Luxury Touring Coach front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/coach-interior.webp",
        alt: "Representative full-size luxury coach passenger seating and overhead storage",
        label: "Passenger Seating",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/toyota-fortuner.webp",
    luxuryImage: "/images/fleet/toyota-fortuner.webp",
    imageAlt:
      "Pearl white Toyota Fortuner Legender SUV in front three-quarter view beneath a five-star hotel portico",
    imageNote:
      "Representative luxury SUV photograph; variant and color subject to availability.",
    gallery: [
      {
        src: "/images/fleet/toyota-fortuner.webp",
        alt: "Pearl white Toyota Fortuner Legender front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/fortuner-interior.webp",
        alt: "Toyota Fortuner right-hand-drive dashboard and leather cabin interior",
        label: "Dashboard & Interior",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/bmw.webp",
    luxuryImage: "/images/fleet/bmw.webp",
    imageAlt:
      "Metallic grey BMW 5 Series executive luxury sedan in front three-quarter view",
    imageNote:
      "Representative BMW luxury sedan photograph; exact series and color arranged by request.",
    gallery: [
      {
        src: "/images/fleet/bmw.webp",
        alt: "White BMW luxury sedan front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/bmw-side.webp",
        alt: "Metallic grey BMW luxury sedan side profile",
        label: "Side Profile",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/audi.webp",
    luxuryImage: "/images/fleet/audi.webp",
    imageAlt:
      "Metallic grey Audi flagship luxury sedan in front three-quarter view inside a luxury showroom",
    imageNote:
      "Representative Audi luxury sedan photograph; exact model and color arranged by request.",
    gallery: [
      {
        src: "/images/fleet/audi.webp",
        alt: "Metallic grey Audi luxury sedan front three-quarter showroom view",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/audi-interior.webp",
        alt: "Audi right-hand-drive cockpit dashboard and dual-screen interior",
        label: "Dashboard & Interior",
        isRepresentative: true,
      },
    ],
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
    image: "/images/fleet/jaguar-xf.webp",
    luxuryImage: "/images/fleet/jaguar-xf.webp",
    imageAlt:
      "Fuji white Jaguar XF luxury sedan in front three-quarter view inside an architectural showroom",
    imageNote:
      "Representative Jaguar XF photograph; exterior color subject to availability.",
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
    image: "/images/fleet/jaguar-xjl.webp",
    luxuryImage: "/images/fleet/jaguar-xjl.webp",
    imageAlt:
      "Deep claret metallic Jaguar XJL long-wheelbase flagship sedan in front three-quarter view",
    imageNote:
      "Representative Jaguar XJL photograph; exterior color subject to availability.",
    gallery: [
      {
        src: "/images/fleet/jaguar-xjl.webp",
        alt: "Jaguar XJL long-wheelbase sedan front three-quarter exterior",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/jaguar-xjl-rear.webp",
        alt: "Jaguar XJL rear three-quarter exterior showing signature LED tail lamps",
        label: "Rear Exterior",
        isRepresentative: true,
      },
    ],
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
      "Timeless prestige Mercedes-Benz trusted for corporate events, VIP movements, weddings, and celebrations.",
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
    image: "/images/fleet/mercedes-benz.webp",
    luxuryImage: "/images/fleet/mercedes-benz.webp",
    imageAlt:
      "Obsidian black Mercedes-Benz S-Class luxury sedan parked at a five-star hotel entrance at dusk",
    imageNote:
      "Representative Mercedes-Benz luxury sedan photograph; exact class and color arranged by request.",
    gallery: [
      {
        src: "/images/fleet/mercedes-benz.webp",
        alt: "Obsidian black Mercedes-Benz S-Class at five-star hotel entrance",
        label: "Front Three-Quarter",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/mercedes-interior.webp",
        alt: "Mercedes-Benz S-Class quilted leather dashboard and front cabin",
        label: "Dashboard & Interior",
        isRepresentative: true,
      },
      {
        src: "/images/fleet/gallery/mercedes-rear-seats.webp",
        alt: "Mercedes-Benz S-Class executive rear passenger seating with screens",
        label: "Passenger Seating",
        isRepresentative: true,
      },
    ],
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
      "Ultra-luxury Bentley reserved for signature weddings, grand entries, and landmark celebrations.",
    fullDescription:
      "For extraordinary milestones that call for unmistakable prestige, Omkar Travels accepts enquiries for Bentley luxury event arrangements—tailored for signature wedding entries, milestone anniversaries, and VIP occasions.",
    highlights: [
      "Ultra-luxury grand arrival presence",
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
    image: "/images/fleet/bentley.webp",
    luxuryImage: "/images/fleet/bentley.webp",
    imageAlt:
      "Onyx black Bentley Flying Spur ultra-luxury sedan in front three-quarter view outside a modern glass showroom",
    imageNote:
      "Representative Bentley photograph; arranged exclusively via advance enquiry.",
    ctaLabel: "Enquire Now",
  },
];

export const LUXURY_VEHICLES = VEHICLES.filter((v) => v.isLuxury);

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return VEHICLES.find((v) => v.slug === slug);
}
