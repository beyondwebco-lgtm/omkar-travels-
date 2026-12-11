"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";

const HERO_SLIDES = [
  {
    id: "innova-crysta",
    label: "Toyota Innova Crysta",
    category: "Executive MPV",
    image: "/images/services/hero-innova-crysta.webp",
    alt: "Pearl white Toyota Innova Crysta MPV parked outside a modern glass-and-stone building in golden-hour daylight",
  },
  {
    id: "sedans",
    label: "Sedan Vehicles",
    category: "City & Airport Comfort",
    image: "/images/services/hero-sedan.webp",
    alt: "Pearl white Maruti Suzuki Swift Dzire sedan cruising along an upscale Hyderabad avenue at dusk",
  },
  {
    id: "tempo-travellers",
    label: "Tempo Travellers",
    category: "12+1 & 16+1 Group Tours",
    image: "/images/services/hero-tempo-traveller.webp",
    alt: "Modern white Force Tempo Traveller tourist van cruising along a scenic Indian highway at sunrise",
  },
  {
    id: "luxury-buses",
    label: "Luxury Passenger Buses",
    category: "21+1 to 50-Seater Coaches",
    image: "/images/services/hero-luxury-bus.webp",
    alt: "Modern white and midnight-navy luxury passenger coach bus on an Indian expressway at dusk",
  },
] as const;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (textGroupRef.current) {
        gsap.fromTo(
          textGroupRef.current.children,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }
    });

    const onScroll = () => {
      if (!parallaxRef.current) return;
      const offset = Math.min(window.scrollY * 0.18, 90);
      parallaxRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];
  const heroWhatsAppHref = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about a vehicle booking."
  )}`;

  return (
    <section
      aria-label="Omkar Travels Fleet Showcase"
      className="relative min-h-[min(92vh,880px)] w-full overflow-hidden bg-navy text-pure-white flex flex-col justify-center"
    >
      {/* Background Parallax & Cinematic Carousel */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 7, ease: [0.25, 0.1, 0.25, 1] },
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={currentSlide.image}
              alt={currentSlide.alt}
              fill
              preload={activeIndex === 0}
              loading="eager"
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
              sizes="100vw"
              quality={85}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Refined Cinematic Gradient Scrims — keep vehicle bright & clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/88 via-navy/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-navy/30" />
      </div>

      {/* Hero Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-24 sm:pb-28">
        <div ref={textGroupRef} className="max-w-3xl space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-navy/70 backdrop-blur-md px-4 py-1.5 text-xs font-medium tracking-wide text-gold">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Kompally, Hyderabad · Telangana Registered Transport</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-pure-white">
            Every Journey.{" "}
            <span className="text-gold block sm:inline">
              Every Destination.
            </span>
          </h1>

          <p className="font-heading text-xl sm:text-2xl font-semibold text-pure-white/95">
            Travel Better with Omkar Travels.
          </p>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-pure-white/80">
            From comfortable city rides to spacious group journeys, discover
            transportation solutions designed around your travel needs.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#quick-booking"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-navy shadow-lg transition-all duration-200 hover:bg-gold-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <span>Book Your Ride</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/fleet"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm sm:text-base font-semibold text-pure-white transition-all duration-200 hover:bg-white/20 hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Explore Our Fleet</span>
            </Link>
          </div>

          {/* Direct Hero Call & WhatsApp Integration (+91 95505 51342) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <motion.a
              href={BUSINESS_CONFIG.phoneHref}
              whileHover={{ y: -1.5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`Call Omkar Travels at ${BUSINESS_CONFIG.phoneDisplay}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-navy/75 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-semibold text-pure-white hover:border-gold hover:bg-navy/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>Call: {BUSINESS_CONFIG.phoneDisplay}</span>
            </motion.a>
            <motion.a
              href={heroWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1.5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`WhatsApp Omkar Travels on ${BUSINESS_CONFIG.whatsappDisplay}`}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/15 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-semibold text-pure-white hover:bg-emerald-500/25 hover:border-emerald-300/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <MessageCircle
                className="h-3.5 w-3.5 text-emerald-300 shrink-0"
                aria-hidden="true"
              />
              <span>WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}</span>
            </motion.a>
          </div>
        </div>

        {/* Slide Controls & Indicators */}
        <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex items-center gap-3 min-h-[24px]">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold shrink-0">
              Featured Fleet
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40 shrink-0" />
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2"
              >
                <span className="text-sm font-medium text-pure-white">
                  {currentSlide.label}
                </span>
                <span className="hidden sm:inline text-xs text-pure-white/65">
                  — {currentSlide.category}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero fleet slides">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${slide.label}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active
                        ? "w-8 bg-gold"
                        : "w-2.5 bg-white/35 hover:bg-white/65"
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 ml-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Previous fleet slide"
                onClick={() =>
                  setActiveIndex(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-pure-white hover:bg-white/15 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                aria-label="Next fleet slide"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-navy/60 text-pure-white hover:bg-white/15 transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
