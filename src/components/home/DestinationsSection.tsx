"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { DESTINATIONS } from "@/config/destinations";
import { buildDestinationWhatsAppUrl } from "@/lib/validation";
import { Reveal } from "@/components/motion/Reveal";

export function DestinationsSection() {
  return (
    <section
      aria-labelledby="destinations-heading"
      className="py-16 sm:py-24 bg-off-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Popular Trip Enquiries
            </p>
            <h2
              id="destinations-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Frequently Requested Destinations
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Commonly enquired city and outstation destinations from Hyderabad.
              Contact our team to confirm vehicle availability for your dates.
            </p>
          </div>
          <Link
            href="/book-now"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-navy transition-colors shrink-0"
          >
            <span>Plan a Custom Route</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest, index) => (
            <Reveal key={dest.slug} delay={index * 0.04}>
              <article className="group h-full flex flex-col overflow-hidden rounded-3xl bg-pure-white border border-navy/10 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-navy">
                  <Image
                    src={dest.image}
                    alt={dest.imageAlt}
                    fill
                    unoptimized
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                      dest.slug === "tirupati" ? "object-[50%_78%]" : "object-center"
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-blue">
                    {dest.region}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                    {dest.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
                    {dest.tripFocus}
                  </p>
                  <p className="mt-3 text-xs text-charcoal/70">
                    Fleet options: {dest.recommendedFleet}
                  </p>

                  <div className="mt-4 pt-4 border-t border-navy/10">
                    <a
                      href={buildDestinationWhatsAppUrl(dest.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-2.5 text-xs sm:text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-gold"
                        aria-hidden="true"
                      />
                      <span>Enquire Now</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
