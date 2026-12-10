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
  ArrowRight,
  Briefcase,
  Bus,
  Camera,
  ChevronDown,
  ChevronRight,
  Crown,
  Diamond,
  Eye,
  Film,
  Flower2,
  Gem,
  Heart,
  MessageCircle,
  PartyPopper,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wine,
  X,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
  type Vehicle,
} from "@/config/fleet";
import {
  COMPLETE_WEDDING_FLEET_TIERS,
  WEDDING_DECORATION_OPTIONS,
  WEDDING_FAQS,
  WEDDING_GALLERY_ITEMS,
  WEDDING_SERVICES,
  type WeddingGalleryItem,
  type WeddingServiceCategory,
} from "@/config/wedding";
import { buildLuxuryVehicleWhatsAppUrl } from "@/lib/validation";
import { Reveal } from "@/components/motion/Reveal";
import { VehicleDetailModal } from "@/components/fleet/VehicleDetailModal";
import { WeddingBookingForm } from "./WeddingBookingForm";
import { WeddingBookingClient } from "./WeddingBookingClient";

const ORDERED_WEDDING_SLUGS = [
  "bentley",
  "jaguar-xjl",
  "jaguar-xf",
  "mercedes-benz",
  "bmw",
  "audi",
  "toyota-fortuner",
];

const ORDERED_LUXURY_VEHICLES = ORDERED_WEDDING_SLUGS.map((slug) =>
  LUXURY_VEHICLES.find((v) => v.slug === slug)
).filter((v): v is Vehicle => Boolean(v));

const SERVICE_ICON_MAP: Record<
  WeddingServiceCategory["iconName"],
  typeof Crown
> = {
  Crown,
  Heart,
  Sparkles,
  Gem,
  Camera,
  Wine,
  Briefcase,
  ShieldCheck,
  Film,
  PartyPopper,
  Users,
  Bus,
};

const GALLERY_CATEGORIES: WeddingGalleryItem["category"][] = [
  "All",
  "Wedding Arrivals",
  "Decorated Cars",
  "Luxury Marques",
  "Guest Coaches",
];

