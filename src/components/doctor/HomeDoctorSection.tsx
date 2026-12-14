"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Phone,
  Stethoscope,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const DOCTOR_HIGHLIGHTS = [
  { label: "Daily Home & Hospital Commutes", icon: Building2 },
  { label: "Monthly & Fixed-Route Plans", icon: CalendarClock },
  { label: "Medical Conferences & Seminars", icon: Stethoscope },
  { label: "Staff & Team Coaches", icon: Users },
];

export function HomeDoctorSection() {
  return (
    <section
      id="doctor-transportation"
      aria-labelledby="home-doctor-heading"
      className="relative py-16 sm:py-24 bg-[#F7F8FA] text-navy overflow-hidden border-y border-navy/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-blue/8 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column */}
          <Reveal direction="left" className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-pure-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue shadow-sm">
              <Stethoscope
                className="h-3.5 w-3.5 text-gold shrink-0"
                aria-hidden="true"
              />
              <span>Healthcare Professional Transportation</span>
            </div>

            <h2
              id="home-doctor-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-navy"
            >
              Supporting Those Who{" "}
              <span className="text-brand-blue">Care for Others.</span>
            </h2>

            <div
              aria-hidden="true"
              className="h-px w-20 bg-gradient-to-r from-gold to-transparent"
            />

            <p className="text-base sm:text-lg leading-relaxed text-charcoal/85">
              Omkar Travels offers convenient and comfortable transportation
              options for doctors, healthcare professionals and hospital staff.
              From daily hospital commutes to medical conferences and
              professional engagements, our diverse vehicle collection
              accommodates different transportation requirements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DOCTOR_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-pure-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-navy shadow-sm"
                  >
                    <Icon
                      className="h-4 w-4 text-brand-blue shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-muted">
              Regular passenger transportation for doctors, hospital staff, and
              healthcare teams (excluding ambulance or emergency medical services).
            </p>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/doctor-transportation#doctor-booking"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-pure-white shadow-md hover:bg-brand-blue transition-colors"
                >
                  <span>Book Doctor Transportation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/doctor-transportation?frequency=Monthly#doctor-booking"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/15 px-5 py-3.5 text-sm font-semibold text-navy hover:bg-gold/30 transition-colors"
                >
                  <span>Enquire About Monthly Plans</span>
                </Link>
              </motion.div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-brand-blue hover:text-navy transition-colors"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Contact Our Team</span>
              </Link>
            </div>
          </Reveal>

          {/* Right Visual Column */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-navy/10 bg-navy shadow-[0_24px_60px_-20px_rgba(7,20,38,0.28)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/services/doctor-commute.webp"
                  alt="Indian doctors walking toward an executive sedan and Toyota Innova Crysta outside a contemporary hospital campus"
                  fill
                  unoptimized
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
              </div>

              <div className="p-5 sm:p-6 bg-navy text-pure-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Sedans · Innova Crysta · Luxury Cars · Team Coaches
                  </p>
                  <p className="mt-1 text-sm text-pure-white/85">
                    Tailored commute, seminar, and institutional fleet enquiries.
                  </p>
                </div>
                <Link
                  href="/doctor-transportation"
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-semibold text-gold hover:bg-gold hover:text-navy transition-colors shrink-0 self-start sm:self-auto"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

