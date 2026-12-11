"use client";

import { Suspense, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Bus,
  Calendar,
  CalendarClock,
  ChevronDown,
  ChevronRight,
  Eye,
  Home,
  Info,
  MessageCircle,
  Mic,
  Phone,
  Plane,
  Repeat,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  DOCTOR_FAQS,
  DOCTOR_SERVICES,
  DOCTOR_VEHICLE_GROUPS,
  HEALTHCARE_PARTNERSHIP_TARGETS,
  MONTHLY_PLANS_LIST,
  type DoctorServiceItem,
} from "@/config/doctor";
import { VEHICLES, type Vehicle } from "@/config/fleet";
import { buildVehicleWhatsAppUrl } from "@/lib/validation";
import { Reveal } from "@/components/motion/Reveal";
import { VehicleDetailModal } from "@/components/fleet/VehicleDetailModal";
import { DoctorBookingForm } from "./DoctorBookingForm";
import { DoctorBookingClient } from "./DoctorBookingClient";

const DOCTOR_ICON_MAP: Record<
  DoctorServiceItem["iconName"],
  typeof Stethoscope
> = {
  Stethoscope,
  Home,
  Building2,
  Briefcase,
  Users,
  Calendar,
  Award,
  ArrowLeftRight,
  Plane,
  Repeat,
  Mic,
  Bus,
};

