"use client";

import { MapPin, MessageCircle, Navigation, Phone, UserCheck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "./ContactForm";

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const defaultWhatsApp = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about a vehicle booking."
  )}`;
  const secondaryWhatsApp = `https://wa.me/${BUSINESS_CONFIG.secondaryWhatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about a vehicle booking."
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 bg-off-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue">
              Contact Omkar Travels
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy"
            >
              Connect With Our Kompally Office
            </h2>
            <p className="mt-3 text-base sm:text-lg text-muted">
              Reach out by phone, WhatsApp, or visit our registered office in
              Kompally, Hyderabad for booking enquiries and quotations.
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Verified Business Details & Google Maps Location Card */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-navy text-pure-white p-6 sm:p-8 shadow-xl border border-white/10 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Official Contact Details
                </p>
                <h3 className="mt-1.5 font-heading text-2xl font-bold">
                  {BUSINESS_CONFIG.brandName}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <UserCheck
                    className="h-5 w-5 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-pure-white/60 text-xs uppercase tracking-wider">
                      Founder
                    </p>
                    <p className="font-semibold text-pure-white">
                      {BUSINESS_CONFIG.founder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-5 w-5 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-pure-white/60 text-xs uppercase tracking-wider">
                      Phone &amp; WhatsApp
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {BUSINESS_CONFIG.phones.map((phone) => (
                        <a
                          key={phone.href}
                          href={phone.href}
                          className="font-semibold text-pure-white hover:text-gold transition-colors"
                        >
                          {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-pure-white/60 text-xs uppercase tracking-wider">
                      Registered Address
                    </p>
                    <p className="text-pure-white/90 leading-relaxed mt-0.5">
                      {BUSINESS_CONFIG.address.compact}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={defaultWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
              <a
                href={secondaryWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-gold/35 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-pure-white hover:bg-white/15 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp ({BUSINESS_CONFIG.secondaryWhatsappDisplay})</span>
              </a>
            </div>

            {/* Google Maps Search Based on Registered Address */}
            <div className="rounded-3xl bg-pure-white border border-navy/10 p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    Location Map Search
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                    NCL Enclave, D-Mart Backside, Kompally
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Hyderabad – 500055, Telangana, India
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-off-white text-brand-blue shrink-0">
                  <Navigation className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <a
                href={BUSINESS_CONFIG.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-navy/15 bg-off-white px-4 py-3 text-sm font-semibold text-navy hover:bg-navy hover:text-pure-white transition-colors"
              >
                <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
