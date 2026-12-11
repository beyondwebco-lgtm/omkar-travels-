"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Briefcase,
  Camera,
  Crown,
  Diamond,
  Eye,
  Heart,
  MessageCircle,
  Sparkles,
  Wine,
} from "lucide-react";
import { LUXURY_EVENT_TYPES } from "@/config/business";
import {
  LUXURY_OTHER_VEHICLE_LABEL,
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
  type Vehicle,
} from "@/config/fleet";
import { buildLuxuryVehicleWhatsAppUrl } from "@/lib/validation";
import { Reveal } from "@/components/motion/Reveal";
import { VehicleDetailModal } from "@/components/fleet/VehicleDetailModal";

const EVENT_SERVICE_CARDS = [
  {
    numeral: "I",
    title: "Wedding Car Rentals",
    description:
      "Graceful bridal, groom, and family ceremonial entries tailored to your wedding schedule.",
    icon: Heart,
  },
  {
    numeral: "II",
    title: "Engagements & Receptions",
    description:
      "Refined luxury arrivals for engagement ceremonies, sangeets, and evening receptions.",
    icon: Sparkles,
  },
  {
    numeral: "III",
    title: "Corporate Events",
    description:
      "Prestige executive transportation for summits, board visits, and hospitality movements.",
    icon: Briefcase,
  },
  {
    numeral: "IV",
    title: "VIP Transportation",
    description:
      "Discreet, coordinated luxury car arrangements for distinguished guests and dignitaries.",
    icon: Crown,
  },
  {
    numeral: "V",
    title: "Birthday & Anniversary Celebrations",
    description:
      "Memorable celebratory drives and surprise arrivals for milestone family occasions.",
    icon: Wine,
  },
  {
    numeral: "VI",
    title: "Pre-Wedding Photoshoots",
    description:
      "Iconic luxury vehicles available on request for editorial pre-wedding and couple shoots.",
    icon: Camera,
  },
  {
    numeral: "VII",
    title: "Special Occasions",
    description:
      "Bespoke vehicle requests customized around your celebration venue and duration.",
    icon: Award,
  },
] as const;

