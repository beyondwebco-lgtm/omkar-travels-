"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Crown,
  Luggage,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { RGIA_AIRPORT_LOCATION } from "@/config/airport";

const AIRPORT_PILLARS = [
  { label: "Airport Pickup", icon: PlaneLanding },
  { label: "Airport Drop", icon: PlaneTakeoff },
  { label: "Luxury VIP Transfers", icon: Crown },
  { label: "Family & Group Coaches", icon: Users },
];

export function HomeAirportSection() {
  return (
    <section
      id="airport-transfers"
      aria-labelledby="home-airport-heading"
      className="relative py-16 sm:py-24 bg-navy text-pure-white overflow-hidden"
    >
      {/* Subtle Ambient Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-blue/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Airport Transfers</span>
            </div>

            <h2
              id="home-airport-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-pure-white"
            >
              From Your Doorstep to{" "}
              <span className="text-gold">Your Departure.</span>
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-pure-white/80">
              Experience comfortable and convenient airport transportation with
              Omkar Travels. Whether you are arriving in Hyderabad or heading
              to the airport, choose from our range of sedans, spacious SUVs,
              premium luxury cars and group transportation vehicles.
            </p>

            {/* Terminal Location Strip */}
            <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3.5 flex items-start gap-3">
              <Luggage
                className="h-5 w-5 text-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Primary Airport Hub
                </p>
                <p className="text-sm font-medium text-pure-white mt-0.5">
                  {RGIA_AIRPORT_LOCATION}
                </p>
              </div>
            </div>

            {/* Quick Capability Pills */}
            <div className="grid grid-cols-2 gap-2.5">
              {AIRPORT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-pure-white/90"
                  >
                    <Icon className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/airport-transfers?type=pickup#airport-booking"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy shadow-lg hover:bg-gold-soft transition-colors"
                >
                  <PlaneLanding className="h-4 w-4" aria-hidden="true" />
                  <span>Book Airport Pickup</span>
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/airport-transfers?type=drop#airport-booking"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 backdrop-blur-md px-5 py-3 text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
                >
                  <PlaneTakeoff className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Book Airport Drop</span>
                </Link>
              </motion.div>

              <Link
                href="/airport-transfers"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-gold hover:text-gold-soft transition-colors"
              >
                <span>Explore Airport Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {/* Right Visual Column */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-navy-elevated shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/services/airport-pickup.webp"
                  alt="Pearl white Toyota Innova Crysta with travel luggage outside a modern airport arrival terminal in Hyderabad"
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 bg-navy/90">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Sedans · SUVs · Luxury · Tempo Travellers
                  </p>
                  <p className="mt-1 text-sm text-pure-white/85">
                    Doorstep pickups &amp; terminal drops tailored for individuals,
                    families &amp; delegations.
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-gold shrink-0">
                  Since 2006
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
