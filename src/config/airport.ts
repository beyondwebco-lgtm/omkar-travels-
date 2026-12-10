export const RGIA_AIRPORT_LOCATION =
  "Rajiv Gandhi International Airport (RGIA), Shamshabad, Hyderabad";

export const AIRPORT_TRANSFER_TYPES = [
  "Airport Pickup",
  "Airport Drop",
  "Round Trip",
] as const;

export type AirportTransferType = (typeof AIRPORT_TRANSFER_TYPES)[number];

export interface AirportServiceDetail {
  id: string;
  title: string;
  description: string;
  iconName:
    | "PlaneLanding"
    | "PlaneTakeoff"
    | "Repeat"
    | "Briefcase"
    | "Crown"
    | "Users"
    | "Bus"
    | "Building2"
    | "Hotel"
    | "Compass";
}

export const AIRPORT_SERVICES: AirportServiceDetail[] = [
  {
    id: "airport-pickup",
    title: "Airport Pickup",
    description:
      "Smooth pickup arrangements from Rajiv Gandhi International Airport (RGIA), Shamshabad to any Hyderabad neighbourhood.",
    iconName: "PlaneLanding",
  },
  {
    id: "airport-drop",
    title: "Airport Drop",
    description:
      "Comfortable doorstep departures from your home, hotel, or office directly to the RGIA departure terminal.",
    iconName: "PlaneTakeoff",
  },
  {
    id: "airport-round-trip",
    title: "Airport Round-Trip Transfers",
    description:
      "Coordinated two-way airport transfer enquiries for short visits, family arrivals, and return travel schedules.",
    iconName: "Repeat",
  },
  {
    id: "corporate-airport",
    title: "Corporate Airport Transfers",
    description:
      "Executive sedans, Innova Crysta MPVs, and VIP vehicles suited for visiting directors, clients, and delegates.",
    iconName: "Briefcase",
  },
  {
    id: "luxury-airport",
    title: "Luxury Airport Transfers",
    description:
      "Arrive or depart in distinguished comfort with BMW, Audi, Jaguar, Mercedes-Benz, Toyota Fortuner, or Bentley options.",
    iconName: "Crown",
  },
  {
    id: "family-airport",
    title: "Family Airport Transportation",
    description:
      "Spacious sedans and 6+1 or 7+1 SUVs providing comfortable seating for families travelling with luggage.",
    iconName: "Users",
  },
  {
    id: "group-airport",
    title: "Group Airport Transportation",
    description:
      "12+1 & 16+1 Tempo Travellers and 21+1 to 50-seater buses for delegations, wedding guests, and group arrivals.",
    iconName: "Bus",
  },
  {
    id: "hotel-to-airport",
    title: "Hotel-to-Airport Transfers",
    description:
      "Direct pickup from major hotels across HITEC City, Banjara Hills, Jubilee Hills, and Begumpet to Shamshabad Airport.",
    iconName: "Hotel",
  },
  {
    id: "airport-to-hotel",
    title: "Airport-to-Hotel Transfers",
    description:
      "Seamless terminal-to-hotel rides arranged for solo travellers, visiting families, and hospitality guests.",
    iconName: "Building2",
  },
  {
    id: "outstation-airport",
    title: "Outstation Airport Transfers",
    description:
      "Direct intercity travel from RGIA Shamshabad to destinations across Telangana and neighbouring states.",
    iconName: "Compass",
  },
];

export const AIRPORT_VEHICLE_GROUPS = [
  {
    id: "economy",
    title: "Economy & Comfortable Travel",
    subtitle: "Efficient sedans suited for solo passengers and small families",
    slugs: ["maruti-suzuki-swift-dzire", "toyota-etios-sedan"],
  },
  {
    id: "family-executive",
    title: "Family & Executive Travel",
    subtitle: "Spacious MPVs and SUVs for comfortable highway airport runs",
    slugs: [
      "toyota-innova-7-plus-1",
      "toyota-innova-crysta-6-plus-1",
      "toyota-innova-crysta-7-plus-1",
      "toyota-fortuner",
    ],
  },
  {
    id: "premium-vip",
    title: "Premium & VIP Transfers",
    subtitle: "Executive & luxury marques for special arrivals and corporate VIPs",
    slugs: [
      "bmw",
      "audi",
      "jaguar-xf",
      "jaguar-xjl",
      "mercedes-benz",
      "bentley",
    ],
  },
  {
    id: "group",
    title: "Group Airport Transfers",
    subtitle: "Tempo Travellers and passenger coaches for group travel",
    slugs: [
      "tempo-traveller-12-plus-1",
      "tempo-traveller-16-plus-1",
      "sml-ultra-luxury-bus-21-plus-1",
      "sml-ultra-luxury-bus-27-plus-1",
      "40-seater-bus",
      "50-seater-bus",
    ],
  },
] as const;

