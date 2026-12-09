export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "how-to-book",
    question: "How can I book a vehicle?",
    answer:
      "You can submit your travel details through our Quick Booking form or Book Now page to generate a direct WhatsApp enquiry, or call +91 98665 96584 / +91 95505 51342 to speak directly with the Omkar Travels team.",
  },
  {
    id: "vehicle-types",
    question: "What types of vehicles are available?",
    answer:
      "Our fleet includes Sedans (Maruti Suzuki Swift Dzire, Toyota Etios Sedan), SUVs & MPVs (Toyota Innova 7+1, Toyota Innova Crysta 6+1 and 7+1), Tempo Travellers (12+1 and 16+1), SML Ultra Luxury Buses (21+1 and 27+1), and large 40-Seater and 50-Seater passenger buses.",
  },
  {
    id: "group-travel",
    question: "Can I book a vehicle for group travel?",
    answer:
      "Yes. Depending on your group size, we offer 12+1 and 16+1 Tempo Travellers, 21+1 and 27+1 SML Ultra Luxury Buses, and 40-Seater or 50-Seater buses for family functions, weddings, corporate events, and tours.",
  },
  {
    id: "travel-quotation",
    question: "How can I get a travel quotation?",
    answer:
      "Share your pickup location, drop destination, journey date, pickup time, trip type, and preferred vehicle via our enquiry form or WhatsApp (+91 98665 96584), and our team will respond with availability and a tailored quote.",
  },
  {
    id: "outstation-journey",
    question: "Can I enquire about an outstation journey?",
    answer:
      "Yes. You can select 'Outstation Trip', 'Round Trip', or 'One-Way Trip' in our enquiry form to request availability and a quotation for destinations beyond Hyderabad.",
  },
  {
    id: "tempo-and-buses",
    question: "Are Tempo Travellers and buses available?",
    answer:
      "Yes. Both Tempo Travellers (12+1 and 16+1 Seaters) and luxury as well as large passenger buses (21+1, 27+1, 40-Seater, and 50-Seater) are listed in our fleet for direct booking enquiries.",
  },
  {
    id: "contact-omkar",
    question: "How can I contact Omkar Travels?",
    answer:
      "You can call us at +91 98665 96584 or +91 95505 51342, message us on WhatsApp at +91 98665 96584, or visit our registered office at NCL Enclave, D-Mart Backside, Kompally, Hyderabad – 500055.",
  },
  {
    id: "location-omkar",
    question: "Where is Omkar Travels located?",
    answer:
      "Omkar Travels is located at H.No. 8-66/P, Plot No. 125/P, NCL Enclave, Ground Floor, D-Mart Backside, Kompally, Hyderabad – 500055, Telangana, India.",
  },
];
