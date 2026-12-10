export interface DestinationItem {
  slug: string;
  name: string;
  region: string;
  tripFocus: string;
  recommendedFleet: string;
  image: string;
  imageAlt: string;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    slug: "hyderabad",
    name: "Hyderabad",
    region: "Telangana · Local & NCR",
    tripFocus: "City commutes, Kompally pickups, corporate travel & airport transfers",
    recommendedFleet: "Swift Dzire, Etios, Innova Crysta",
    image: "/images/destinations/hyderabad.webp",
    imageAlt: "Architectural landmark illustration of Hyderabad and Charminar",
  },
  {
    slug: "srisailam",
    name: "Srisailam",
    region: "Andhra Pradesh · Temple & Hills",
    tripFocus: "Family pilgrimage journeys and Nallamala hill highway trips",
    recommendedFleet: "Innova Crysta, Tempo Traveller 12+1",
    image: "/images/destinations/srisailam.webp",
    imageAlt: "Scenic dam and forest hills illustration representing Srisailam",
  },
  {
    slug: "tirupati",
    name: "Tirupati",
    region: "Andhra Pradesh · Pilgrimage",
    tripFocus: "Multi-day family and group temple trip enquiries",
    recommendedFleet: "Innova Crysta, Tempo Traveller, Luxury Bus",
    image: "/images/destinations/tirupati.webp",
    imageAlt: "Tirumala hills and temple gopuram illustration representing Tirupati",
  },
  {
    slug: "vijayawada",
    name: "Vijayawada",
    region: "Andhra Pradesh · Intercity",
    tripFocus: "Business, family function and intercity highway travel",
    recommendedFleet: "Toyota Etios, Innova Crysta, 16+1 Tempo",
    image: "/images/destinations/vijayawada.webp",
    imageAlt: "Prakasam Barrage over the Krishna River illustration representing Vijayawada",
  },
  {
    slug: "warangal",
    name: "Warangal",
    region: "Telangana · Heritage",
    tripFocus: "Same-day heritage excursions and family gatherings",
    recommendedFleet: "Swift Dzire, Toyota Innova, Tempo Traveller",
    image: "/images/destinations/warangal.webp",
    imageAlt: "Kakatiya Kala Thoranam stone gateway illustration representing Warangal",
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    region: "Karnataka · Corporate & Intercity",
    tripFocus: "Long-distance corporate and group outstation travel",
    recommendedFleet: "Innova Crysta, SML Ultra Luxury Bus",
    image: "/images/destinations/bengaluru.webp",
    imageAlt: "Tree-lined avenue and civic architecture illustration representing Bengaluru",
  },
  {
    slug: "chennai",
    name: "Chennai",
    region: "Tamil Nadu · Coastal Corridor",
    tripFocus: "Interstate family, event and group coach enquiries",
    recommendedFleet: "Innova Crysta, SML Bus, 40-Seater Bus",
    image: "/images/destinations/chennai.webp",
    imageAlt: "Chennai Central Railway Station heritage red-brick facade and clocktower representing Chennai",
  },
  {
    slug: "goa",
    name: "Goa",
    region: "Goa · Group Holiday",
    tripFocus: "Multi-day group road trips and vacation transportation",
    recommendedFleet: "Tempo Traveller 12+1 / 16+1, SML Luxury Bus",
    image: "/images/destinations/goa.webp",
    imageAlt: "Sunny tropical Goa beach cove framed by palm trees and coastal headland",
  },
];