export function DoctorTransportationExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    DOCTOR_FAQS[0]?.id ?? null
  );

  const doctorWhatsAppHref = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about Doctor & Healthcare Professional Transportation services."
  )}`;

  const partnershipWhatsAppHref = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, we would like to discuss a healthcare institution / hospital transportation partnership in Hyderabad."
  )}`;

  return (
    <>
      {/* 1. Professional Cinematic Hero Section */}
      <section
        ref={heroRef}
        aria-label="Doctor and Healthcare Professional Transportation Services"
        className="relative min-h-[min(86vh,780px)] w-full overflow-hidden bg-navy text-pure-white flex flex-col justify-center"
      >
        <motion.div
          style={{ y: heroParallaxY }}
          aria-hidden="true"
          className="absolute inset-x-0 -top-6 -bottom-16 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0.85, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 6.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/services/doctor-hero.webp"
              alt="Doctor walking toward a pearl-white Toyota Innova Crysta outside a contemporary hospital main entrance"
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
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-pure-white/75">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/35"
                  aria-hidden="true"
                />
                <Link
                  href="/services"
                  className="hover:text-gold transition-colors"
                >
                  Services
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/35"
                  aria-hidden="true"
                />
                <span className="text-gold font-medium" aria-current="page">
                  Doctor &amp; Healthcare Transportation
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/75 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold"
            >
              <Stethoscope className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Healthcare Professional Transportation</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-pure-white"
            >
              Supporting Those Who{" "}
              <span className="text-gold block sm:inline">Care for Others.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-pure-white/82"
            >
              Omkar Travels offers convenient and comfortable passenger
              transportation options for doctors, healthcare professionals and
              hospital staff across Kompally and Hyderabad — from daily commutes
              to medical conferences and group team transfers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#doctor-booking"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm sm:text-base font-semibold text-navy shadow-lg hover:bg-gold-soft transition-colors"
              >
                <span>Book Doctor Transportation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/doctor-transportation?frequency=Monthly#doctor-booking"
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy/65 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-pure-white hover:bg-white/15 transition-colors"
              >
                <span>Enquire About Monthly Plans</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-gold hover:text-gold-soft transition-colors"
              >
                <span>Contact Our Team</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Scope Notice */}
      <div className="bg-navy text-pure-white/85 border-y border-white/10 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex items-center gap-2.5 text-xs sm:text-sm">
          <Info className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
          <p>
            Regular passenger transportation exclusively for doctors, healthcare
            professionals, conference delegates, and hospital staff. Does not
            include ambulance or emergency patient medical transport.
          </p>
        </div>
      </div>

      {/* 2. All 12 Doctor Transportation Service Categories */}
      <section
        aria-labelledby="doctor-services-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Doctor &amp; Healthcare Service Categories
            </p>
            <h2
              id="doctor-services-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Thoughtful Mobility for Medical Careers
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              From daily home-to-hospital travel and inter-hospital visits to
              faculty airport transfers, conferences, and staff team buses.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCTOR_SERVICES.map((service, idx) => {
              const Icon = DOCTOR_ICON_MAP[service.iconName];
              return (
                <Reveal key={service.id} delay={idx * 0.03}>
                  <div className="h-full rounded-2xl border border-navy/10 bg-off-white/70 p-5 sm:p-6 hover:bg-pure-white hover:border-gold/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold mb-4">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-base font-bold text-navy">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>
                    <Link
                      href={`/doctor-transportation?type=${encodeURIComponent(
                        service.title
                      )}#doctor-booking`}
                      className="mt-4 pt-3 border-t border-navy/10 inline-flex items-center justify-between text-xs font-semibold text-brand-blue hover:text-navy transition-colors"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Spotlight Split: Daily Hospital Commute, Conferences & Staff Teams */}
      <section className="py-14 sm:py-20 bg-off-white border-y border-navy/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Reveal>
            <div className="h-full rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-7 shadow-sm space-y-3">
              <Home className="h-6 w-6 text-brand-blue" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Daily Hospital Commutes
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Convenient home-to-hospital, hospital-to-home, and
                inter-hospital passenger rides arranged around clinic and
                outpatient schedules.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-7 shadow-sm space-y-3">
              <Mic className="h-6 w-6 text-brand-blue" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Medical Conference Transportation
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                Airport transfers and executive sedan or luxury car coordination
                for keynote speakers, CME delegates, and medical seminar guests.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="h-full rounded-3xl bg-pure-white border border-navy/10 p-6 sm:p-7 shadow-sm space-y-3">
              <Bus className="h-6 w-6 text-brand-blue" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-navy">
                Hospital Staff Transportation
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                12+1 &amp; 16+1 Tempo Travellers and 21+1 to 50-seater buses
                suitable for regular shift commutes, outreach drives, and staff
                teams.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Monthly & Regular Transportation: Your Daily Commute, Taken Care Of. */}
      <section
        aria-labelledby="monthly-plans-heading"
        className="py-16 sm:py-24 bg-navy text-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>Monthly &amp; Regular Commute Plans</span>
              </p>
              <h2
                id="monthly-plans-heading"
                className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-pure-white"
              >
                Your Daily Commute, Taken Care Of.
              </h2>
              <p className="mt-3 text-base text-pure-white/75">
                Flexible individual and institutional commute schedules tailored
                to weekly clinic rotations or monthly hospital rosters.
              </p>
            </div>
            <Link
              href="/doctor-transportation?frequency=Monthly#doctor-booking"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Request a Customized Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MONTHLY_PLANS_LIST.map((plan, idx) => (
              <Reveal key={plan.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy-elevated/80 p-6 hover:border-gold/45 transition-colors flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-base font-bold text-pure-white">
                      {plan.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pure-white/75">
                      {plan.description}
                    </p>
                  </div>
                  <Link
                    href="/doctor-transportation?frequency=Monthly#doctor-booking"
                    className="mt-4 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-gold hover:text-gold-soft transition-colors"
                  >
                    <span>Request a Customized Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Recommended Vehicle Categories (Reusing Existing 18 Vehicles) */}
      <section
        id="doctor-fleet"
        aria-labelledby="doctor-fleet-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Recommended Fleet Selection
            </p>
            <h2
              id="doctor-fleet-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Vehicles Suited for Doctors &amp; Healthcare Teams
            </h2>
            <p className="mt-3 text-base text-muted">
              Choose from daily sedans, executive MPVs &amp; SUVs, prestige
              luxury marques for senior doctors and speakers, or Tempo Travellers
              and buses for hospital staff.
            </p>
          </Reveal>

          <div className="space-y-14">
            {DOCTOR_VEHICLE_GROUPS.map((group) => {
              const groupVehicles = group.slugs
                .map((slug) => VEHICLES.find((v) => v.slug === slug))
                .filter((v): v is Vehicle => Boolean(v));

              return (
                <div key={group.id}>
                  <div className="pb-4 mb-6 border-b border-navy/10">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{group.subtitle}</p>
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
                            <span className="text-muted">Plan &amp; Tariff</span>
                            <span className="font-semibold text-brand-blue">
                              Request a Customized Quote
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-2">
                            <a
                              href={buildVehicleWhatsAppUrl(
                                `${vehicle.name} (Doctor & Healthcare Transportation)`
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

      {/* 6. Hospital & Healthcare Partnerships B2B Enquiry Section */}
      <section
        aria-labelledby="b2b-healthcare-heading"
        className="py-16 sm:py-24 bg-[#FAF7F2] border-y border-gold/25"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy text-pure-white p-7 sm:p-10 lg:p-12 shadow-xl border border-gold/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Institutional B2B Enquiries
              </p>
              <h2
                id="b2b-healthcare-heading"
                className="font-heading text-3xl sm:text-4xl font-bold tracking-tight"
              >
                Transportation Solutions for Healthcare Institutions
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-pure-white/80">
                Discuss customized passenger transportation arrangements for
                doctors, faculty, employees, and conference teams tailored to
                your institution’s schedules and headcount.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {HEALTHCARE_PARTNERSHIP_TARGETS.map((target) => (
                  <span
                    key={target}
                    className="rounded-full border border-gold/35 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-pure-white/95"
                  >
                    {target}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-3"
            >
              <a
                href={partnershipWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-semibold text-navy shadow-lg hover:bg-gold-soft transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Discuss a Transportation Partnership</span>
              </a>
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-soft transition-colors px-2 py-1"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Or call {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Dedicated Doctor Transportation Booking Form */}
      <section
        aria-label="Doctor Transportation Booking Form"
        className="py-16 sm:py-24 bg-off-white px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<DoctorBookingForm />}>
            <DoctorBookingClient />
          </Suspense>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section
        aria-labelledby="doctor-faq-heading"
        className="py-16 sm:py-24 bg-pure-white"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Doctor Transportation FAQs
            </p>
            <h2
              id="doctor-faq-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-navy"
            >
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {DOCTOR_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-navy/10 bg-off-white/60 overflow-hidden"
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

      {/* 9. Direct Contact & WhatsApp CTA Band */}
      <section className="py-14 bg-navy text-pure-white border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Omkar Travels · Serving Hyderabad Since 2006</span>
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold">
              Arrange Doctor or Hospital Team Transportation
            </h2>
            <p className="text-sm sm:text-base text-pure-white/75">
              Speak directly with our team to request availability and a
              customized quotation.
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
              href={doctorWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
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

