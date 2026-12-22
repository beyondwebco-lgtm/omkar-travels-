"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Users,
  X,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import type { Vehicle } from "@/config/fleet";
import { buildVehicleWhatsAppUrl } from "@/lib/validation";
import { trackVehicleView } from "@/lib/analytics";

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
}

export function VehicleDetailModal({
  vehicle,
  onClose,
}: VehicleDetailModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    trackVehicleView({
      vehicleSlug: vehicle.slug,
      vehicleName: vehicle.name,
      vehicleCategory: vehicle.categorySlug,
      isLuxury: vehicle.isLuxury,
      source: "quick_view_modal",
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [vehicle, onClose]);

  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vehicle-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-pure-white shadow-2xl border border-navy/10 my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close vehicle details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy/80 text-pure-white backdrop-blur-md hover:bg-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-video w-full bg-navy overflow-hidden">
              <Image
                src={vehicle.isLuxury ? (vehicle.luxuryImage ?? vehicle.image) : vehicle.image}
                alt={vehicle.imageAlt}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-gold/95 px-3.5 py-1 text-xs font-semibold text-navy">
                  {vehicle.categoryLabel}
                </span>
                {vehicle.seatingDisplay && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy/80 border border-white/20 px-3.5 py-1 text-xs font-medium text-pure-white backdrop-blur-md">
                    <Users className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{vehicle.seatingDisplay}</span>
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    id="vehicle-modal-title"
                    className="font-heading text-2xl sm:text-3xl font-bold text-navy"
                  >
                    {vehicle.name}
                  </h3>
                  <span className="text-sm font-semibold text-brand-blue bg-off-white border border-navy/10 rounded-full px-3.5 py-1">
                    Request a Quote
                  </span>
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                  {vehicle.fullDescription}
                </p>
                {vehicle.imageNote && (
                  <p className="mt-2 text-xs text-muted/80 italic">
                    {vehicle.imageNote}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-off-white p-4 border border-navy/5">
                  <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy mb-3">
                    Vehicle Highlights
                  </h4>
                  <ul className="space-y-2">
                    {vehicle.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-gold shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-off-white p-4 border border-navy/5">
                  <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-navy mb-3">
                    Ideal For
                  </h4>
                  <ul className="space-y-2">
                    {vehicle.idealFor.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-charcoal"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-blue shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-navy/10">
                <Link
                  href={`/fleet/${vehicle.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-navy transition-colors"
                >
                  <span>Open Dedicated Vehicle Page</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={BUSINESS_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy/20 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-off-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <Link
                    href={`/book-now?${vehicle.isLuxury ? "mode=luxury&" : ""}vehicle=${vehicle.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-gold/15 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-gold transition-colors"
                  >
                    <span>Request a Quote</span>
                  </Link>
                  <a
                    href={buildVehicleWhatsAppUrl(vehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-pure-white hover:bg-brand-blue transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{vehicle.ctaLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
