"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Bus,
  CalendarCheck,
  Car,
  Heart,
  MapPin,
  Plane,
  Users,
  ArrowRight,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/config/services";
import { Reveal } from "@/components/motion/Reveal";

const ICON_MAP: Record<ServiceItem["iconName"], typeof Car> = {
  Car,
  MapPin,
  Plane,
  Briefcase,
  Heart,
  Users,
  Bus,
  CalendarCheck,
};

export function ServicesSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 bg-pure-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
                Our Services
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
              >
                Tailored Mobility Across Every Occasion
              </h2>
              <p className="mt-3 text-base sm:text-lg text-muted">
                Proposed transportation solutions across Hyderabad and
                intercity corridors, arranged to suit individual, corporate, and
                group schedules.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.id} delay={index * 0.04}>
                <article className="group h-full flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-off-white/60 hover:bg-pure-white hover:shadow-[0_20px_45px_-16px_rgba(7,20,38,0.16)] transition-all duration-300">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-pure-white/95 text-navy shadow-md">
                      <Icon className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted flex-1">
                      {service.description}
                    </p>
                    <p className="mt-4 pt-3 border-t border-navy/10 text-xs font-medium text-brand-blue">
                      Suggested: {service.recommendedVehicle}
                    </p>
                    {service.id === "airport-transfers" && (
                      <Link
                        href="/airport-transfers"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-brand-blue transition-colors"
                      >
                        <span>Explore Airport Transfers</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
