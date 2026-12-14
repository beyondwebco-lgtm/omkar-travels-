"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  Calendar,
  Car,
  Check,
  Clock,
  Copy,
  Crown,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from "lucide-react";
import {
  BUSINESS_CONFIG,
  LUXURY_DURATION_OPTIONS,
  LUXURY_EVENT_TYPES,
  TRIP_TYPES,
} from "@/config/business";
import {
  LUXURY_OTHER_VEHICLE_LABEL,
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
  VEHICLES,
} from "@/config/fleet";
import { trackBookingFormStart, trackGenerateLead } from "@/lib/analytics";
import {
  buildBookingWhatsAppUrl,
  buildLuxuryBookingMessage,
  buildLuxuryBookingWhatsAppUrl,
  getTodayLocalDateString,
  validateBookingForm,
  validateLuxuryBookingForm,
  type BookingFormInput,
  type LuxuryBookingFormInput,
  type ValidationErrors,
} from "@/lib/validation";

interface QuickBookingFormProps {
  initialMode?: "standard" | "luxury";
  initialVehicleSlug?: string;
  initialLuxuryVehicleSlug?: string;
  initialDropLocation?: string;
  compactHeader?: boolean;
}

const emptySubscribe = () => () => {};

export function QuickBookingForm({
  initialMode = "standard",
  initialVehicleSlug = VEHICLES[3]?.slug ?? VEHICLES[0].slug,
  initialLuxuryVehicleSlug = LUXURY_VEHICLES[0]?.slug ?? LUXURY_OTHER_VEHICLE_SLUG,
  initialDropLocation = "",
  compactHeader = false,
}: QuickBookingFormProps) {
  const minDate = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateString(),
    () => ""
  );

  const [mode, setMode] = useState<"standard" | "luxury">(initialMode);

  // Standard Ride Enquiry state
  const [form, setForm] = useState<BookingFormInput>({
    customerName: "",
    mobileNumber: "",
    pickupLocation: "Kompally, Hyderabad",
    dropLocation: initialDropLocation,
    journeyDate: "",
    pickupTime: "08:00",
    returnDate: "",
    vehicleSlug: initialVehicleSlug,
    passengers: "4",
    tripType: "Local Trip",
  });
  const [errors, setErrors] = useState<ValidationErrors<keyof BookingFormInput>>({});

  // Luxury & Event Enquiry state
  const [luxuryForm, setLuxuryForm] = useState<LuxuryBookingFormInput>({
    customerName: "",
    mobileNumber: "",
    eventType: LUXURY_EVENT_TYPES[0],
    eventDate: "",
    eventLocation: "Hyderabad",
    preferredVehicleSlug: initialLuxuryVehicleSlug,
    requiredDuration: LUXURY_DURATION_OPTIONS[1],
    numberOfVehicles: "1",
    additionalRequirements: "",
  });
  const [luxuryErrors, setLuxuryErrors] = useState<
    ValidationErrors<keyof LuxuryBookingFormInput>
  >({});

  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [previewText, setPreviewText] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmittedAtRef = useRef<number>(0);

  const effectiveJourneyDate = form.journeyDate || minDate;
  const effectiveEventDate = luxuryForm.eventDate || minDate;
  const standardVehicles = VEHICLES.filter((v) => !v.isLuxury);
  const selectedVehicle = VEHICLES.find((v) => v.slug === form.vehicleSlug);

  function updateField<K extends keyof BookingFormInput>(
    key: K,
    value: BookingFormInput[K]
  ) {
    // If the user selects a luxury vehicle from the standard dropdown, switch smoothly to Luxury mode
    if (
      key === "vehicleSlug" &&
      typeof value === "string" &&
      (LUXURY_VEHICLES.some((v) => v.slug === value) ||
        value === LUXURY_OTHER_VEHICLE_SLUG)
    ) {
      setMode("luxury");
      setLuxuryForm((prev) => ({ ...prev, preferredVehicleSlug: value }));
      return;
    }

    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function updateLuxuryField<K extends keyof LuxuryBookingFormInput>(
    key: K,
    value: LuxuryBookingFormInput[K]
  ) {
    setLuxuryForm((prev) => ({ ...prev, [key]: value }));
    if (luxuryErrors[key]) {
      setLuxuryErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleStandardSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const now = Date.now();
    if (isSubmitting || now - lastSubmittedAtRef.current < 1200) return;

    setIsSubmitting(true);
    lastSubmittedAtRef.current = now;

    const result = validateBookingForm({
      ...form,
      journeyDate: effectiveJourneyDate,
    });
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setIsSubmitting(false);
      return;
    }

    const url = buildBookingWhatsAppUrl(result.sanitized);
    const messageLines = [
      "Hello Omkar Travels,",
      "",
      "I would like to enquire about a vehicle booking.",
      "",
      `Name: ${result.sanitized.customerName}`,
      `Mobile Number: ${result.sanitized.mobileNumber}`,
      `Pickup Location: ${result.sanitized.pickupLocation}`,
      `Drop Location: ${result.sanitized.dropLocation}`,
      `Journey Date: ${result.sanitized.journeyDate}`,
      `Pickup Time: ${result.sanitized.pickupTime}`,
      `Return Date: ${result.sanitized.returnDate}`,
      `Vehicle: ${result.sanitized.vehicleName}`,
      `Passengers: ${result.sanitized.passengers}`,
      `Trip Type: ${result.sanitized.tripType}`,
      "",
      "Please share the availability and quotation.",
    ].join("\n");

    setErrors({});
    setPreviewText(messageLines);
    setWhatsappUrl(url);
    trackGenerateLead({
      formName: "quick_booking_standard",
      serviceCategory: "standard_fleet",
      vehicleName: result.sanitized.vehicleName,
      vehicleSlug: form.vehicleSlug,
      tripType: result.sanitized.tripType,
    });
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setIsSubmitting(false), 600);
  }

  function handleLuxurySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const now = Date.now();
    if (isSubmitting || now - lastSubmittedAtRef.current < 1200) return;

    setIsSubmitting(true);
    lastSubmittedAtRef.current = now;

    const result = validateLuxuryBookingForm({
      ...luxuryForm,
      eventDate: effectiveEventDate,
    });
    if (!result.valid || !result.sanitized) {
      setLuxuryErrors(result.errors);
      setIsSubmitting(false);
      return;
    }

    const url = buildLuxuryBookingWhatsAppUrl(result.sanitized);
    const messageLines = buildLuxuryBookingMessage(result.sanitized);

    setLuxuryErrors({});
    setPreviewText(messageLines);
    setWhatsappUrl(url);
    trackGenerateLead({
      formName: "quick_booking_luxury",
      serviceCategory: "luxury_events",
      vehicleName:
        LUXURY_VEHICLES.find(
          (v) => v.slug === luxuryForm.preferredVehicleSlug
        )?.name ?? luxuryForm.preferredVehicleSlug,
      vehicleSlug: luxuryForm.preferredVehicleSlug,
      tripType: result.sanitized.eventType,
    });
    window.open(url, "_blank", "noopener,noreferrer");
    window.setTimeout(() => setIsSubmitting(false), 600);
  }

  async function handleCopyMessage() {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  }

  return (
    <div className="rounded-3xl bg-pure-white border border-navy/10 shadow-[0_24px_60px_-18px_rgba(7,20,38,0.16)] p-5 sm:p-8 lg:p-10">
      {!compactHeader && (
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 mb-7 border-b border-navy/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
              Direct WhatsApp Quotation
            </p>
            <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-navy">
              {mode === "luxury"
                ? "Request a Luxury & Event Car Quote"
                : "Request a Travel Quote"}
            </h2>
            <p className="mt-1.5 text-sm text-muted max-w-2xl">
              {mode === "luxury"
                ? "Share your event date, venue, and preferred luxury vehicle to receive availability and a custom quote from Omkar Travels."
                : "Share your journey requirements to receive vehicle availability and a tailored quotation directly from Omkar Travels."}
            </p>
          </div>

          {/* Booking Mode Switcher */}
          <div
            role="tablist"
            aria-label="Booking enquiry type"
            className="inline-flex rounded-full bg-off-white p-1 border border-navy/10 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "standard"}
              onClick={() => {
                setMode("standard");
                setWhatsappUrl(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                mode === "standard"
                  ? "bg-navy text-pure-white shadow-sm"
                  : "text-charcoal/75 hover:text-navy"
              }`}
            >
              <Car className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Standard Fleet</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "luxury"}
              onClick={() => {
                setMode("luxury");
                setWhatsappUrl(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                mode === "luxury"
                  ? "bg-navy text-gold shadow-sm"
                  : "text-charcoal/75 hover:text-navy"
              }`}
            >
              <Crown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Luxury &amp; Events</span>
            </button>
          </div>
        </div>
      )}

      {mode === "standard" ? (
        <form
          onSubmit={handleStandardSubmit}
          onFocusCapture={() =>
            trackBookingFormStart({
              formName: "quick_booking_standard",
              serviceCategory: "standard_fleet",
              vehicleSlug: form.vehicleSlug,
            })
          }
          noValidate
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Customer Name */}
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Customer Name <span className="text-red-600">*</span>
              </label>
              <input
                id="booking-name"
                name="customerName"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                placeholder="e.g. Rajesh Kumar"
                value={form.customerName}
                onChange={(e) => updateField("customerName", e.target.value)}
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? "err-name" : undefined}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
              />
              {errors.customerName && (
                <p id="err-name" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.customerName}</span>
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="booking-mobile"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-mobile"
                  name="mobileNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  maxLength={16}
                  placeholder="10-digit Indian mobile"
                  value={form.mobileNumber}
                  onChange={(e) => updateField("mobileNumber", e.target.value)}
                  aria-invalid={Boolean(errors.mobileNumber)}
                  aria-describedby={errors.mobileNumber ? "err-mobile" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.mobileNumber && (
                <p id="err-mobile" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.mobileNumber}</span>
                </p>
              )}
            </div>

            {/* Trip Type */}
            <div>
              <label
                htmlFor="booking-trip-type"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Trip Type <span className="text-red-600">*</span>
              </label>
              <select
                id="booking-trip-type"
                name="tripType"
                value={form.tripType}
                onChange={(e) => updateField("tripType", e.target.value)}
                aria-invalid={Boolean(errors.tripType)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
              >
                {TRIP_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {errors.tripType && (
                <p className="mt-1.5 text-xs text-red-600">{errors.tripType}</p>
              )}
            </div>

            {/* Pickup Location */}
            <div>
              <label
                htmlFor="booking-pickup"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Pickup Location <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <MapPin
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-pickup"
                  name="pickupLocation"
                  type="text"
                  required
                  maxLength={160}
                  placeholder="e.g. Kompally, Hyderabad"
                  value={form.pickupLocation}
                  onChange={(e) => updateField("pickupLocation", e.target.value)}
                  aria-invalid={Boolean(errors.pickupLocation)}
                  aria-describedby={errors.pickupLocation ? "err-pickup" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.pickupLocation && (
                <p id="err-pickup" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.pickupLocation}</span>
                </p>
              )}
            </div>

            {/* Drop Location */}
            <div>
              <label
                htmlFor="booking-drop"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Drop Location <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <MapPin
                  className="h-4 w-4 text-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-drop"
                  name="dropLocation"
                  type="text"
                  required
                  maxLength={160}
                  placeholder="e.g. RGIA Airport / Tirupati"
                  value={form.dropLocation}
                  onChange={(e) => updateField("dropLocation", e.target.value)}
                  aria-invalid={Boolean(errors.dropLocation)}
                  aria-describedby={errors.dropLocation ? "err-drop" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.dropLocation && (
                <p id="err-drop" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.dropLocation}</span>
                </p>
              )}
            </div>

            {/* Vehicle Selection */}
            <div>
              <label
                htmlFor="booking-vehicle"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Vehicle Selection <span className="text-red-600">*</span>
              </label>
              <select
                id="booking-vehicle"
                name="vehicleSlug"
                value={form.vehicleSlug}
                onChange={(e) => updateField("vehicleSlug", e.target.value)}
                aria-invalid={Boolean(errors.vehicleSlug)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
              >
                <optgroup label="Standard & Group Fleet">
                  {standardVehicles.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Luxury & Event Cars">
                  {LUXURY_VEHICLES.map((v) => (
                    <option key={v.slug} value={v.slug}>
                      {v.name} (Event Enquiry)
                    </option>
                  ))}
                  <option value={LUXURY_OTHER_VEHICLE_SLUG}>
                    {LUXURY_OTHER_VEHICLE_LABEL}
                  </option>
                </optgroup>
              </select>
              {errors.vehicleSlug && (
                <p className="mt-1.5 text-xs text-red-600">{errors.vehicleSlug}</p>
              )}
            </div>

            {/* Journey Date */}
            <div>
              <label
                htmlFor="booking-journey-date"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Journey Date <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Calendar
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-journey-date"
                  name="journeyDate"
                  type="date"
                  required
                  min={minDate || undefined}
                  value={effectiveJourneyDate}
                  onChange={(e) => updateField("journeyDate", e.target.value)}
                  aria-invalid={Boolean(errors.journeyDate)}
                  aria-describedby={errors.journeyDate ? "err-journey-date" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.journeyDate && (
                <p id="err-journey-date" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.journeyDate}</span>
                </p>
              )}
            </div>

            {/* Pickup Time */}
            <div>
              <label
                htmlFor="booking-pickup-time"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Pickup Time <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Clock
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-pickup-time"
                  name="pickupTime"
                  type="time"
                  required
                  value={form.pickupTime}
                  onChange={(e) => updateField("pickupTime", e.target.value)}
                  aria-invalid={Boolean(errors.pickupTime)}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.pickupTime && (
                <p className="mt-1.5 text-xs text-red-600">{errors.pickupTime}</p>
              )}
            </div>

            {/* Return Date (Optional) */}
            <div>
              <label
                htmlFor="booking-return-date"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Return Date <span className="text-muted font-normal">(Optional)</span>
              </label>
              <div className="relative">
                <Calendar
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-return-date"
                  name="returnDate"
                  type="date"
                  min={effectiveJourneyDate || minDate || undefined}
                  value={form.returnDate}
                  onChange={(e) => updateField("returnDate", e.target.value)}
                  aria-invalid={Boolean(errors.returnDate)}
                  aria-describedby={errors.returnDate ? "err-return-date" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {errors.returnDate && (
                <p id="err-return-date" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.returnDate}</span>
                </p>
              )}
            </div>

            {/* Number of Passengers */}
            <div className="sm:col-span-2 lg:col-span-1">
              <label
                htmlFor="booking-passengers"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Number of Passengers <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Users
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-passengers"
                  name="passengers"
                  type="number"
                  min={1}
                  max={selectedVehicle?.maxPassengers ?? 100}
                  step={1}
                  required
                  value={form.passengers}
                  onChange={(e) => updateField("passengers", e.target.value)}
                  aria-invalid={Boolean(errors.passengers)}
                  aria-describedby={errors.passengers ? "err-passengers" : undefined}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all"
                />
              </div>
              {selectedVehicle?.seatingDisplay && !errors.passengers && (
                <p className="mt-1.5 text-xs text-muted">
                  Confirmed configuration: {selectedVehicle.seatingDisplay} (up to{" "}
                  {selectedVehicle.maxPassengers} passengers).
                </p>
              )}
              {errors.passengers && (
                <p id="err-passengers" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.passengers}</span>
                </p>
              )}
            </div>

            {/* Submit CTA */}
            <div className="sm:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-end justify-end gap-3 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-8 py-3.5 text-sm sm:text-base font-semibold text-pure-white shadow-md transition-all duration-200 hover:bg-brand-blue hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Get a Travel Quote</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <form
          onSubmit={handleLuxurySubmit}
          onFocusCapture={() =>
            trackBookingFormStart({
              formName: "quick_booking_luxury",
              serviceCategory: "luxury_events",
              vehicleSlug: luxuryForm.preferredVehicleSlug,
            })
          }
          noValidate
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Customer Name */}
            <div>
              <label
                htmlFor="luxury-name"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Customer Name <span className="text-red-600">*</span>
              </label>
              <input
                id="luxury-name"
                type="text"
                autoComplete="name"
                required
                maxLength={80}
                placeholder="e.g. Vikram Rao"
                value={luxuryForm.customerName}
                onChange={(e) => updateLuxuryField("customerName", e.target.value)}
                aria-invalid={Boolean(luxuryErrors.customerName)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              {luxuryErrors.customerName && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.customerName}</span>
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label
                htmlFor="luxury-mobile"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="luxury-mobile"
                  type="tel"
                  inputMode="tel"
                  required
                  maxLength={16}
                  placeholder="10-digit Indian mobile"
                  value={luxuryForm.mobileNumber}
                  onChange={(e) => updateLuxuryField("mobileNumber", e.target.value)}
                  aria-invalid={Boolean(luxuryErrors.mobileNumber)}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              {luxuryErrors.mobileNumber && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.mobileNumber}</span>
                </p>
              )}
            </div>

            {/* Event Type */}
            <div>
              <label
                htmlFor="luxury-event-type"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Event Type <span className="text-red-600">*</span>
              </label>
              <select
                id="luxury-event-type"
                value={luxuryForm.eventType}
                onChange={(e) => updateLuxuryField("eventType", e.target.value)}
                aria-invalid={Boolean(luxuryErrors.eventType)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              >
                {LUXURY_EVENT_TYPES.map((evt) => (
                  <option key={evt} value={evt}>
                    {evt}
                  </option>
                ))}
              </select>
              {luxuryErrors.eventType && (
                <p className="mt-1.5 text-xs text-red-600">{luxuryErrors.eventType}</p>
              )}
            </div>

            {/* Event Date */}
            <div>
              <label
                htmlFor="luxury-event-date"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Event Date <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <Calendar
                  className="h-4 w-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="luxury-event-date"
                  type="date"
                  required
                  min={minDate || undefined}
                  value={effectiveEventDate}
                  onChange={(e) => updateLuxuryField("eventDate", e.target.value)}
                  aria-invalid={Boolean(luxuryErrors.eventDate)}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              {luxuryErrors.eventDate && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.eventDate}</span>
                </p>
              )}
            </div>

            {/* Event Location */}
            <div>
              <label
                htmlFor="luxury-event-location"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Event Location <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <MapPin
                  className="h-4 w-4 text-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="luxury-event-location"
                  type="text"
                  required
                  maxLength={160}
                  placeholder="e.g. Kompally / Jubilee Hills / Venue Name"
                  value={luxuryForm.eventLocation}
                  onChange={(e) => updateLuxuryField("eventLocation", e.target.value)}
                  aria-invalid={Boolean(luxuryErrors.eventLocation)}
                  className="w-full rounded-xl border border-navy/15 bg-off-white/70 pl-10 pr-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                />
              </div>
              {luxuryErrors.eventLocation && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.eventLocation}</span>
                </p>
              )}
            </div>

            {/* Preferred Luxury Vehicle */}
            <div>
              <label
                htmlFor="luxury-vehicle"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Preferred Luxury Vehicle <span className="text-red-600">*</span>
              </label>
              <select
                id="luxury-vehicle"
                value={luxuryForm.preferredVehicleSlug}
                onChange={(e) =>
                  updateLuxuryField("preferredVehicleSlug", e.target.value)
                }
                aria-invalid={Boolean(luxuryErrors.preferredVehicleSlug)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              >
                {LUXURY_VEHICLES.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {v.name}
                  </option>
                ))}
                <option value={LUXURY_OTHER_VEHICLE_SLUG}>
                  {LUXURY_OTHER_VEHICLE_LABEL}
                </option>
              </select>
              {luxuryErrors.preferredVehicleSlug && (
                <p className="mt-1.5 text-xs text-red-600">
                  {luxuryErrors.preferredVehicleSlug}
                </p>
              )}
            </div>

            {/* Required Duration */}
            <div>
              <label
                htmlFor="luxury-duration"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Required Duration <span className="text-red-600">*</span>
              </label>
              <select
                id="luxury-duration"
                value={luxuryForm.requiredDuration}
                onChange={(e) =>
                  updateLuxuryField("requiredDuration", e.target.value)
                }
                aria-invalid={Boolean(luxuryErrors.requiredDuration)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              >
                {LUXURY_DURATION_OPTIONS.map((dur) => (
                  <option key={dur} value={dur}>
                    {dur}
                  </option>
                ))}
              </select>
              {luxuryErrors.requiredDuration && (
                <p className="mt-1.5 text-xs text-red-600">
                  {luxuryErrors.requiredDuration}
                </p>
              )}
            </div>

            {/* Number of Vehicles */}
            <div>
              <label
                htmlFor="luxury-count"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Number of Vehicles <span className="text-red-600">*</span>
              </label>
              <input
                id="luxury-count"
                type="number"
                min={1}
                max={20}
                step={1}
                required
                value={luxuryForm.numberOfVehicles}
                onChange={(e) =>
                  updateLuxuryField("numberOfVehicles", e.target.value)
                }
                aria-invalid={Boolean(luxuryErrors.numberOfVehicles)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              {luxuryErrors.numberOfVehicles && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.numberOfVehicles}</span>
                </p>
              )}
            </div>

            {/* Additional Requirements */}
            <div className="sm:col-span-2 lg:col-span-3">
              <label
                htmlFor="luxury-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
              >
                Additional Requirements{" "}
                <span className="text-muted font-normal">(Optional)</span>
              </label>
              <textarea
                id="luxury-notes"
                rows={3}
                maxLength={500}
                placeholder="Share pickup timings, specific model requests, multi-car convoy details, or photoshoot preferences..."
                value={luxuryForm.additionalRequirements}
                onChange={(e) =>
                  updateLuxuryField("additionalRequirements", e.target.value)
                }
                aria-invalid={Boolean(luxuryErrors.additionalRequirements)}
                className="w-full rounded-xl border border-navy/15 bg-off-white/70 px-4 py-3 text-sm text-charcoal focus:border-brand-blue focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              />
              {luxuryErrors.additionalRequirements && (
                <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{luxuryErrors.additionalRequirements}</span>
                </p>
              )}
            </div>

            {/* Submit Luxury Enquiry */}
            <div className="sm:col-span-2 lg:col-span-3 flex justify-end pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-navy px-8 py-3.5 text-sm sm:text-base font-semibold text-gold shadow-md transition-all duration-200 hover:bg-brand-blue hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
              >
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span>Request a Luxury Event Quote</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Structured WhatsApp Enquiry Preview (NOT a booking confirmation) */}
      <AnimatePresence>
        {whatsappUrl && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            role="status"
            aria-live="polite"
            className="mt-8 rounded-2xl border border-gold/40 bg-navy p-5 sm:p-6 text-pure-white"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Enquiry Prepared — Not a Confirmed Booking
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold">
                  Send Your Quotation Request on WhatsApp
                </h3>
                <p className="mt-1 text-sm text-pure-white/75">
                  Our team at {BUSINESS_CONFIG.phoneDisplay} will review your
                  details and confirm vehicle availability and quotation.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-pure-white hover:bg-white/20 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-gold" />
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
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy hover:bg-gold-soft transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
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
