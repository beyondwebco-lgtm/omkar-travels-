import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ShieldCheck, MessageCircle } from "lucide-react";
import { BUSINESS_CONFIG, NAV_ITEMS } from "@/config/business";
import { VEHICLE_CATEGORY_FILTERS } from "@/config/fleet";
import { CookiePreferencesButton } from "@/components/analytics/CookiePreferencesButton";

export function Footer() {
  return (
    <footer className="bg-navy text-pure-white border-t border-white/10 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              aria-label={`${BUSINESS_CONFIG.brandName} — Home`}
              className="inline-block overflow-hidden rounded-2xl bg-pure-white p-2.5 shadow-md border border-gold/35"
            >
              <Image
                src="/images/logo/omkar-logo.webp"
                alt="Omkar Travels — Car Rentals, Airport Transfers, Events & Group Travel"
                width={440}
                height={157}
                unoptimized
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold">
              {BUSINESS_CONFIG.brandName} · Kompally, Hyderabad
            </p>
            <p className="text-sm leading-relaxed text-pure-white/75">
              Serving your travel needs since {BUSINESS_CONFIG.establishedYear}.
              Registered passenger transportation and vehicle rental service
              offering sedans, SUVs &amp; MPVs, luxury event cars, Tempo
              Travellers, and luxury buses.
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-pure-white/80">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-gold mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-pure-white">
                  Established in {BUSINESS_CONFIG.establishedYear} ·{" "}
                  {BUSINESS_CONFIG.registrationAct}
                </p>
                <p className="text-pure-white/65 mt-0.5">
                  Official Registration: {BUSINESS_CONFIG.commencementDate} · Reg.
                  No: {BUSINESS_CONFIG.registrationNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              Quick Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-pure-white/75 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/airport-transfers"
                  className="text-pure-white/75 hover:text-gold transition-colors"
                >
                  Airport Transfers
                </Link>
              </li>
              <li>
                <Link
                  href="/wedding-events"
                  className="text-pure-white/75 hover:text-gold transition-colors"
                >
                  Weddings &amp; Special Occasions
                </Link>
              </li>
              <li>
                <Link
                  href="/doctor-transportation"
                  className="text-pure-white/75 hover:text-gold transition-colors"
                >
                  Doctor Transportation
                </Link>
              </li>
              <li>
                <Link
                  href="/book-now"
                  className="text-pure-white/75 hover:text-gold transition-colors"
                >
                  Book Your Ride
                </Link>
              </li>
            </ul>
          </div>

          {/* Vehicle Categories */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              Fleet Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {VEHICLE_CATEGORY_FILTERS.filter((c) => c.id !== "all").map(
                (category) => (
                  <li key={category.id}>
                    <Link
                      href={`/fleet?category=${category.id}`}
                      className="text-pure-white/75 hover:text-gold transition-colors"
                    >
                      {category.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact & Address */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              Contact & Office
            </h2>
            <ul className="space-y-3.5 text-sm text-pure-white/75">
              {BUSINESS_CONFIG.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                  >
                    <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              {BUSINESS_CONFIG.whatsappContacts.map((wa) => (
                <li key={wa.number}>
                  <a
                    href={`https://wa.me/${wa.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {wa.display}</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-gold shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {BUSINESS_CONFIG.address.full}
                </span>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-soft transition-colors"
                >
                  Get Directions →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-pure-white/60">
          <p>© {BUSINESS_CONFIG.brandName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-pure-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-pure-white transition-colors"
            >
              Terms & Conditions
            </Link>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
