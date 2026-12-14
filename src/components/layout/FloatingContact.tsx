"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

export function FloatingContact() {
  const defaultWhatsAppHref = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    "Hello Omkar Travels, I would like to enquire about a vehicle booking."
  )}`;

  return (
    <>
      {/* Desktop Floating Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.45 }}
        className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col gap-3"
      >
        <motion.a
          href={BUSINESS_CONFIG.phoneHref}
          data-analytics-handled="true"
          onClick={() =>
            trackPhoneClick({
              location: "floating_desktop",
              phoneNumber: BUSINESS_CONFIG.phoneDisplay,
            })
          }
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          aria-label={`Call Omkar Travels at ${BUSINESS_CONFIG.phoneDisplay}`}
          className="group flex items-center gap-2.5 rounded-full bg-navy/95 border border-white/15 px-4 py-3 text-sm font-semibold text-pure-white shadow-xl backdrop-blur-md transition-colors duration-200 hover:bg-brand-blue"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Call Now</span>
        </motion.a>
        <motion.a
          href={defaultWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-handled="true"
          onClick={() => trackWhatsAppClick({ location: "floating_desktop" })}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          aria-label="Message Omkar Travels on WhatsApp"
          className="group flex items-center gap-2.5 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-navy shadow-xl transition-colors duration-200 hover:bg-gold-soft"
        >
          <MessageCircle className="h-4 w-4 text-navy" aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>
      </motion.div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-white/15 bg-navy/95 backdrop-blur-md px-3 py-2.5 shadow-2xl"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            data-analytics-handled="true"
            onClick={() =>
              trackPhoneClick({
                location: "floating_mobile",
                phoneNumber: BUSINESS_CONFIG.phoneDisplay,
              })
            }
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2 py-2.5 text-xs font-semibold text-pure-white active:scale-[0.98] transition-transform"
          >
            <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-handled="true"
            onClick={() => trackWhatsAppClick({ location: "floating_mobile" })}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2 py-2.5 text-xs font-semibold text-pure-white active:scale-[0.98] transition-transform"
          >
            <MessageCircle
              className="h-4 w-4 text-gold shrink-0"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/book-now"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gold px-2 py-2.5 text-xs font-semibold text-navy active:scale-[0.98] transition-transform"
          >
            <CalendarCheck
              className="h-4 w-4 text-navy shrink-0"
              aria-hidden="true"
            />
            <span>Book Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}
