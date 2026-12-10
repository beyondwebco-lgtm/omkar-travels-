"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Calendar,
  Car,
  Check,
  Clock,
  Copy,
  Crown,
  Flower2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  LUXURY_DURATION_OPTIONS,
} from "@/config/business";
import {
  LUXURY_OTHER_VEHICLE_LABEL,
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
} from "@/config/fleet";
import {
  WEDDING_BOOKING_EVENT_TYPES,
  type WeddingBookingEventType,
} from "@/config/wedding";
import {
  buildWeddingBookingMessage,
  buildWeddingBookingWhatsAppUrl,
  getTodayLocalDateString,
  validateWeddingBookingForm,
  type ValidationErrors,
  type WeddingBookingFormInput,
} from "@/lib/validation";

interface WeddingBookingFormProps {
  initialEventType?: WeddingBookingEventType;
  initialVehicleSlug?: string;
  initialGuestTransport?: "Yes" | "No";
}

const emptySubscribe = () => () => { };

const ORDERED_LUXURY_SLUGS = [
  "bentley",
  "jaguar-xjl",
  "jaguar-xf",
  "mercedes-benz",
  "bmw",
  "audi",
  "toyota-fortuner",
];

const ORDERED_LUXURY_VEHICLES = ORDERED_LUXURY_SLUGS.map((slug) =>
  LUXURY_VEHICLES.find((v) => v.slug === slug)
).filter((v): v is (typeof LUXURY_VEHICLES)[number] => Boolean(v));

