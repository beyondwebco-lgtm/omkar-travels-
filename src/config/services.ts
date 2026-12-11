export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  recommendedVehicle: string;
  image: string;
  imageAlt: string;
  iconName:
    | "Car"
    | "MapPin"
    | "Plane"
    | "Briefcase"
    | "Heart"
    | "Users"
    | "Bus"
    | "CalendarCheck";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "local-car-rentals",
    title: "Local Car Rentals",
    description:
      "Comfortable transportation for everyday travel within Hyderabad.",
    recommendedVehicle: "Maruti Suzuki Swift Dzire / Toyota Etios",
    image: "/images/services/hero-sedan.webp",
    imageAlt: "Sedan car driving on a modern Hyderabad urban avenue",
    iconName: "Car",
  },
  {
    id: "outstation-trips",
    title: "Outstation Trips",
    description:
      "Convenient transportation for journeys beyond the city.",
    recommendedVehicle: "Toyota Innova Crysta / Toyota Innova",
    image: "/images/services/hero-innova-crysta.webp",
    imageAlt: "Toyota Innova Crysta traveling on an intercity expressway at twilight",
    iconName: "MapPin",
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    description:
      "Pickup and drop-off transportation for airport journeys.",
    recommendedVehicle: "Toyota Etios Sedan / Innova Crysta",
    image: "/images/services/airport-pickup.webp",
    imageAlt: "Toyota Innova Crysta with travel luggage outside a modern Hyderabad airport terminal",
    iconName: "Plane",
  },
  {
    id: "corporate-transportation",
    title: "Corporate Transportation",
    description:
      "Passenger transportation solutions for businesses and corporate events.",
    recommendedVehicle: "Innova Crysta (6+1) / SML Ultra Luxury Bus",
    image: "/images/services/about-fleet.webp",
    imageAlt: "Executive passenger fleet parked outside a contemporary corporate plaza",
    iconName: "Briefcase",
  },
  {
    id: "wedding-transportation",
    title: "Wedding Transportation",
    description:
      "Vehicle options for wedding guests and family functions.",
    recommendedVehicle: "Innova Crysta / SML Luxury Bus / 40-Seater Bus",
    image: "/images/fleet/sml-luxury-bus-21.webp",
    imageAlt: "SML Ultra Luxury Bus for wedding guest and family transfers",
    iconName: "Heart",
  },
  {
    id: "family-and-group-tours",
    title: "Family and Group Tours",
    description:
      "Spacious vehicles for family holidays and group journeys.",
    recommendedVehicle: "Tempo Traveller (12+1 / 16+1)",
    image: "/images/services/hero-tempo-traveller.webp",
    imageAlt: "Force Tempo Traveller cruising along a scenic highway at sunrise",
    iconName: "Users",
  },
  {
    id: "luxury-bus-rentals",
    title: "Luxury Bus Rentals",
    description:
      "Large-capacity transportation for organized group travel.",
    recommendedVehicle: "SML Ultra Luxury Bus (21+1 / 27+1)",
    image: "/images/services/hero-luxury-bus.webp",
    imageAlt: "Luxury passenger coach bus traveling on a modern expressway",
    iconName: "Bus",
  },
  {
    id: "event-transportation",
    title: "Event Transportation",
    description:
      "Transportation arrangements for private functions and special occasions.",
    recommendedVehicle: "40-Seater Bus / 50-Seater Bus",
    image: "/images/fleet/bus-50-seater.webp",
    imageAlt: "50-Seater passenger bus for large-scale event transportation",
    iconName: "CalendarCheck",
  },
];
