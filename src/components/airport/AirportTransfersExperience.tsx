"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  ChevronDown,
  Compass,
  Crown,
  Eye,
  Hotel,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Repeat,
  ShieldCheck,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  AIRPORT_COVERAGE_LOCATIONS,
  AIRPORT_FAQS,
  AIRPORT_HIGHLIGHTS,
  AIRPORT_SERVICES,
  AIRPORT_VEHICLE_GROUPS,
  RGIA_AIRPORT_LOCATION,
  type AirportServiceDetail,
} from "@/config/airport";
import { VEHICLES, type Vehicle } from "@/config/fleet";
import { buildVehicleWhatsAppUrl } from "@/lib/validation";
import { Reveal } from "@/components/motion/Reveal";
import { VehicleDetailModal } from "@/components/fleet/VehicleDetailModal";
import { BookingProcessSection } from "@/components/home/BookingProcessSection";
import { AirportTransferForm } from "./AirportTransferForm";
import { AirportBookingClient } from "./AirportBookingClient";

const AIRPORT_ICON_MAP: Record<
  AirportServiceDetail["iconName"],
  typeof PlaneLanding
> = {
  PlaneLanding,
  PlaneTakeoff,
  Repeat,
  Briefcase,
  Crown,
  Users,
  Bus,
  Building2,
  Hotel,
  Compass,
};

