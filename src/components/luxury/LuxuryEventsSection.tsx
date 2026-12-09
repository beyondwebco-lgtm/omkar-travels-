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
    title: "Wedding Car Rentals",
    description:
      "Graceful bridal, groom, and family ceremonial entries tailored to your wedding schedule.",
    icon: Heart,
  },
  {
    title: "Engagements & Receptions",
    description:
      "Refined luxury arrivals for engagement ceremonies, sangeets, and evening receptions.",
    icon: Sparkles,
  },
  {
    title: "Corporate Events",
    description:
      "Prestige executive transportation for summits, board visits, and hospitality movements.",
    icon: Briefcase,
  },
  {
    title: "VIP Transportation",
    description:
      "Discreet, coordinated luxury car arrangements for distinguished guests and dignitaries.",
    icon: Crown,
  },
  {
    title: "Birthday & Anniversary Celebrations",
    description:
      "Memorable celebratory drives and surprise arrivals for milestone family occasions.",
    icon: Wine,
  },
  {
    title: "Pre-Wedding Photoshoots",
    description:
      "Iconic luxury vehicles available on request for editorial pre-wedding and couple shoots.",
    icon: Camera,
  },
  {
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

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-[#0B0F17] border border-gold/25 shadow-[0_24px_60px_-22px_rgba(0,0,0,0.85)] hover:border-gold/55 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Showroom Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#05070B]">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/5 via-gold/10 to-white/5"
          />
        )}
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent" />
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-gold/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            <Crown className="h-3 w-3" aria-hidden="true" />
            <span>Luxury & Event</span>
          </span>
          <span className="rounded-full bg-gold/15 border border-gold/30 px-2.5 py-0.5 text-[11px] font-medium text-gold-soft">
            On Request
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-pure-white tracking-tight">
          <Link
            href={`/fleet/${vehicle.slug}`}
            className="hover:text-gold transition-colors"
          >
            {vehicle.name}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-pure-white/75">
          {vehicle.shortDescription}
        </p>

        {/* Suitable Event Categories */}
        {vehicle.suitableEvents && vehicle.suitableEvents.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {vehicle.suitableEvents.map((evt) => (
              <span
                key={evt}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-gold-soft"
              >
                {evt}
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
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#070B12] hover:bg-gold-soft transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire Now</span>
            </a>

            <Link
              href={quoteHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-gold hover:bg-gold hover:text-[#070B12] transition-colors"
            >
              <span>Request a Quote</span>
            </Link>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-pure-white/85 hover:text-pure-white hover:border-white/30 transition-colors"
            >
              <Eye className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>View Details</span>
            </button>

            <Link
              href={`/fleet/${vehicle.slug}`}
              aria-label={`Open full detail page for ${vehicle.name}`}
              className="inline-flex items-center justify-center rounded-xl border border-white/15 px-3 py-2 text-xs font-semibold text-gold hover:bg-white/10 transition-colors"
            >
              <span>Page</span>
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
      className="relative py-18 sm:py-26 bg-[#06090F] text-pure-white overflow-hidden border-y border-gold/20"
    >
      {/* Subtle Champagne Showroom Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,166,107,0.14),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-4">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Luxury &amp; Event Cars</span>
            </div>

            {isStandalonePage ? (
              <h2
                id="luxury-events-heading"
                className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-pure-white"
              >
                Arrive in Extraordinary Style
              </h2>
            ) : (
              <h2
                id="luxury-events-heading"
                className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-pure-white"
              >
                Arrive in Extraordinary Style
              </h2>
            )}

            <p className="mt-3.5 text-base sm:text-lg leading-relaxed text-pure-white/75 max-w-2xl">
              Discover our premium collection of luxury vehicles for weddings,
              corporate events, celebrations and special occasions.
            </p>
          </div>

          {!isStandalonePage && (
            <Link
              href="/luxury-events"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-6 py-3 text-sm font-semibold text-gold hover:bg-gold hover:text-[#070B12] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Explore Luxury &amp; Events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {/* 7 Luxury Vehicle Cards + Other Luxury Cars Available on Request */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

          {/* Other Luxury Cars — Available on Request */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="sm:col-span-2 lg:col-span-2 flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F1725] via-[#0A0F1A] to-[#17120B] border border-gold/40 p-7 sm:p-9 shadow-[0_24px_60px_-22px_rgba(0,0,0,0.85)]"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bespoke Requests</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-pure-white">
                {LUXURY_OTHER_VEHICLE_LABEL}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-pure-white/75 max-w-2xl">
                Looking for a specific luxury marque, vintage-style wedding
                arrival, or multi-car convoy for a wedding, engagement,
                corporate gala, or photoshoot? Contact Omkar Travels with your
                date and event details for tailored availability and a custom
                quotation.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {LUXURY_EVENT_TYPES.map((evt) => (
                  <span
                    key={evt}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gold-soft"
                  >
                    {evt}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={buildLuxuryVehicleWhatsAppUrl(
                  LUXURY_OTHER_VEHICLE_LABEL,
                  "Custom Luxury Event Enquiry"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-[#070B12] hover:bg-gold-soft transition-colors"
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
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/5 px-6 py-3 text-sm font-semibold text-gold hover:bg-gold hover:text-[#070B12] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </div>

        {/* Luxury & Event Services Showcase */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <Reveal className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Luxury &amp; Event Services
            </p>
            <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-pure-white">
              Curated Occasions We Cater To
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EVENT_SERVICE_CARDS.map((evt, idx) => {
              const Icon = evt.icon;
              return (
                <Reveal key={evt.title} delay={idx * 0.04}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-gold/35 p-5 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 border border-gold/30 text-gold mb-3.5">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h4 className="font-heading text-base font-bold text-pure-white">
                        {evt.title}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-pure-white/70">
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
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:text-gold-soft transition-colors"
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