export function WeddingBookingForm({
  initialEventType = "Wedding",
  initialVehicleSlug = "bentley",
  initialGuestTransport = "No",
}: WeddingBookingFormProps) {
  const minDate = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateString(),
    () => ""
  );

  const [form, setForm] = useState<WeddingBookingFormInput>({
    customerName: "",
    mobileNumber: "",
    eventType: initialEventType,
    eventDate: "",
    eventTime: "18:00",
    eventVenue: "",
    pickupLocation: "Kompally, Hyderabad",
    dropLocation: "",
    preferredLuxuryCarSlug: initialVehicleSlug,
    numberOfVehicles: "1",
    requiredDuration: LUXURY_DURATION_OPTIONS[1],
    decorationRequired: "No",
    guestTransportRequired: initialGuestTransport,
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<
    ValidationErrors<keyof WeddingBookingFormInput>
  >({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [previewText, setPreviewText] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmittedAt = useRef<number>(0);

  const updateField = (
    field: keyof WeddingBookingFormInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setWhatsappUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (isSubmitting || now - lastSubmittedAt.current < 1200) return;

    setIsSubmitting(true);
    lastSubmittedAt.current = now;

    const result = validateWeddingBookingForm(form);
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setWhatsappUrl(null);
      setIsSubmitting(false);
      return;
    }

    const message = buildWeddingBookingMessage(result.sanitized);
    const url = buildWeddingBookingWhatsAppUrl(result.sanitized);
    setPreviewText(message);
    setWhatsappUrl(url);
    setCopied(false);

    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setIsSubmitting(false), 800);
  };

  const handleCopy = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      id="wedding-booking"
      className="rounded-[2rem] border border-[#D8B673]/30 bg-gradient-to-b from-[#12131A] to-[#08090D] p-5 sm:p-8 lg:p-10 text-[#FAF6EE] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D8B673]/20 pb-6 mb-7">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8B673]">
            <Crown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Wedding &amp; Special Event Concierge Desk</span>
          </span>
          <h2 className="mt-2 font-luxury text-3xl sm:text-4xl font-semibold text-[#FAF6EE]">
            Request Your Event Quote
          </h2>
          <p className="mt-1.5 text-sm text-[#C9C3B8] max-w-2xl">
            Share your occasion schedule, venue, preferred luxury car, and
            optional floral decoration or guest transport requirements. Enquiries
            are sent straight to WhatsApp ({BUSINESS_CONFIG.whatsappDisplay}).
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B673]/40 bg-[#D8B673]/10 px-4 py-1.5 text-xs font-semibold text-[#EED29A] self-start lg:self-auto shrink-0">
          <Sparkles className="h-3.5 w-3.5 text-[#D8B673]" aria-hidden="true" />
          <span>No Advance Obligation</span>
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Customer Name */}
          <div>
            <label
              htmlFor="wedding-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Customer Name *
            </label>
            <input
              id="wedding-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Enter your full name"
              value={form.customerName}
              onChange={(e) => updateField("customerName", e.target.value)}
              className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.customerName ? "border-red-400" : "border-[#D8B673]/25"
                }`}
            />
            {errors.customerName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.customerName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="wedding-mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Mobile Number *
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#D8B673]/75"
                aria-hidden="true"
              />
              <input
                id="wedding-mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={16}
                placeholder="10-digit Indian mobile number"
                value={form.mobileNumber}
                onChange={(e) => updateField("mobileNumber", e.target.value)}
                className={`w-full rounded-xl border bg-white/[0.05] pl-10 pr-4 py-3 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.mobileNumber ? "border-red-400" : "border-[#D8B673]/25"
                  }`}
              />
            </div>
            {errors.mobileNumber && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.mobileNumber}
              </p>
            )}
          </div>

          {/* Event Type */}
          <div>
            <label
              htmlFor="wedding-event-type"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Event Type *
            </label>
            <select
              id="wedding-event-type"
              value={form.eventType}
              onChange={(e) => updateField("eventType", e.target.value)}
              className={`w-full rounded-xl border bg-[#161822] px-4 py-3 text-sm text-[#FAF6EE] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.eventType ? "border-red-400" : "border-[#D8B673]/25"
                }`}
            >
              {WEDDING_BOOKING_EVENT_TYPES.map((evt) => (
                <option key={evt} value={evt}>
                  {evt}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.eventType}
              </p>
            )}
          </div>

          {/* Event Date */}
          <div>
            <label
              htmlFor="wedding-date"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Event Date *
            </label>
            <div className="relative">
              <Calendar
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#D8B673]/75"
                aria-hidden="true"
              />
              <input
                id="wedding-date"
                type="date"
                min={minDate}
                value={form.eventDate}
                onChange={(e) => updateField("eventDate", e.target.value)}
                className={`w-full rounded-xl border bg-white/[0.05] pl-10 pr-4 py-3 text-sm text-[#FAF6EE] focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.eventDate ? "border-red-400" : "border-[#D8B673]/25"
                  }`}
              />
            </div>
            {errors.eventDate && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.eventDate}
              </p>
            )}
          </div>

          {/* Event Time */}
          <div>
            <label
              htmlFor="wedding-time"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Event Time *
            </label>
            <div className="relative">
              <Clock
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#D8B673]/75"
                aria-hidden="true"
              />
              <input
                id="wedding-time"
                type="time"
                value={form.eventTime}
                onChange={(e) => updateField("eventTime", e.target.value)}
                className={`w-full rounded-xl border bg-white/[0.05] pl-10 pr-4 py-3 text-sm text-[#FAF6EE] focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.eventTime ? "border-red-400" : "border-[#D8B673]/25"
                  }`}
              />
            </div>
            {errors.eventTime && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.eventTime}
              </p>
            )}
          </div>

          {/* Event Venue */}
          <div>
            <label
              htmlFor="wedding-venue"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Event Venue *
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#D8B673]/75"
                aria-hidden="true"
              />
              <input
                id="wedding-venue"
                type="text"
                maxLength={180}
                placeholder="Convention hall, palace, hotel, or resort"
                value={form.eventVenue}
                onChange={(e) => updateField("eventVenue", e.target.value)}
                className={`w-full rounded-xl border bg-white/[0.05] pl-10 pr-4 py-3 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.eventVenue ? "border-red-400" : "border-[#D8B673]/25"
                  }`}
              />
            </div>
            {errors.eventVenue && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.eventVenue}
              </p>
            )}
          </div>

          {/* Pickup Location */}
          <div>
            <label
              htmlFor="wedding-pickup"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Pickup Location *
            </label>
            <input
              id="wedding-pickup"
              type="text"
              maxLength={180}
              placeholder="Residence, hotel, or locality"
              value={form.pickupLocation}
              onChange={(e) => updateField("pickupLocation", e.target.value)}
              className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.pickupLocation ? "border-red-400" : "border-[#D8B673]/25"
                }`}
            />
            {errors.pickupLocation && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.pickupLocation}
              </p>
            )}
          </div>

          {/* Drop Location */}
          <div>
            <label
              htmlFor="wedding-drop"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Drop Location *
            </label>
            <input
              id="wedding-drop"
              type="text"
              maxLength={180}
              placeholder="Venue, hotel, or return locality"
              value={form.dropLocation}
              onChange={(e) => updateField("dropLocation", e.target.value)}
              className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.dropLocation ? "border-red-400" : "border-[#D8B673]/25"
                }`}
            />
            {errors.dropLocation && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.dropLocation}
              </p>
            )}
          </div>

          {/* Preferred Luxury Car */}
          <div>
            <label
              htmlFor="wedding-luxury-car"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Preferred Luxury Car *
            </label>
            <div className="relative">
              <Car
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#D8B673]/75"
                aria-hidden="true"
              />
              <select
                id="wedding-luxury-car"
                value={form.preferredLuxuryCarSlug}
                onChange={(e) =>
                  updateField("preferredLuxuryCarSlug", e.target.value)
                }
                className={`w-full rounded-xl border bg-[#161822] pl-10 pr-4 py-3 text-sm text-[#FAF6EE] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.preferredLuxuryCarSlug
                    ? "border-red-400"
                    : "border-[#D8B673]/25"
                  }`}
              >
                {ORDERED_LUXURY_VEHICLES.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {v.name}
                  </option>
                ))}
                <option value={LUXURY_OTHER_VEHICLE_SLUG}>
                  {LUXURY_OTHER_VEHICLE_LABEL}
                </option>
              </select>
            </div>
            {errors.preferredLuxuryCarSlug && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.preferredLuxuryCarSlug}
              </p>
            )}
          </div>

          {/* Number of Vehicles */}
          <div>
            <label
              htmlFor="wedding-num-vehicles"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Number of Vehicles *
            </label>
            <input
              id="wedding-num-vehicles"
              type="number"
              min={1}
              max={50}
              value={form.numberOfVehicles}
              onChange={(e) => updateField("numberOfVehicles", e.target.value)}
              className={`w-full rounded-xl border bg-white/[0.05] px-4 py-3 text-sm text-[#FAF6EE] focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.numberOfVehicles
                  ? "border-red-400"
                  : "border-[#D8B673]/25"
                }`}
            />
            {errors.numberOfVehicles && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.numberOfVehicles}
              </p>
            )}
          </div>

          {/* Required Duration */}
          <div>
            <label
              htmlFor="wedding-duration"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Required Duration *
            </label>
            <select
              id="wedding-duration"
              value={form.requiredDuration}
              onChange={(e) => updateField("requiredDuration", e.target.value)}
              className={`w-full rounded-xl border bg-[#161822] px-4 py-3 text-sm text-[#FAF6EE] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.requiredDuration
                  ? "border-red-400"
                  : "border-[#D8B673]/25"
                }`}
            >
              {LUXURY_DURATION_OPTIONS.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
            {errors.requiredDuration && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.requiredDuration}
              </p>
            )}
          </div>

          {/* Car Decoration Required */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5">
              Car Decoration Required *
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["Yes", "No"] as const).map((option) => {
                const active = form.decorationRequired === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateField("decorationRequired", option)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-3 text-xs sm:text-sm font-semibold transition-all ${active
                        ? "border-[#D8B673] bg-[#D8B673]/20 text-[#EED29A]"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-[#D8B673]/40"
                      }`}
                  >
                    <Flower2
                      className={`h-3.5 w-3.5 ${active ? "text-[#D8B673]" : "text-white/50"}`}
                      aria-hidden="true"
                    />
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Guest Transportation Required */}
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5">
              Guest Transportation Required *
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(["Yes", "No"] as const).map((option) => {
                const active = form.guestTransportRequired === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateField("guestTransportRequired", option)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-3 text-xs sm:text-sm font-semibold transition-all ${active
                        ? "border-[#D8B673] bg-[#D8B673]/20 text-[#EED29A]"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-[#D8B673]/40"
                      }`}
                  >
                    <Users
                      className={`h-3.5 w-3.5 ${active ? "text-[#D8B673]" : "text-white/50"}`}
                      aria-hidden="true"
                    />
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Additional Requirements */}
          <div className="md:col-span-2">
            <label
              htmlFor="wedding-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-[#EED29A] mb-1.5"
            >
              Additional Requirements (Optional)
            </label>
            <textarea
              id="wedding-notes"
              rows={2}
              maxLength={500}
              placeholder="Specify floral theme preference, guest buses (12+1 / 21+1 / 40-Seater), or custom luxury model enquiries"
              value={form.additionalRequirements}
              onChange={(e) =>
                updateField("additionalRequirements", e.target.value)
              }
              className={`w-full rounded-xl border bg-white/[0.05] px-4 py-2.5 text-sm text-[#FAF6EE] placeholder:text-white/40 focus:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-[#D8B673]/60 ${errors.additionalRequirements
                  ? "border-red-400"
                  : "border-[#D8B673]/25"
                }`}
            />
            {errors.additionalRequirements && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.additionalRequirements}
              </p>
            )}
          </div>
        </div>

        {/* Submit Row */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#D8B673]/20">
          <p className="text-xs text-[#C9C3B8] max-w-xl">
            Submitting prepares a structured WhatsApp enquiry addressed to{" "}
            {BUSINESS_CONFIG.whatsappDisplay}. Bookings and optional decoration
            requests are confirmed directly after availability check.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#EED29A] via-[#D8B673] to-[#C29B56] px-7 py-3.5 text-sm font-semibold text-[#050608] shadow-[0_10px_28px_-10px_rgba(216,182,115,0.65)] hover:brightness-105 transition-all disabled:opacity-60 shrink-0"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Request Your Event Quote</span>
          </button>
        </div>
      </form>

      {/* Structured WhatsApp Enquiry Preview */}
      <AnimatePresence>
        {whatsappUrl && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            role="status"
            aria-live="polite"
            className="mt-8 rounded-2xl border border-[#D8B673]/45 bg-[#06070B] p-5 sm:p-6 text-[#FAF6EE]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B673]">
                  Event Enquiry Prepared — Not a Confirmed Booking
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold">
                  Send Your Wedding &amp; Event Request on WhatsApp
                </h3>
                <p className="mt-1 text-sm text-[#C9C3B8]">
                  Our team at {BUSINESS_CONFIG.whatsappDisplay} will respond with
                  vehicle availability and quotation details.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-pure-white hover:bg-white/20 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D8B673]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Enquiry</span>
                    </>
                  )}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D8B673] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#050608] hover:bg-[#EED29A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp ({BUSINESS_CONFIG.whatsappDisplay})</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.secondaryWhatsappNumber}?text=${encodeURIComponent(
                    previewText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D8B673]/45 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF6EE] hover:bg-white/20 transition-colors"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#D8B673]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp ({BUSINESS_CONFIG.secondaryWhatsappDisplay})</span>
                </a>
              </div>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl bg-white/5 border border-white/10 p-4 text-xs leading-relaxed text-pure-white/85 whitespace-pre-wrap font-sans">
              {previewText}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