export function AirportTransfersExperience() {
  const heroParallaxRef = useRef<HTMLDivElement>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    AIRPORT_FAQS[0]?.id ?? null
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const onScroll = () => {
      if (!heroParallaxRef.current) return;
      const offset = Math.min(window.scrollY * 0.16, 80);
      heroParallaxRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const defaultWhatsAppHref = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about an airport pickup or drop at RGIA Shamshabad, Hyderabad."
  )}`;

  return (
    <>
      {/* 1. Cinematic Airport Hero Section */}
      <section
        aria-label="Hyderabad Airport Pickup and Drop Services"
        className="relative min-h-[min(86vh,780px)] w-full overflow-hidden bg-navy text-pure-white flex flex-col justify-center"
      >
        <div
          ref={heroParallaxRef}
          className="absolute inset-0 will-change-transform"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0.85, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 6.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/airport/airport-hero.webp"
              alt="Toyota Innova Crysta and executive black luxury sedan outside modern international airport terminal in Hyderabad at twilight"
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              quality={85}
              className="object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/75 backdrop-blur-md px-4 py-1.5 text-xs font-medium tracking-wide text-gold"
            >
              <Plane className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{RGIA_AIRPORT_LOCATION}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-pure-white"
            >
              From Your Doorstep to{" "}
              <span className="text-gold block sm:inline">Your Departure.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-pure-white/82"
            >
              Experience comfortable and convenient airport transportation across
              Hyderabad and Rajiv Gandhi International Airport (RGIA),
              Shamshabad — from everyday sedans and spacious Innova Crystas to
              VIP luxury cars and group Tempo Travellers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href="/airport-transfers?type=pickup#airport-booking"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm sm:text-base font-semibold text-navy shadow-lg hover:bg-gold-soft transition-colors"
              >
                <PlaneLanding className="h-4 w-4" aria-hidden="true" />
                <span>Book Airport Pickup</span>
              </Link>
              <Link
                href="/airport-transfers?type=drop#airport-booking"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy/65 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-pure-white hover:bg-white/15 transition-colors"
              >
                <PlaneTakeoff className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Book Airport Drop</span>
              </Link>
              <a
                href="#airport-fleet"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-gold hover:text-gold-soft transition-colors"
              >
                <span>Explore Airport Vehicles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Airport Pickup & Drop Services */}
      <section
        aria-labelledby="airport-services-list-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Airport Transportation Options
            </p>
            <h2
              id="airport-services-list-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Comprehensive RGIA Airport Pickup &amp; Drop Services
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Structured airport transfer options for solo travellers,
              families, hotel guests, corporate visitors, and large tour groups.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {AIRPORT_SERVICES.map((service, idx) => {
              const Icon = AIRPORT_ICON_MAP[service.iconName];
              return (
                <Reveal key={service.id} delay={idx * 0.03}>
                  <div className="h-full rounded-2xl border border-navy/10 bg-off-white/70 p-5 hover:bg-pure-white hover:border-gold/50 hover:shadow-lg transition-all duration-300 flex flex-col">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted flex-1">
                      {service.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Airport Booking Enquiry Form */}
      <section
        aria-label="Airport Transfer Booking Form"
        className="py-14 sm:py-20 bg-off-white px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<AirportTransferForm />}>
            <AirportBookingClient />
          </Suspense>
        </div>
      </section>

      {/* 4. Available Airport Vehicle Selection */}
      <section
        id="airport-fleet"
        aria-labelledby="airport-fleet-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Airport Fleet Selection
            </p>
            <h2
              id="airport-fleet-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Vehicles for Every Airport Journey
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Select from all 18 confirmed vehicles across economy sedans,
              family MPVs, luxury VIP marques, and group coaches. Share your
              passenger and luggage count to receive an accurate quote.
            </p>
          </Reveal>

          <div className="space-y-14">
            {AIRPORT_VEHICLE_GROUPS.map((group) => {
              const groupVehicles = group.slugs
                .map((slug) => VEHICLES.find((v) => v.slug === slug))
                .filter((v): v is Vehicle => Boolean(v));

              return (
                <div key={group.id}>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-navy/10">
                    <div>
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">{group.subtitle}</p>
                    </div>
                    {group.id === "premium-vip" && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-1.5 text-xs font-semibold text-gold w-fit">
                        <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Luxury Airport Transfers</span>
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupVehicles.map((vehicle) => (
                      <article
                        key={vehicle.slug}
                        className="group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-off-white/60 hover:bg-pure-white hover:shadow-xl transition-all duration-300"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                          <Image
                            src={
                              vehicle.isLuxury && vehicle.luxuryImage
                                ? vehicle.luxuryImage
                                : vehicle.image
                            }
                            alt={vehicle.imageAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center rounded-full bg-navy/85 backdrop-blur-md px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold border border-white/15">
                              {vehicle.categoryLabel}
                            </span>
                            {vehicle.seatingDisplay && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-pure-white/95 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
                                <Users
                                  className="h-3.5 w-3.5 text-brand-blue"
                                  aria-hidden="true"
                                />
                                <span>{vehicle.seatingDisplay}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <h4 className="font-heading text-lg font-bold text-navy">
                            <Link
                              href={`/fleet/${vehicle.slug}`}
                              className="hover:text-brand-blue transition-colors"
                            >
                              {vehicle.name}
                            </Link>
                          </h4>
                          <p className="mt-2 text-sm text-muted line-clamp-2 flex-1">
                            {vehicle.shortDescription}
                          </p>
                          <div className="mt-4 pt-3 border-t border-navy/10 flex items-center justify-between text-xs">
                            <span className="text-muted">Airport Tariff</span>
                            <span className="font-semibold text-brand-blue">
                              Request a Quote
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-2">
                            <a
                              href={buildVehicleWhatsAppUrl(
                                `${vehicle.name} (Airport Transfer)`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3 py-2.5 text-xs font-semibold text-pure-white hover:bg-brand-blue transition-colors"
                            >
                              <MessageCircle
                                className="h-3.5 w-3.5 text-gold"
                                aria-hidden="true"
                              />
                              <span>Enquire Now</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => setSelectedVehicle(vehicle)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-navy/15 bg-pure-white px-3 py-2.5 text-xs font-semibold text-navy hover:bg-off-white transition-colors"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View Details</span>
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Luxury Airport Transportation Spotlight */}
      <section className="py-14 sm:py-20 bg-[#090B10] text-pure-white border-y border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>Luxury &amp; VIP Airport Transfers</span>
            </p>
            <h2 className="font-luxury text-3xl sm:text-4xl font-semibold tracking-tight">
              Executive Arrivals in Distinguished Comfort
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-pure-white/75">
              Hosting corporate executives, wedding families, or special guests
              arriving at Shamshabad RGIA? Choose from Toyota Fortuner, BMW,
              Audi, Jaguar XF, Jaguar XJL, Mercedes-Benz, or Bentley options.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/airport-transfers?vehicle=mercedes-benz#airport-booking"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
            >
              <span>Request Luxury Airport Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/luxury-events"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold hover:bg-gold/10 transition-colors"
            >
              <span>View Luxury Showroom</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Airport Transfer Coverage Across Hyderabad */}
      <section
        aria-labelledby="airport-coverage-heading"
        className="py-16 sm:py-24 bg-off-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Hyderabad Airport Coverage
            </p>
            <h2
              id="airport-coverage-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy"
            >
              Proposed Pickup &amp; Drop Coverage Areas
            </h2>
            <p className="mt-3 text-base text-muted">
              Select an area below to start an airport pickup or drop enquiry to{" "}
              {RGIA_AIRPORT_LOCATION}. Locations listed below represent proposed
              service areas; feel free to enquire for any other Hyderabad
              neighbourhood as well.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {AIRPORT_COVERAGE_LOCATIONS.map((location, index) => (
              <Reveal key={location} delay={index * 0.02}>
                <Link
                  href={`/airport-transfers?type=drop&area=${encodeURIComponent(
                    location
                  )}#airport-booking`}
                  className="group flex items-center justify-between rounded-2xl border border-navy/10 bg-pure-white px-4 py-3.5 hover:border-gold hover:shadow-md transition-all"
                >
                  <span className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                    <MapPin
                      className="h-4 w-4 text-brand-blue group-hover:text-gold transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span>{location}</span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-muted group-hover:text-navy group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-sm text-muted">
            Travelling to or from another Hyderabad locality or outstation
            destination? Enter your exact address in the Airport Booking Form
            above to request availability and pricing.
          </p>
        </div>
      </section>

      {/* 7. Airport Services Highlights */}
      <section
        aria-labelledby="airport-highlights-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Why Choose Our Airport Service
            </p>
            <h2
              id="airport-highlights-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy"
            >
              Airport Transfers Built Around Comfort
            </h2>
            <p className="mt-3 text-base text-muted">
              Serving Hyderabad travellers since {BUSINESS_CONFIG.establishedYear}{" "}
              with straightforward booking enquiries and a diverse fleet.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AIRPORT_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-navy/10 bg-off-white/70 p-6">
                  <CheckCircle2
                    className="h-5 w-5 text-brand-blue mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-base font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. How Booking Works */}
      <BookingProcessSection />

      {/* 9. Airport Frequently Asked Questions */}
      <section
        aria-labelledby="airport-faq-heading"
        className="py-16 sm:py-24 bg-off-white"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Airport Transfer FAQs
            </p>
            <h2
              id="airport-faq-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy"
            >
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {AIRPORT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-navy/10 bg-pure-white overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                  >
                    <span className="font-heading text-base sm:text-lg font-semibold text-navy">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-brand-blue shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-muted border-t border-navy/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Direct Contact & WhatsApp Booking Band */}
      <section className="py-14 bg-navy text-pure-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Omkar Travels · Kompally, Hyderabad</span>
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              Ready to Arrange Your Airport Pickup or Drop?
            </h2>
            <p className="text-sm sm:text-base text-pure-white/75">
              Speak directly with our team or send an instant WhatsApp airport
              transfer enquiry.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_CONFIG.secondaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
            >
              <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.secondaryPhoneDisplay}</span>
            </a>
            <a
              href={defaultWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </section>

      <VehicleDetailModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
    </>
  );
}
