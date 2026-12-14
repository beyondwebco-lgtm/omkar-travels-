"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Award, Calendar, Phone, Quote, ShieldCheck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Reveal } from "@/components/motion/Reveal";

interface FounderProfileSectionProps {
  portraitSrc?: string | null;
}

export function FounderProfileSection({
  portraitSrc = BUSINESS_CONFIG.founderPortrait,
}: FounderProfileSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 16]);

  return (
    <section
      ref={sectionRef}
      id="founder"
      aria-labelledby="founder-heading"
      className="relative py-16 sm:py-24 bg-pure-white overflow-hidden border-y border-navy/10"
    >
      {/* Subtle Ambient Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column (Top on Mobile): Founder Portrait Frame */}
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none overflow-hidden rounded-3xl border border-gold/30 bg-navy shadow-[0_28px_70px_-20px_rgba(7,20,38,0.32)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <motion.div
                  style={{ y: imageParallaxY }}
                  className="absolute inset-x-0 top-0 -bottom-6 will-change-transform"
                >
                  {portraitSrc ? (
                    <Image
                      src={portraitSrc}
                      alt={`${BUSINESS_CONFIG.founder} — ${BUSINESS_CONFIG.founderDesignation}`}
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    /* Executive Monogram Portrait Placeholder until photo is uploaded */
                    <div className="h-full w-full bg-[radial-gradient(circle_at_top_right,#163b65_0%,#071426_65%,#040b16_100%)] flex flex-col items-center justify-center px-8 text-center">
                      <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center rounded-full border border-gold/45 bg-navy/70 shadow-[0_0_50px_-10px_rgba(201,166,107,0.35)]">
                        <div className="absolute inset-2 rounded-full border border-gold/25" />
                        <span className="font-luxury text-4xl sm:text-5xl font-semibold tracking-wider text-gold">
                          OT
                        </span>
                      </div>
                      <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold/85">
                        {BUSINESS_CONFIG.founderDesignation}
                      </p>
                      <p className="mt-2 font-heading text-2xl font-bold text-pure-white">
                        {BUSINESS_CONFIG.founder}
                      </p>
                      <div className="mt-4 h-px w-20 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                      <p className="mt-4 text-xs text-pure-white/65 max-w-xs leading-relaxed">
                        Official founder portrait photography will appear here.
                      </p>
                    </div>
                  )}
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent"
                />
              </div>

              {/* Bottom Glassmorphic Badge Strip */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-2xl border border-gold/30 bg-navy/85 backdrop-blur-md px-4 py-3.5 text-pure-white flex items-center justify-between gap-3">
                <div>
                  <p className="font-heading text-base font-bold text-pure-white">
                    {BUSINESS_CONFIG.founder}
                  </p>
                  <p className="text-xs text-gold font-medium">
                    {BUSINESS_CONFIG.founderDesignation}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-semibold text-gold shrink-0">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.establishedLabel}</span>
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Founder Name, Designation & Story */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
                <span>Meet Our Founder</span>
              </div>
              <h2
                id="founder-heading"
                className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy leading-[1.12]"
              >
                Two Decades of Commitment to{" "}
                <span className="text-brand-blue">Travel Excellence</span>
              </h2>
            </div>

            {/* Founder Identity + Refined Gold Divider */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-navy/10 py-4">
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy">
                  {BUSINESS_CONFIG.founder}
                </h3>
                <p className="text-sm font-semibold text-gold">
                  {BUSINESS_CONFIG.founderDesignation}
                </p>
              </div>

              {/* Prominent 20+ Years Highlight */}
              <div className="inline-flex items-center gap-3 rounded-2xl bg-navy px-4 py-2.5 text-pure-white shadow-md border border-gold/30">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold shrink-0">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-base font-extrabold text-gold leading-none">
                    20+ Years
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-pure-white/80 mt-0.5">
                    Of Travel Experience
                  </p>
                </div>
              </div>
            </div>

            {/* Founder Profile Copy */}
            <div className="relative pl-5 border-l-2 border-gold/60 space-y-4 text-base sm:text-lg leading-relaxed text-charcoal/85">
              <Quote
                className="h-5 w-5 text-gold/70 mb-1"
                aria-hidden="true"
              />
              <p>
                Established in {BUSINESS_CONFIG.establishedYear} under the
                leadership of {BUSINESS_CONFIG.founder}, Omkar Travels brings
                two decades of experience in the travel and passenger
                transportation industry.
              </p>
              <p>
                With a vision to provide comfortable, convenient and
                professional travel experiences, Omkar Travels offers a diverse
                range of transportation options, from everyday rental cars to
                premium luxury vehicles, Tempo Travellers and large passenger
                buses.
              </p>
              <p>
                Our commitment is to make every journey memorable while building
                lasting relationships with our customers.
              </p>
            </div>

            {/* Highlights & Direct Leadership Touchpoint */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-off-white border border-navy/10 px-4 py-2 text-xs sm:text-sm font-semibold text-navy">
                <ShieldCheck className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>Serving Your Travel Needs Since 2006</span>
              </div>
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-4 py-2 text-xs sm:text-sm font-semibold text-navy hover:bg-gold/20 transition-colors"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