export const AIRPORT_COVERAGE_LOCATIONS = [
  "Kompally",
  "Secunderabad",
  "Alwal",
  "Medchal",
  "Kukatpally",
  "Miyapur",
  "Gachibowli",
  "HITEC City",
  "Madhapur",
  "Kondapur",
  "Financial District",
  "Jubilee Hills",
  "Banjara Hills",
  "Uppal",
  "LB Nagar",
  "Shamshabad",
] as const;

export const AIRPORT_HIGHLIGHTS = [
  {
    title: "Convenient Airport Pickup & Drop",
    description:
      "Flexible enquiry options for arrivals, departures, and two-way airport transportation via Shamshabad RGIA.",
  },
  {
    title: "Doorstep Transportation",
    description:
      "Direct travel between your home, hotel, or office across Hyderabad and the airport terminal.",
  },
  {
    title: "Premium Vehicle Options",
    description:
      "Choose across sedans, Toyota Innova Crysta, Fortuner, luxury marques, Tempo Travellers, and coaches.",
  },
  {
    title: "Family & Group Travel",
    description:
      "Accommodate small family groups or larger wedding and corporate delegations comfortably.",
  },
  {
    title: "Corporate & VIP Transportation",
    description:
      "Executive and luxury vehicles tailored for visiting guests, corporate travel, and special occasions.",
  },
  {
    title: "Flexible Booking Enquiries",
    description:
      "Share flight timings, passenger count, and luggage count ahead of travel for personalized coordination.",
  },
  {
    title: "Easy WhatsApp Booking",
    description:
      "Generate a clean, structured airport transfer enquiry routed directly to our WhatsApp desk.",
  },
  {
    title: "Travel Experience Since 2006",
    description:
      "Serving Hyderabad travellers for two decades under the leadership of P. Sahadev Reddy.",
  },
] as const;

export const AIRPORT_FAQS = [
  {
    id: "airport-booking",
    question: "How can I book an airport pickup or drop in Hyderabad?",
    answer:
      "Complete our Airport Transfer Booking Form with your transfer type, pickup/drop location, travel date, flight details, and preferred vehicle to send a structured enquiry on WhatsApp (+91 98665 96584), or call +91 98665 96584 / +91 95505 51342.",
  },
  {
    id: "rgia-coverage",
    question: "Which Hyderabad areas are covered for RGIA Airport transfers?",
    answer:
      "You can enquire for pickups and drops across Kompally, Secunderabad, Alwal, Medchal, Kukatpally, Miyapur, Gachibowli, HITEC City, Madhapur, Kondapur, Financial District, Jubilee Hills, Banjara Hills, Uppal, LB Nagar, Shamshabad, and other Hyderabad or outstation locations.",
  },
  {
    id: "airport-vehicles",
    question: "Which vehicles are available for airport pickup and drop?",
    answer:
      "We offer Swift Dzire and Toyota Etios sedans, Toyota Innova (7+1), Innova Crysta (6+1 & 7+1), Toyota Fortuner, luxury marques (BMW, Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, Bentley), Tempo Travellers (12+1 & 16+1), SML Ultra Luxury Buses, and 40 & 50-seater coaches.",
  },
  {
    id: "flight-number",
    question: "Should I share my flight number and arrival or departure time?",
    answer:
      "Sharing your flight number and scheduled arrival or departure time is optional, though helpful so our team can coordinate your requested pickup timing when preparing your quotation.",
  },
  {
    id: "group-airport-transfer",
    question: "Can I arrange group airport transportation for guests or teams?",
    answer:
      "Yes. You can select 12+1 or 16+1 Tempo Travellers, 21+1 or 27+1 SML Ultra Luxury Buses, or 40-Seater and 50-Seater coaches for wedding guests, corporate delegations, and large family groups.",
  },
  {
    id: "airport-round-trip",
    question: "Can I enquire for an airport round trip or outstation transfer?",
    answer:
      "Yes. Select 'Round Trip' in the Airport Transfer Booking Form to include your return date and time, or mention outstation destinations in your pickup/drop details for a tailored quotation.",
  },
] as const;