export function WeddingEventsExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const [modalVehicle, setModalVehicle] = useState<Vehicle | null>(null);
  const [galleryCategory, setGalleryCategory] =
    useState<WeddingGalleryItem["category"]>("All");
  const [lightboxItem, setLightboxItem] = useState<WeddingGalleryItem | null>(
    null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    WEDDING_FAQS[0]?.id ?? null
  );

  const filteredGallery =
    galleryCategory === "All"
      ? WEDDING_GALLERY_ITEMS
      : WEDDING_GALLERY_ITEMS.filter((g) => g.category === galleryCategory);

  const weddingWhatsAppHref = buildLuxuryVehicleWhatsAppUrl(
    "Wedding & Event Luxury Car",
    "Wedding & Special Occasion Enquiry"
  );

  return (
    <>
      {/* 1. Cinematic Wedding Car Hero */}
      <section
        ref={heroRef}
        aria-label="Wedding Car Rentals and Special Event Transportation"
        className="relative min-h-[min(90vh,820px)] w-full overflow-hidden bg-[#08090D] text-[#FAF6EE] flex flex-col justify-center border-b border-[#D8B673]/30"
      >
        <motion.div
          style={{ y: heroImageY }}
          aria-hidden="true"
          className="absolute inset-x-0 -top-6 -bottom-16 will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0.8, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src="/images/wedding/wedding-hero-palace.webp"
              alt="Illustrative champagne Bentley and black Mercedes-Benz wedding cars outside a luxury palace courtyard in Hyderabad at twilight"
              fill
              preload
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              quality={85}
              className="object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090D]/92 via-[#08090D]/68 to-[#08090D]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-[#08090D]/65" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#C9C3B8]">
              <li className="inline-flex items-center gap-1.5">
                <Link href="/" className="hover:text-[#EED29A] transition-colors">
                  Home
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/35"
                  aria-hidden="true"
                />
                <Link
                  href="/luxury-events"
                  className="hover:text-[#EED29A] transition-colors"
                >
                  Luxury &amp; Events
                </Link>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className="h-3.5 w-3.5 text-white/35"
                  aria-hidden="true"
                />
                <span className="text-[#EED29A] font-medium" aria-current="page">
                  Weddings &amp; Special Occasions
                </span>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/40 bg-[#08090D]/75 backdrop-blur-md px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EED29A]"
            >
              <Diamond className="h-3 w-3 text-[#D8B673]" aria-hidden="true" />
              <span>Weddings &amp; Special Occasions</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06]"
            >
              <span className="text-[#FAF6EE]">Make Your Grand Entrance </span>
              <span className="italic bg-gradient-to-r from-[#FAF0DC] via-[#E3C17D] to-[#BD9247] bg-clip-text text-transparent">
                Unforgettable.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#C9C3B8]"
            >
              Every special occasion deserves an extraordinary arrival. Discover
              our premium collection of luxury cars for weddings, receptions,
              celebrations and exclusive events across Hyderabad.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#wedding-collection"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#050608] shadow-[0_10px_28px_-10px_rgba(216,182,115,0.65)] hover:brightness-105 transition-all"
              >
                <span>Explore Wedding Cars</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#wedding-booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/50 bg-[#08090D]/65 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors"
              >
                <span>Book Your Event Car</span>
              </a>

              <Link
                href="/wedding-events?type=Wedding#wedding-booking"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#EED29A] hover:text-[#FAF6EE] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Luxury Wedding & Event Car Collection */}
      <section
        id="wedding-collection"
        aria-labelledby="wedding-collection-heading"
        className="py-16 sm:py-24 bg-[#0B0C10] text-[#FAF6EE]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-8 border-b border-[#D8B673]/20">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8B673]">
                Luxury Wedding &amp; Event Collection
              </p>
              <h2
                id="wedding-collection-heading"
                className="mt-2 font-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FAF6EE]"
              >
                Distinguished Marques for Ceremonial Arrivals
              </h2>
              <p className="mt-3 text-base text-[#C9C3B8]">
                Select from our 7 signature luxury models or reach out for
                bespoke luxury vehicle enquiries tailored to your celebration.
              </p>
            </div>
            <Link
              href="/luxury-events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#EED29A] hover:text-[#FAF6EE] transition-colors shrink-0"
            >
              <span>View Luxury Showroom</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {ORDERED_LUXURY_VEHICLES.map((vehicle, index) => (
              <motion.article
                key={vehicle.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.05, 0.3),
                }}
                className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-[#D8B673]/25 bg-gradient-to-b from-[#12131B] to-[#08090D] hover:border-[#EED29A]/60 shadow-[0_24px_65px_-20px_rgba(0,0,0,0.9)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050608]">
                  <Image
                    src={vehicle.luxuryImage ?? vehicle.image}
                    alt={vehicle.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12131B] via-transparent to-black/30" />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#D8B673]/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EED29A]">
                    <Crown className="h-3 w-3 text-[#D8B673]" aria-hidden="true" />
                    <span>Wedding &amp; Event</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-luxury text-2xl sm:text-[1.7rem] font-semibold text-[#FAF6EE]">
                    <Link
                      href={`/fleet/${vehicle.slug}`}
                      className="hover:text-[#EED29A] transition-colors"
                    >
                      {vehicle.name}
                    </Link>
                  </h3>

                  <div
                    aria-hidden="true"
                    className="my-3 h-px w-12 bg-gradient-to-r from-[#D8B673]/70 to-transparent"
                  />

                  <p className="text-sm leading-relaxed text-[#C9C3B8]">
                    {vehicle.shortDescription}
                  </p>

                  {vehicle.suitableEvents && vehicle.suitableEvents.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {vehicle.suitableEvents.map((evt) => (
                        <span
                          key={evt}
                          className="rounded-full border border-[#D8B673]/25 bg-[#D8B673]/[0.07] px-2.5 py-0.5 text-[11px] font-medium text-[#EED29A]"
                        >
                          {evt}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto pt-6 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={`/wedding-events?vehicle=${vehicle.slug}&type=Wedding#wedding-booking`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-3 py-2.5 text-xs font-semibold text-[#050608] hover:brightness-105 transition-all"
                      >
                        <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Book for Wedding</span>
                      </Link>
                      <a
                        href={buildLuxuryVehicleWhatsAppUrl(
                          vehicle.name,
                          "Wedding Car Enquiry"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8B673]/40 bg-[#D8B673]/10 px-3 py-2.5 text-xs font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalVehicle(vehicle)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-pure-white/80 hover:text-pure-white hover:border-[#D8B673]/35 transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}

            {/* Special Enquiry Card: Your Dream Car. Your Special Day. */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="sm:col-span-2 lg:col-span-2 relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#D8B673]/45 bg-gradient-to-br from-[#16130D] via-[#0B0C10] to-[#12101A] p-7 sm:p-10 shadow-[0_24px_65px_-20px_rgba(0,0,0,0.9)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-[#D8B673]/12 blur-3xl"
              />
              <div className="relative space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/40 bg-[#D8B673]/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#EED29A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
                  <span>Custom Luxury Sourcing</span>
                </span>
                <h3 className="font-luxury text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
                  Your Dream Car. Your Special Day.
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#C9C3B8] max-w-2xl">
                  Looking for another luxury vehicle? Contact Omkar Travels to
                  enquire about additional premium cars for your occasion.
                </p>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/wedding-events?vehicle=${LUXURY_OTHER_VEHICLE_SLUG}&type=Wedding#wedding-booking`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-6 py-3 text-sm font-semibold text-[#050608] hover:brightness-105 transition-all"
                >
                  <span>Enquire for Another Car</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildLuxuryVehicleWhatsAppUrl(
                    "Additional Premium Luxury Car",
                    "Custom Wedding Car Enquiry"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 px-6 py-3 text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673]/15 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 3. Bride & Groom, Corporate & Special Event Services (All 12 Categories) */}
      <section
        aria-labelledby="wedding-services-heading"
        className="py-16 sm:py-24 bg-[#FAF7F2] text-navy border-y border-[#D8B673]/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Bride &amp; Groom, Corporate &amp; Special Event Services
            </p>
            <h2
              id="wedding-services-heading"
              className="mt-2 font-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-navy"
            >
              Curated Mobility for Weddings, Galas &amp; Celebrations
            </h2>
            <p className="mt-3 text-base text-muted">
              From intimate bridal entries and pre-wedding photoshoots to
              executive summits, film productions, and full guest logistics.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WEDDING_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICON_MAP[service.iconName];
              return (
                <Reveal key={service.id} delay={idx * 0.03}>
                  <div className="group h-full rounded-2xl border border-navy/10 bg-pure-white p-6 hover:border-[#D8B673] hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-[#EED29A]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-luxury italic text-sm text-[#B38B44]">
                          {service.numeral}
                        </span>
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>
                    <a
                      href={buildLuxuryVehicleWhatsAppUrl(
                        "Luxury & Event Vehicle",
                        service.title
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 pt-3 border-t border-navy/10 inline-flex items-center justify-between text-xs font-semibold text-brand-blue hover:text-navy transition-colors"
                    >
                      <span>Enquire for {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Wedding Car Decoration: Styled for Your Special Day */}
      <section
        aria-labelledby="wedding-decor-heading"
        className="py-16 sm:py-24 bg-[#0B0C10] text-[#FAF6EE]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B673]">
                <Flower2 className="h-4 w-4" aria-hidden="true" />
                <span>Optional Wedding Car Styling</span>
              </div>
              <h2
                id="wedding-decor-heading"
                className="mt-2 font-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FAF6EE]"
              >
                Styled for Your Special Day
              </h2>
              <p className="mt-3 text-base text-[#C9C3B8]">
                Enquire about floral, rose-themed, traditional Indian wedding,
                minimal luxury, or custom decoration themes — or opt for clean
                undecorated luxury vehicles. Decoration is arranged as an
                optional enquiry service upon confirmation.
              </p>
            </div>
            <Link
              href="#wedding-booking"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 bg-[#D8B673]/10 px-6 py-3 text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Enquire About Car Decoration</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEDDING_DECORATION_OPTIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article className="group h-full flex flex-col overflow-hidden rounded-3xl border border-[#D8B673]/25 bg-[#12131B] hover:border-[#EED29A]/55 transition-all duration-300">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12131B] via-transparent to-black/20" />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-black/75 border border-[#D8B673]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#EED29A]">
                      Optional Enquiry
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-luxury text-2xl font-semibold text-[#FAF6EE]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#C9C3B8] flex-1">
                      {item.description}
                    </p>
                    <a
                      href={buildLuxuryVehicleWhatsAppUrl(
                        "Wedding Car",
                        `${item.title} Enquiry`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-[#EED29A] hover:text-pure-white transition-colors"
                    >
                      <span>Request Quote for This Style</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#C9C3B8]/80">
            Note: Reference images are illustrative visual examples. Car
            decoration is an optional enquiry service subject to business-owner
            confirmation and separate quotation.
          </p>
        </div>
      </section>

      {/* 5. Complete Wedding Transportation: One Celebration. Complete Transportation. */}
      <section
        aria-labelledby="complete-wedding-heading"
        className="py-16 sm:py-24 bg-pure-white text-navy border-y border-navy/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Wedding Guest &amp; Family Fleet Coordination
              </p>
              <h2
                id="complete-wedding-heading"
                className="mt-2 font-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-navy"
              >
                One Celebration. Complete Transportation.
              </h2>
              <p className="mt-3 text-base text-muted">
                Coordinate the couple’s flagship luxury arrival alongside guest
                sedans, family SUVs, Tempo Travellers, and large wedding coaches
                in one unified enquiry.
              </p>
            </div>
            <Link
              href="/wedding-events?guest=Yes&type=Wedding#wedding-booking"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Enquire for Multi-Vehicle Event Fleet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLETE_WEDDING_FLEET_TIERS.map((tier, idx) => (
              <Reveal key={tier.id} delay={idx * 0.04}>
                <div className="h-full rounded-3xl border border-navy/10 bg-off-white/75 p-6 sm:p-7 hover:bg-pure-white hover:border-[#D8B673] hover:shadow-lg transition-all flex flex-col justify-between">
                  <div>
                    <span className="inline-block rounded-full bg-navy text-[#EED29A] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider mb-4">
                      {tier.role}
                    </span>
                    <h3 className="font-heading text-xl font-bold text-navy">
                      {tier.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-brand-blue">
                      {tier.vehicles}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {tier.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-navy/10 flex items-center justify-between gap-2">
                    <Link
                      href={tier.fleetFilterHref}
                      className="text-xs font-semibold text-navy hover:text-brand-blue transition-colors inline-flex items-center gap-1"
                    >
                      <span>View Vehicles</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/wedding-events?guest=Yes&type=Wedding#wedding-booking"
                      className="text-xs font-semibold text-brand-blue hover:text-navy transition-colors"
                    >
                      Add to Event Quote
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Wedding & Event Gallery */}
      <section
        aria-labelledby="wedding-gallery-heading"
        className="py-16 sm:py-24 bg-[#FAF7F2] text-navy"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Visual Showcase Gallery
              </p>
              <h2
                id="wedding-gallery-heading"
                className="mt-2 font-luxury text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-navy"
              >
                Wedding &amp; Special Event Gallery
              </h2>
              <p className="mt-2 text-sm text-muted">
                Illustrative vehicle visuals showcasing arrival styles, luxury
                marques, decorated options, and guest coaches available for
                enquiry.
              </p>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter wedding gallery"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = galleryCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGalleryCategory(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "text-pure-white"
                        : "bg-pure-white text-charcoal border border-navy/10 hover:border-navy/30"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="wedding-gallery-pill"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-navy"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout="position"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxItem(item)}
                  className="group text-left overflow-hidden rounded-2xl border border-navy/10 bg-pure-white shadow-sm hover:shadow-xl transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-navy">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-brand-blue">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-heading text-sm font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 7. Wedding & Event Booking Form */}
      <section
        aria-label="Wedding and Event Vehicle Booking Form"
        className="py-16 sm:py-24 bg-[#08090D] px-4 sm:px-6 lg:px-8 border-t border-[#D8B673]/30"
      >
        <div className="mx-auto max-w-7xl">
          <Suspense fallback={<WeddingBookingForm />}>
            <WeddingBookingClient />
          </Suspense>
        </div>
      </section>

      {/* 8. Wedding & Event FAQs */}
      <section
        aria-labelledby="wedding-faq-heading"
        className="py-16 sm:py-24 bg-off-white text-navy"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Wedding &amp; Event FAQs
            </p>
            <h2
              id="wedding-faq-heading"
              className="mt-2 font-luxury text-3xl sm:text-4xl font-semibold tracking-tight text-navy"
            >
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="space-y-3">
            {WEDDING_FAQS.map((faq) => {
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

      {/* Direct Wedding Concierge Call / WhatsApp Band */}
      <section className="py-14 bg-[#0B0C10] text-[#FAF6EE] border-t border-[#D8B673]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B673]">
              Omkar Travels · Kompally, Hyderabad
            </p>
            <h2 className="font-luxury text-2xl sm:text-3xl font-semibold">
              Speak With Our Wedding &amp; Event Vehicle Desk
            </h2>
            <p className="text-sm text-[#C9C3B8]">
              Call or WhatsApp to coordinate wedding cars, floral options, and
              guest coaches.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/35 bg-white/5 px-5 py-3 text-sm font-semibold text-[#FAF6EE] hover:bg-white/15 transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D8B673]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_CONFIG.secondaryPhoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/35 bg-white/5 px-5 py-3 text-sm font-semibold text-[#FAF6EE] hover:bg-white/15 transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D8B673]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.secondaryPhoneDisplay}</span>
            </a>
            <a
              href={weddingWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-6 py-3 text-sm font-semibold text-[#050608] hover:brightness-105 transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Preview */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D8B673]/40 bg-[#0D0E14] text-[#FAF6EE] shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
                className="absolute top-3.5 right-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 border border-white/20 text-pure-white hover:bg-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D8B673]">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-luxury text-2xl font-semibold">
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 text-sm text-[#C9C3B8]">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <VehicleDetailModal
        vehicle={modalVehicle}
        onClose={() => setModalVehicle(null)}
      />
    </>
  );
}

