"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Crown, Flower2, Heart, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const FEATURED_MARQUES = [
  "Bentley",
  "Jaguar XJL",
  "Jaguar XF",
  "Mercedes-Benz",
  "BMW",
  "Audi",
  "Toyota Fortuner",
];

export function HomeWeddingSection() {
  return (
    <section
      id="wedding-events"
      aria-labelledby="home-wedding-heading"
      className="relative py-20 sm:py-28 bg-[#09090D] text-[#FAF6EE] overflow-hidden border-y border-[#D8B673]/30"
    >
      {/* Champagne & Obsidian Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#D8B673]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#D8B673]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EED29A]/60 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Showcase Collage */}
          <Reveal direction="left" className="lg:col-span-6">
            <div className="relative space-y-4">
              {/* Primary Heritage Palace Image */}
              <div className="group relative overflow-hidden rounded-[1.75rem] border border-[#D8B673]/35 bg-[#050608] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/services/wedding-hero-palace.webp"
                    alt="Illustrative champagne Bentley and black Mercedes-Benz wedding cars outside a heritage wedding palace courtyard at twilight"
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-transparent to-black/25" />
                </div>

                <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8B673]/20 bg-[#0D0E14]/95">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8B673]">
                      Palace Arrivals &amp; Ceremonial Fleets
                    </p>
                    <p className="mt-1 text-sm text-[#C9C3B8]">
                      Bride &amp; groom luxury cars plus coordinated wedding
                      guest coaches.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B673]/40 bg-[#D8B673]/10 px-3 py-1 text-xs font-semibold text-[#EED29A]">
                    <Crown className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
                    <span>By Enquiry</span>
                  </span>
                </div>
              </div>

              {/* Secondary Floral Accent Preview Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="group relative overflow-hidden rounded-2xl border border-[#D8B673]/25 bg-[#0F1016]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src="/images/services/wedding-floral-mercedes.webp"
                      alt="Illustrative white Mercedes-Benz decorated with red roses and white orchids outside a wedding banquet entrance"
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FAF6EE]">
                      <Flower2 className="h-3.5 w-3.5 text-[#EED29A]" aria-hidden="true" />
                      <span>Optional Floral Styling</span>
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#D8B673]/25 bg-gradient-to-br from-[#12131B] to-[#0A0B0F] p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D8B673]">
                      Complete Celebration Mobility
                    </p>
                    <p className="mt-1.5 font-luxury text-xl font-semibold text-[#FAF6EE]">
                      Couple Cars &amp; Guest Buses
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {FEATURED_MARQUES.slice(0, 5).map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-[#D8B673]/25 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-[#EED29A]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Editorial Content */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/40 bg-[#D8B673]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EED29A]">
              <Heart className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
              <span>Weddings &amp; Special Occasions</span>
            </div>

            <h2
              id="home-wedding-heading"
              className="font-luxury text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.08]"
            >
              <span className="text-[#FAF6EE]">Make Your Grand Entrance </span>
              <span className="italic bg-gradient-to-r from-[#FAF0DC] via-[#E3C17D] to-[#BD9247] bg-clip-text text-transparent">
                Unforgettable.
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="h-px w-24 bg-gradient-to-r from-[#D8B673] to-transparent"
            />

            <p className="text-base sm:text-lg leading-relaxed text-[#C9C3B8]">
              Every special occasion deserves an extraordinary arrival. Discover
              our premium collection of luxury cars for weddings, receptions,
              celebrations and exclusive events.
            </p>

            {/* Occasion Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                {
                  label: "Bride, Groom & Bridal Entry Cars",
                  icon: Sparkles,
                },
                {
                  label: "Floral & Minimal Decoration Enquiries",
                  icon: Flower2,
                },
                {
                  label: "Corporate, VIP & Pre-Wedding Shoots",
                  icon: Crown,
                },
                {
                  label: "Guest Sedans, Tempo Travellers & Buses",
                  icon: Users,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-[#D8B673]/20 bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#FAF6EE]/90"
                  >
                    <Icon
                      className="h-4 w-4 text-[#D8B673] shrink-0"
                      aria-hidden="true"
                    />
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
                  href="/wedding-events#wedding-collection"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-6 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_10px_28px_-10px_rgba(216,182,115,0.65)] hover:brightness-105 transition-all"
                >
                  <span>Explore Wedding Cars</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/wedding-events#wedding-booking"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 bg-[#D8B673]/10 px-5 py-3.5 text-sm font-semibold text-[#EED29A] hover:bg-[#D8B673] hover:text-[#050608] transition-colors"
                >
                  <span>Book Your Event Car</span>
                </Link>
              </motion.div>

              <Link
                href="/wedding-events?type=Wedding#wedding-booking"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[#EED29A] hover:text-[#FAF6EE] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