function LuxuryVehicleCard({
  vehicle,
  index,
  onViewDetails,
  quoteHref,
}: {
  vehicle: Vehicle;
  index: number;
  onViewDetails: (v: Vehicle) => void;
  quoteHref: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const indexCode = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.06, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-[#09090D] to-[#050507] border border-[#D8B673]/25 hover:border-[#EED29A]/60 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.95)] hover:-translate-y-1.5 transition-all duration-400"
    >
      {/* Top Champagne Hairline Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#EED29A]/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Showroom Stage Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#050507]">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/[0.03] via-[#D8B673]/10 to-white/[0.03]"
          />
        )}
        <Image
          src={vehicle.luxuryImage ?? vehicle.image}
          alt={vehicle.imageAlt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-transparent to-[#050507]/35" />

        {/* Subtle Overhead Spotlight Glow on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_20%,rgba(232,202,140,0.14),transparent_65%)]"
        />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#D8B673]/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EED29A]">
            <Crown className="h-3 w-3 text-[#D8B673]" aria-hidden="true" />
            <span>Atelier Fleet</span>
          </span>
          <span className="font-luxury italic text-sm text-[#D8B673]/80 tracking-wider">
            No. {indexCode}
          </span>
        </div>
      </div>

      {/* Showroom Plaque Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-luxury text-2xl sm:text-[1.7rem] font-semibold text-[#FAF6EE] tracking-tight leading-tight">
            <Link
              href={`/fleet/${vehicle.slug}`}
              className="hover:text-[#EED29A] transition-colors"
            >
              {vehicle.name}
            </Link>
          </h3>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8B673]/85 shrink-0">
            By Request
          </span>
        </div>

        <div
          aria-hidden="true"
          className="my-3.5 h-px w-14 bg-gradient-to-r from-[#D8B673]/70 to-transparent"
        />

        <p className="text-sm leading-relaxed text-[#C9C3B8]">
          {vehicle.shortDescription}
        </p>

        {/* Suitable Event Categories */}
        {vehicle.suitableEvents && vehicle.suitableEvents.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {vehicle.suitableEvents.map((evt) => (
              <span
                key={evt}
                className="inline-flex items-center gap-1 rounded-full border border-[#D8B673]/20 bg-[#D8B673]/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#EED29A]"
              >
                <span className="text-[8px] text-[#D8B673]" aria-hidden="true">
                  ◆
                </span>
                <span>{evt}</span>
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={buildLuxuryVehicleWhatsAppUrl(
                vehicle.name,
                vehicle.suitableEvents?.[0]
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#050608] shadow-[0_8px_22px_-8px_rgba(216,182,115,0.55)] hover:brightness-105 transition-all"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire Now</span>
            </a>

            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8B673]/40 bg-[#D8B673]/[0.07] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors"
            >
              <span>Request a Quote</span>
            </Link>
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-pure-white/80 hover:text-pure-white hover:border-[#D8B673]/35 transition-colors"
            >
              <Eye className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
              <span>View Details</span>
            </button>

            <Link
              href={`/fleet/${vehicle.slug}`}
              aria-label={`Open dedicated showcase page for ${vehicle.name}`}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 px-3.5 py-2 text-xs font-semibold text-[#EED29A] hover:bg-white/[0.06] hover:border-[#D8B673]/35 transition-colors"
            >
              <span>Showcase</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

interface LuxuryEventsSectionProps {
  isStandalonePage?: boolean;
}

export function LuxuryEventsSection({
  isStandalonePage = false,
}: LuxuryEventsSectionProps) {
  const [modalVehicle, setModalVehicle] = useState<Vehicle | null>(null);

  return (
    <section
      id="luxury-events"
      aria-labelledby="luxury-events-heading"
      className="relative py-20 sm:py-28 bg-[#050507] text-pure-white overflow-hidden border-y border-[#D8B673]/30"
    >
      {/* Unified Obsidian & Champagne Spotlight Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/services/luxury-showroom-bg.webp"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center opacity-20 mix-blend-soft-light"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(216,182,115,0.12),transparent_65%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/80 via-[#050507]/35 to-[#050507]/95" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EED29A]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#EED29A]/45 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Grand Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-10 border-b border-[#D8B673]/15">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/35 bg-[#D8B673]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EED29A] mb-5">
              <Diamond className="h-3 w-3 text-[#D8B673]" aria-hidden="true" />
              <span>Omkar Travels · Private Luxury Collection</span>
            </div>

            <h2
              id="luxury-events-heading"
              className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06]"
            >
              <span className="text-[#FAF6EE]">Arrive in </span>
              <span className="italic bg-gradient-to-r from-[#FAF0DC] via-[#E3C17D] to-[#BD9247] bg-clip-text text-transparent">
                Extraordinary Style
              </span>
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#C9C3B8] max-w-2xl">
              Discover our premium collection of luxury vehicles for weddings,
              corporate events, celebrations and special occasions.
            </p>
          </div>

          {!isStandalonePage && (
            <Link
              href="/luxury-events"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D8B673]/50 bg-[#D8B673]/10 px-7 py-3.5 text-sm font-semibold text-[#EED29A] hover:bg-gradient-to-r hover:from-[#EED29A] hover:to-[#C29B56] hover:text-[#050608] transition-all duration-300 shrink-0 self-start lg:self-auto"
            >
              <span>Enter Luxury Showroom</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {/* 7 Luxury Vehicle Cards + Private Concierge Bespoke Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {LUXURY_VEHICLES.map((vehicle, index) => (
            <LuxuryVehicleCard
              key={vehicle.slug}
              vehicle={vehicle}
              index={index}
              onViewDetails={setModalVehicle}
              quoteHref={
                isStandalonePage
                  ? `#luxury-booking-form`
                  : `/book-now?mode=luxury&vehicle=${vehicle.slug}`
              }
            />
          ))}

          {/* Other Luxury Cars — Available on Request (Bespoke Concierge Plaque) */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="sm:col-span-2 lg:col-span-2 relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#0B0B0F] via-[#060608] to-[#110E08] border border-[#D8B673]/45 p-7 sm:p-10 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.95)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D8B673]/10 blur-3xl"
            />
            <div className="relative space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/40 bg-[#D8B673]/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EED29A]">
                  <Crown className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
                  <span>Private Client Concierge</span>
                </div>
                <span className="font-luxury italic text-sm text-[#D8B673]/80">
                  Bespoke Sourcing
                </span>
              </div>

              <h3 className="font-luxury text-3xl sm:text-4xl font-semibold text-[#FAF6EE] leading-tight">
                {LUXURY_OTHER_VEHICLE_LABEL}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[#C9C3B8] max-w-2xl">
                Seeking an additional luxury marque, coordinated bridal convoy,
                or tailored VIP fleet arrangement for your event date in
                Hyderabad? Share your occasion requirements with our team for
                bespoke availability and a private quotation.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {LUXURY_EVENT_TYPES.map((evt) => (
                  <span
                    key={evt}
                    className="rounded-full border border-[#D8B673]/20 bg-white/[0.03] px-3 py-1 text-xs text-[#EED29A]"
                  >
                    {evt}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={buildLuxuryVehicleWhatsAppUrl(
                  LUXURY_OTHER_VEHICLE_LABEL,
                  "Custom Luxury Event Enquiry"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-7 py-3 text-sm font-semibold text-[#050608] shadow-[0_10px_28px_-10px_rgba(216,182,115,0.6)] hover:brightness-105 transition-all"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire Now</span>
              </a>
              <Link
                href={
                  isStandalonePage
                    ? "#luxury-booking-form"
                    : `/book-now?mode=luxury&vehicle=${LUXURY_OTHER_VEHICLE_SLUG}`
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 bg-[#D8B673]/[0.06] px-7 py-3 text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </div>

        {/* Luxury & Event Services Atelier Grid */}
        <div className="mt-20 pt-16 border-t border-[#D8B673]/15">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8B673]">
                Luxury &amp; Event Services
              </p>
              <h3 className="mt-2 font-luxury text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
                Signature Occasions &amp; Ceremonies
              </h3>
            </div>
            <p className="text-sm text-[#C9C3B8] max-w-md">
              Curated luxury arrival arrangements across Hyderabad for weddings,
              dignitaries, corporate gatherings, and private celebrations.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EVENT_SERVICE_CARDS.map((evt, idx) => {
              const Icon = evt.icon;
              return (
                <Reveal key={evt.title} delay={idx * 0.04}>
                  <div className="group h-full rounded-2xl border border-[#D8B673]/18 bg-gradient-to-b from-[#09090D] to-[#050507] hover:border-[#EED29A]/50 p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D8B673]/12 border border-[#D8B673]/30 text-[#EED29A]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="font-luxury italic text-sm text-[#D8B673]/70">
                          {evt.numeral}
                        </span>
                      </div>
                      <h4 className="font-luxury text-xl font-semibold text-[#FAF6EE] group-hover:text-[#EED29A] transition-colors">
                        {evt.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#C9C3B8]/85">
                        {evt.description}
                      </p>
                    </div>
                    <a
                      href={buildLuxuryVehicleWhatsAppUrl(
                        "Luxury & Event Car",
                        evt.title
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-[#EED29A] hover:text-pure-white transition-colors"
                    >
                      <span>Enquire for {evt.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <VehicleDetailModal
        vehicle={modalVehicle}
        onClose={() => setModalVehicle(null)}
      />
    </section>
  );
}
