export const DOCTOR_TRANSPORT_FREQUENCIES = [
  "One-Time Trip",
  "Daily",
  "Weekly",
  "Monthly",
  "Customized Schedule",
] as const;

export type DoctorTransportFrequency =
  (typeof DOCTOR_TRANSPORT_FREQUENCIES)[number];

export const DOCTOR_TRANSPORT_TYPES = [
  "Dedicated Doctor Transportation",
  "Daily Home-to-Hospital Transportation",
  "Hospital-to-Home Transportation",
  "Medical Professional Transportation",
  "Hospital Staff Transportation",
  "Medical Conference Transportation",
  "Healthcare Corporate Transportation",
  "Inter-Hospital Doctor Transfers",
  "Airport Transfers for Doctors",
  "Monthly Transportation Enquiries",
  "Medical Seminar & Event Transportation",
  "Group Transportation for Healthcare Teams",
] as const;

export type DoctorTransportType = (typeof DOCTOR_TRANSPORT_TYPES)[number];

export interface DoctorServiceItem {
  id: string;
  title: DoctorTransportType;
  description: string;
  category: "daily" | "conferences" | "teams";
  iconName:
    | "Stethoscope"
    | "Home"
    | "Building2"
    | "Briefcase"
    | "Users"
    | "Calendar"
    | "Award"
    | "ArrowLeftRight"
    | "Plane"
    | "Repeat"
    | "Mic"
    | "Bus";
}

export const DOCTOR_SERVICES: DoctorServiceItem[] = [
  {
    id: "dedicated-doctor-transport",
    title: "Dedicated Doctor Transportation",
    description:
      "Comfortable passenger rides tailored to the everyday mobility needs of doctors and clinicians across Hyderabad.",
    category: "daily",
    iconName: "Stethoscope",
  },
  {
    id: "daily-home-to-hospital",
    title: "Daily Home-to-Hospital Transportation",
    description:
      "Regular residential pickup enquiries coordinated around outpatient clinic and hospital arrival timings.",
    category: "daily",
    iconName: "Home",
  },
  {
    id: "hospital-to-home",
    title: "Hospital-to-Home Transportation",
    description:
      "Relaxed return rides from hospital campuses and medical centres back to your residence after duty hours.",
    category: "daily",
    iconName: "Building2",
  },
  {
    id: "medical-professional",
    title: "Medical Professional Transportation",
    description:
      "Air-conditioned sedans, SUVs, and executive vehicles suited for consultants, surgeons, and healthcare specialists.",
    category: "daily",
    iconName: "Briefcase",
  },
  {
    id: "hospital-staff-transport",
    title: "Hospital Staff Transportation",
    description:
      "Organized multi-passenger vehicle options for nursing teams, technicians, and administrative hospital personnel.",
    category: "teams",
    iconName: "Users",
  },
  {
    id: "medical-conference",
    title: "Medical Conference Transportation",
    description:
      "Coordinated travel for faculty, keynote speakers, and delegates attending conventions and symposiums in Hyderabad.",
    category: "conferences",
    iconName: "Calendar",
  },
  {
    id: "healthcare-corporate",
    title: "Healthcare Corporate Transportation",
    description:
      "Executive vehicle arrangements for diagnostic leadership, pharmaceutical visits, and hospital management teams.",
    category: "conferences",
    iconName: "Award",
  },
  {
    id: "inter-hospital-transfers",
    title: "Inter-Hospital Doctor Transfers",
    description:
      "Convenient point-to-point passenger transfers for visiting consultants working across multiple clinic locations.",
    category: "daily",
    iconName: "ArrowLeftRight",
  },
  {
    id: "airport-transfers-doctors",
    title: "Airport Transfers for Doctors",
    description:
      "Direct passenger pickups and drops between Rajiv Gandhi International Airport (RGIA) and Hyderabad hospitals or hotels.",
    category: "conferences",
    iconName: "Plane",
  },
  {
    id: "monthly-enquiries",
    title: "Monthly Transportation Enquiries",
    description:
      "Longer-term commuter arrangements discussed and customized directly with the Omkar Travels desk.",
    category: "daily",
    iconName: "Repeat",
  },
  {
    id: "medical-seminar-event",
    title: "Medical Seminar & Event Transportation",
    description:
      "Tailored guest cars and group coaches for CME workshops, academic seminars, and institutional ceremonies.",
    category: "conferences",
    iconName: "Mic",
  },
  {
    id: "group-healthcare-teams",
    title: "Group Transportation for Healthcare Teams",
    description:
      "12+1 & 16+1 Tempo Travellers and 21+1 to 50-seater coaches for outreach camps, conferences, and staff groups.",
    category: "teams",
    iconName: "Bus",
  },
];

