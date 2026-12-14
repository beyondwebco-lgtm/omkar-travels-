"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Eye, Phone, Users, MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  VEHICLE_CATEGORY_FILTERS,
  VEHICLES,
  type Vehicle,
  type VehicleCategorySlug,
} from "@/config/fleet";
import { buildVehicleWhatsAppUrl } from "@/lib/validation";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { VehicleDetailModal } from "./VehicleDetailModal";

function VehicleCard({
  vehicle,
  onViewDetails,
}: {
  vehicle: Vehicle;
  onViewDetails: (v: Vehicle) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -4 }}
      transition={{
        layout: { type: "spring", stiffness: 300, damping: 28 },
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-pure-white border border-navy/10 shadow-[0_10px_30px_-14px_rgba(7,20,38,0.12)] hover:shadow-[0_24px_50px_-16px_rgba(7,20,38,0.2)] transition-shadow duration-300 min-w-[290px] sm:min-w-0 snap-start"
    >
      {/* Image Frame with Skeleton Placeholder & Hover Zoom */}
      <div className="relative aspect-video w-full overflow-hidden bg-navy/5">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-r from-navy/5 via-navy/10 to-navy/5"
          />
        )}
        <Image
          src={vehicle.image}
          alt={vehicle.imageAlt}
          fill
          unoptimized
          loading="lazy"
          sizes="(max-width: 640px) 88vw, (max-width: 1024px) 48vw, 33vw"
          onLoad={() => setLoaded(true)}
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-navy/85 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold border border-white/15">
            {vehicle.categoryLabel}
          </span>
          {vehicle.seatingDisplay && (
            <span className="inline-flex items-center gap-1 rounded-full bg-pure-white/95 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
              <Users className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              <span>{vehicle.seatingDisplay}</span>
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-lg sm:text-xl font-bold text-navy leading-snug">
            <Link
              href={`/fleet/${vehicle.slug}`}
              className="hover:text-brand-blue transition-colors"
            >
              {vehicle.name}
            </Link>
          </h3>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-muted line-clamp-2">
          {vehicle.shortDescription}
        </p>

        <div className="mt-4 pt-4 border-t border-navy/10 flex items-center justify-between text-xs">
          <span className="font-medium text-muted">Tariff & Availability</span>
          <span className="font-semibold text-brand-blue">Request a Quote</span>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <a
            href={buildVehicleWhatsAppUrl(vehicle.name)}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-handled="true"
            onClick={() =>
              trackWhatsAppClick({
                location: "fleet_card",
                vehicleName: vehicle.name,
                vehicleSlug: vehicle.slug,
                category: vehicle.categorySlug,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{vehicle.ctaLabel}</span>
          </a>

          <a
            href={BUSINESS_CONFIG.phoneHref}
            data-analytics-handled="true"
            onClick={() =>
              trackPhoneClick({
                location: "fleet_card",
                phoneNumber: BUSINESS_CONFIG.phoneDisplay,
                vehicleName: vehicle.name,
                vehicleSlug: vehicle.slug,
              })
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/15 bg-off-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-navy hover:bg-navy/5 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/10 px-3 py-2 text-xs font-semibold text-navy/80 hover:text-navy hover:border-navy/25 transition-colors"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View Details</span>
          </button>

          <Link
            href={`/fleet/${vehicle.slug}`}
            aria-label={`View full page for ${vehicle.name}`}
            className="inline-flex items-center justify-center rounded-xl border border-navy/10 px-3 py-2 text-xs font-semibold text-brand-blue hover:bg-brand-blue hover:text-pure-white transition-colors"
          >
            <span>Page</span>
            <ArrowUpRight className="h-3.5 w-3.5 ml-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

interface FleetSectionProps {
  initialCategory?: "all" | VehicleCategorySlug;
  showHeading?: boolean;
}

export function FleetSection({
  initialCategory = "all",
  showHeading = true,
}: FleetSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | VehicleCategorySlug
  >(initialCategory);
  const [modalVehicle, setModalVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles =
    selectedCategory === "all"
      ? VEHICLES
      : VEHICLES.filter((v) => v.categorySlug === selectedCategory);

  return (
    <section
      id="our-fleet"
      aria-labelledby="fleet-section-heading"
      className="py-16 sm:py-24 bg-off-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Our Fleet Catalogue
              </p>
              <h2
                id="fleet-section-heading"
                className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
              >
                Vehicles Built for Every Journey
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted">
                Choose from city sedans, executive MPVs, Tempo Travellers, SML
                Ultra Luxury Buses, and large passenger coaches.
              </p>
            </div>
            <p className="text-xs font-medium text-muted sm:hidden">
              Swipe horizontally or filter by category →
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8"
        >
          {VEHICLE_CATEGORY_FILTERS.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  active
                    ? "text-pure-white"
                    : "bg-pure-white text-charcoal border border-navy/10 hover:border-navy/30"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="fleet-filter-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-navy shadow-md"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Grid on Tablet/Desktop + Horizontal Snap Swipe on Mobile */}
        <motion.div
          layout
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.slug}
                vehicle={vehicle}
                onViewDetails={setModalVehicle}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <VehicleDetailModal
        vehicle={modalVehicle}
        onClose={() => setModalVehicle(null)}
      />
    </section>
  );
}
