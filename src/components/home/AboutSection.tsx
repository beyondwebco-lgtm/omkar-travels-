"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Reveal } from "@/components/motion/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-24 bg-off-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Split Left: Fleet Photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-navy shadow-[0_24px_60px_-20px_rgba(7,20,38,0.28)] border border-navy/10">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/about/about-fleet.webp"
                  alt="Omkar Travels executive fleet lineup including Innova Crysta, Swift Dzire sedan, and Tempo Traveller outside a modern corporate plaza"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-2xl bg-navy/85 backdrop-blur-md border border-white/15 px-4 py-3.5 text-pure-white flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                    Based in Kompally
                  </p>
                  <p className="text-sm font-medium text-pure-white/95 mt-0.5">
                    Serving Hyderabad & Intercity Journeys
                  </p>
                </div>
                <span className="text-xs font-semibold text-gold border border-gold/40 rounded-full px-3 py-1 shrink-0">
                  Est. Nov 2026
                </span>
              </div>
            </div>
          </Reveal>

          {/* Split Right: Business Story */}
          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
                About Omkar Travels
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
              >
                Your Journey, Our Commitment.
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-charcoal/85">
              <p>
                Omkar Travels is a registered travel and passenger
                transportation business based in Kompally, Hyderabad. Our fleet
                includes sedans, spacious SUVs, Tempo Travellers and large
                passenger buses, providing transportation options for individual
                travellers, families and groups.
              </p>
              <p>
                Founded by {BUSINESS_CONFIG.founder}, Omkar Travels aims to make
                every journey comfortable, convenient and professionally
                organized.
              </p>
              <p>
                From everyday city transportation to larger group journeys, our
                focus is on providing suitable vehicles for different travel
                requirements.
              </p>
            </div>

            {/* Registration Badge */}
            <div className="inline-flex items-center gap-3 rounded-2xl bg-pure-white border border-navy/10 px-4 py-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold shrink-0">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  Verified Registration
                </p>
                <p className="text-sm font-semibold text-navy">
                  Registered under the {BUSINESS_CONFIG.registrationAct}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors"
              >
                <span>More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy transition-colors"
              >
                <span>Visit Kompally Office</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
