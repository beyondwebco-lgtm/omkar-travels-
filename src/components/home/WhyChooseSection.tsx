"use client";

import {
  CarFront,
  Compass,
  Headset,
  MapPinned,
  MessageSquareText,
  UsersRound,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const BENTO_HIGHLIGHTS = [
  {
    title: "Wide Range of Vehicles",
    description:
      "Choose across sedans, Toyota Innova and Innova Crysta MPVs, 12+1 and 16+1 Tempo Travellers, SML Ultra Luxury Buses, and 40 & 50-seater passenger coaches.",
    icon: CarFront,
    span: "lg:col-span-2 bg-navy text-pure-white border-white/10",
    accentDark: true,
  },
  {
    title: "Flexible Travel Options",
    description:
      "Enquire for local city travel, airport transfers, one-way drops, round trips, or multi-day outstation schedules.",
    icon: Compass,
    span: "lg:col-span-1 bg-pure-white text-navy border-navy/10",
    accentDark: false,
  },
  {
    title: "Individual and Group Transportation",
    description:
      "From solo executive commutes to 50-guest wedding and event logistics, match your group size cleanly.",
    icon: UsersRound,
    span: "lg:col-span-1 bg-pure-white text-navy border-navy/10",
    accentDark: false,
  },
  {
    title: "Convenient Booking Enquiries",
    description:
      "Structured quotation requests sent straight to WhatsApp or handled directly by phone with zero complicated portals.",
    icon: MessageSquareText,
    span: "lg:col-span-1 bg-pure-white text-navy border-navy/10",
    accentDark: false,
  },
  {
    title: "Local Hyderabad-Based Business",
    description:
      "Established in 2006 in Kompally, Hyderabad and registered under the Telangana Shops & Establishments Act, 1988 for grounded local accountability.",
    icon: MapPinned,
    span: "lg:col-span-1 bg-pure-white text-navy border-navy/10",
    accentDark: false,
  },
  {
    title: "20+ Years of Travel Experience",
    description:
      "Serving your travel needs since 2006 with direct coordination from the Omkar Travels team to match the right vehicle and seating configuration to your journey.",
    icon: Headset,
    span: "lg:col-span-3 bg-brand-blue text-pure-white border-white/10",
    accentDark: true,
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="py-16 sm:py-24 bg-pure-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
            Why Choose Omkar Travels
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
          >
            Built Around Clarity & Comfort
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted">
            Two decades of travel excellence and practical vehicle options from
            a Kompally passenger transportation provider serving your travel
            needs since 2006.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENTO_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.05} className={item.span}>
                <div
                  className={`h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-sm ${item.span}`}
                >
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl mb-5 ${
                      item.accentDark
                        ? "bg-white/10 text-gold border border-white/15"
                        : "bg-off-white text-brand-blue border border-navy/10"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className={`font-heading text-xl font-bold ${
                        item.accentDark ? "text-pure-white" : "text-navy"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                        item.accentDark ? "text-pure-white/80" : "text-muted"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