export const DOCTOR_VEHICLE_GROUPS = [
  {
    id: "daily-doctor",
    title: "Daily Doctor Transportation",
    subtitle: "Efficient, comfortable sedans for regular hospital commutes",
    slugs: ["maruti-suzuki-swift-dzire", "toyota-etios-sedan"],
  },
  {
    id: "premium-doctor",
    title: "Premium Doctor Transportation",
    subtitle: "Spacious MPVs & SUVs for consultants and multi-hospital visits",
    slugs: [
      "toyota-innova-7-plus-1",
      "toyota-innova-crysta-6-plus-1",
      "toyota-innova-crysta-7-plus-1",
      "toyota-fortuner",
    ],
  },
  {
    id: "senior-executive-doctor",
    title: "Senior Doctors & Executive Transportation",
    subtitle:
      "Prestige luxury marques for senior clinicians, speakers, and guests",
    slugs: [
      "bmw",
      "audi",
      "mercedes-benz",
      "jaguar-xf",
      "jaguar-xjl",
      "bentley",
    ],
  },
  {
    id: "hospital-staff-teams",
    title: "Hospital Staff & Medical Team Transportation",
    subtitle: "Tempo Travellers and passenger coaches for team commutes & events",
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

export const MONTHLY_PLANS_LIST = [
  {
    title: "Daily Pickup & Drop",
    description:
      "Consistent everyday travel enquiries between residence, clinic, and hospital campuses.",
  },
  {
    title: "Weekly Transportation",
    description:
      "Scheduled weekly commuter arrangements for rotating OPD days or visiting clinics.",
  },
  {
    title: "Monthly Transportation",
    description:
      "Month-long vehicle enquiries structured around predictable weekday or full-month routines.",
  },
  {
    title: "Fixed-Route Transportation",
    description:
      "Dedicated point-to-point commuter plans along recurring Hyderabad corridors such as Kompally to Secunderabad or HITEC City.",
  },
  {
    title: "Multiple Hospital Visits",
    description:
      "Flexible itinerary enquiries for consulting specialists dividing hours across branches.",
  },
  {
    title: "Scheduled Shift Transportation",
    description:
      "Shift-based passenger pickup and drop coordination for hospital staff and teams.",
  },
  {
    title: "Long-Term Transportation Arrangements",
    description:
      "Extended corporate or personal vehicle agreements negotiated directly with Omkar Travels.",
  },
  {
    title: "Hospital Staff Transportation Contracts",
    description:
      "Institutional B2B commuter quotes tailored for medical staff rosters and shift sizes.",
  },
] as const;

export const HEALTHCARE_PARTNERSHIP_TARGETS = [
  "Private Hospitals",
  "Multispeciality Hospitals",
  "Medical Colleges",
  "Healthcare Organizations",
  "Clinics",
  "Diagnostic Centres",
  "Medical Conference Organizers",
] as const;

export const DOCTOR_FAQS = [
  {
    id: "doctor-how-to-book",
    question: "How can doctors or hospital teams enquire about transportation?",
    answer:
      "Submit the Doctor Transportation Booking Form on this page with your hospital/clinic name, route, travel date, preferred vehicle, and frequency (One-Time, Daily, Weekly, Monthly, or Customized Schedule) to send a direct WhatsApp enquiry (+91 95505 51342), or call +91 95505 51342.",
  },
  {
    id: "doctor-monthly-plans",
    question: "Are monthly or recurring daily commute arrangements available?",
    answer:
      "Yes. You can select Daily, Weekly, Monthly, or Customized Schedule in the booking form to request a customized quote tailored to your hospital schedule.",
  },
  {
    id: "doctor-scope-note",
    question: "Is this an ambulance or emergency medical transport service?",
    answer:
      "No. Omkar Travels provides regular passenger transportation exclusively for doctors, healthcare professionals, seminar guests, and hospital staff. We do not provide ambulance services, emergency medical transport, or patient medical assistance.",
  },
  {
    id: "doctor-conferences",
    question: "Can medical colleges or conference organizers book multiple vehicles?",
    answer:
      "Yes. Alongside sedans, Innova Crystas, and executive luxury cars for speakers and faculty, we offer 12+1 and 16+1 Tempo Travellers, SML Ultra Luxury Buses (21+1 & 27+1), and 40 & 50-Seater coaches for delegates and staff teams.",
  },
  {
    id: "doctor-privacy",
    question: "Do I need to share any patient or medical details?",
    answer:
      "No. Please do not enter patient records, medical history, or confidential clinical details—our booking enquiry only collects travel coordinates, passenger counts, and vehicle preferences.",
  },
] as const;

