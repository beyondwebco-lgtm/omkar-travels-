"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Building2,
  Calendar,
  Car,
  Check,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Repeat,
  Send,
  Stethoscope,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  DOCTOR_TRANSPORT_FREQUENCIES,
  DOCTOR_TRANSPORT_TYPES,
  type DoctorTransportFrequency,
  type DoctorTransportType,
} from "@/config/doctor";
import { VEHICLES } from "@/config/fleet";
import { trackBookingFormStart, trackGenerateLead } from "@/lib/analytics";
import {
  buildDoctorBookingMessage,
  buildDoctorBookingWhatsAppUrl,
  getTodayLocalDateString,
  validateDoctorBookingForm,
  type DoctorBookingFormInput,
  type ValidationErrors,
} from "@/lib/validation";

interface DoctorBookingFormProps {
  initialType?: DoctorTransportType;
  initialFrequency?: DoctorTransportFrequency;
  initialVehicleSlug?: string;
}

const emptySubscribe = () => () => {};

export function DoctorBookingForm({
  initialType = "Dedicated Doctor Transportation",
  initialFrequency = "One-Time Trip",
  initialVehicleSlug = "toyota-innova-crysta-6-plus-1",
}: DoctorBookingFormProps) {
  const minDate = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateString(),
    () => ""
  );

  const [form, setForm] = useState<DoctorBookingFormInput>({
    fullName: "",
    mobileNumber: "",
    hospitalName: "",
    pickupLocation: "Kompally, Hyderabad",
    dropLocation: "",
    transportationType: initialType,
    preferredVehicleSlug: initialVehicleSlug,
    travelDate: "",
    pickupTime: "08:00",
    returnTime: "",
    passengers: "1",
    frequency: initialFrequency,
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<
    ValidationErrors<keyof DoctorBookingFormInput>
  >({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [previewText, setPreviewText] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastSubmittedAt = useRef<number>(0);

  const selectedVehicle = VEHICLES.find(
    (v) => v.slug === form.preferredVehicleSlug
  );

  const updateField = (
    field: keyof DoctorBookingFormInput,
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

    const result = validateDoctorBookingForm(form);
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setWhatsappUrl(null);
      setIsSubmitting(false);
      return;
    }

    const message = buildDoctorBookingMessage(result.sanitized);
    const url = buildDoctorBookingWhatsAppUrl(result.sanitized);
    setPreviewText(message);
    setWhatsappUrl(url);
    setCopied(false);

    trackGenerateLead({
      formName: "doctor_booking_form",
      serviceCategory: "doctor_transportation",
      vehicleName: selectedVehicle?.name,
      vehicleSlug: form.preferredVehicleSlug,
      tripType: result.sanitized.frequency,
    });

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
      id="doctor-booking"
      className="rounded-3xl bg-pure-white border border-navy/10 shadow-[0_24px_70px_-20px_rgba(7,20,38,0.16)] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-navy/10 pb-6 mb-7">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
            <Stethoscope className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Doctor &amp; Healthcare Transportation Desk</span>
          </span>
          <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-navy">
            Request Transportation Quote
          </h2>
          <p className="mt-1 text-sm text-muted max-w-2xl">
            Enquire for daily commutes, monthly schedules, conference travel, or
            hospital team transport. Requests go directly to WhatsApp (
            {BUSINESS_CONFIG.whatsappDisplay}).
          </p>
        </div>

        {/* Quick Frequency Pill Selector */}
        <div
          role="radiogroup"
          aria-label="Transportation frequency"
          className="inline-flex flex-wrap rounded-2xl bg-off-white p-1.5 border border-navy/10 gap-1"
        >
          {DOCTOR_TRANSPORT_FREQUENCIES.map((freq) => {
            const active = form.frequency === freq;
            return (
              <button
                key={freq}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => updateField("frequency", freq)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-navy text-pure-white shadow-sm"
                    : "text-charcoal hover:text-navy"
                }`}
              >
                {freq}
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        onFocusCapture={() =>
          trackBookingFormStart({
            formName: "doctor_booking_form",
            serviceCategory: "doctor_transportation",
            vehicleSlug: form.preferredVehicleSlug,
          })
        }
        noValidate
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="doc-name"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="doc-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Dr. / Coordinator Full Name"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={`w-full rounded-xl border bg-off-white px-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                errors.fullName ? "border-red-500" : "border-navy/15"
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="doc-mobile"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Mobile Number *
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={16}
                placeholder="10-digit Indian mobile number"
                value={form.mobileNumber}
                onChange={(e) => updateField("mobileNumber", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.mobileNumber ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.mobileNumber && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.mobileNumber}
              </p>
            )}
          </div>

          {/* Hospital or Clinic Name */}
          <div>
            <label
              htmlFor="doc-hospital"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Hospital or Clinic Name *
            </label>
            <div className="relative">
              <Building2
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-hospital"
                type="text"
                maxLength={160}
                placeholder="Hospital, clinic, medical college, or venue"
                value={form.hospitalName}
                onChange={(e) => updateField("hospitalName", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.hospitalName ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.hospitalName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.hospitalName}
              </p>
            )}
          </div>

          {/* Pickup Location */}
          <div>
            <label
              htmlFor="doc-pickup"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Pickup Location *
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-pickup"
                type="text"
                maxLength={180}
                placeholder="Home, clinic, or locality in Hyderabad"
                value={form.pickupLocation}
                onChange={(e) => updateField("pickupLocation", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.pickupLocation ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.pickupLocation && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.pickupLocation}
              </p>
            )}
          </div>

          {/* Drop Location */}
          <div>
            <label
              htmlFor="doc-drop"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Drop Location *
            </label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-drop"
                type="text"
                maxLength={180}
                placeholder="Destination hospital, convention centre, or home"
                value={form.dropLocation}
                onChange={(e) => updateField("dropLocation", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.dropLocation ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.dropLocation && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.dropLocation}
              </p>
            )}
          </div>

          {/* Transportation Type */}
          <div>
            <label
              htmlFor="doc-type"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Transportation Type *
            </label>
            <select
              id="doc-type"
              value={form.transportationType}
              onChange={(e) =>
                updateField("transportationType", e.target.value)
              }
              className={`w-full rounded-xl border bg-off-white px-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                errors.transportationType ? "border-red-500" : "border-navy/15"
              }`}
            >
              {DOCTOR_TRANSPORT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.transportationType && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.transportationType}
              </p>
            )}
          </div>

          {/* Preferred Vehicle */}
          <div>
            <label
              htmlFor="doc-vehicle"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Preferred Vehicle *
            </label>
            <div className="relative">
              <Car
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <select
                id="doc-vehicle"
                value={form.preferredVehicleSlug}
                onChange={(e) =>
                  updateField("preferredVehicleSlug", e.target.value)
                }
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.preferredVehicleSlug
                    ? "border-red-500"
                    : "border-navy/15"
                }`}
              >
                {VEHICLES.map((v) => (
                  <option key={v.slug} value={v.slug}>
                    {v.name} ({v.categoryLabel})
                  </option>
                ))}
              </select>
            </div>
            {errors.preferredVehicleSlug && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.preferredVehicleSlug}
              </p>
            )}
          </div>

          {/* Travel Date */}
          <div>
            <label
              htmlFor="doc-date"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Travel Date *
            </label>
            <div className="relative">
              <Calendar
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-date"
                type="date"
                min={minDate}
                value={form.travelDate}
                onChange={(e) => updateField("travelDate", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.travelDate ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.travelDate && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.travelDate}
              </p>
            )}
          </div>

          {/* Pickup Time */}
          <div>
            <label
              htmlFor="doc-pickup-time"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Pickup Time *
            </label>
            <div className="relative">
              <Clock
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-pickup-time"
                type="time"
                value={form.pickupTime}
                onChange={(e) => updateField("pickupTime", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.pickupTime ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.pickupTime && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.pickupTime}
              </p>
            )}
          </div>

          {/* Return Time (Optional) */}
          <div>
            <label
              htmlFor="doc-return-time"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Return Time (Optional)
            </label>
            <div className="relative">
              <Clock
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-return-time"
                type="time"
                value={form.returnTime}
                onChange={(e) => updateField("returnTime", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.returnTime ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.returnTime && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.returnTime}
              </p>
            )}
          </div>

          {/* Number of Passengers */}
          <div>
            <label
              htmlFor="doc-passengers"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Number of Passengers *
            </label>
            <div className="relative">
              <Users
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="doc-passengers"
                type="number"
                min={1}
                max={selectedVehicle?.maxPassengers ?? 60}
                value={form.passengers}
                onChange={(e) => updateField("passengers", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.passengers ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.passengers && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.passengers}
              </p>
            )}
          </div>

          {/* Transportation Frequency */}
          <div>
            <label
              htmlFor="doc-frequency"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Transportation Frequency *
            </label>
            <div className="relative">
              <Repeat
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <select
                id="doc-frequency"
                value={form.frequency}
                onChange={(e) => updateField("frequency", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.frequency ? "border-red-500" : "border-navy/15"
                }`}
              >
                {DOCTOR_TRANSPORT_FREQUENCIES.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>
            {errors.frequency && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.frequency}
              </p>
            )}
          </div>

          {/* Additional Requirements */}
          <div className="md:col-span-2 lg:col-span-3">
            <label
              htmlFor="doc-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Additional Requirements (Optional)
            </label>
            <textarea
              id="doc-notes"
              rows={2}
              maxLength={500}
              placeholder="Specify shift pattern, multiple hospital stops, or staff bus seating notes (please do not share patient records or confidential medical information)"
              value={form.additionalRequirements}
              onChange={(e) =>
                updateField("additionalRequirements", e.target.value)
              }
              className={`w-full rounded-xl border bg-off-white px-4 py-2.5 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                errors.additionalRequirements
                  ? "border-red-500"
                  : "border-navy/15"
              }`}
            />
            {errors.additionalRequirements && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.additionalRequirements}
              </p>
            )}
          </div>
        </div>

        {/* Submit Row */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-navy/10">
          <p className="text-xs text-muted max-w-xl">
            Regular passenger transportation enquiry only (not an ambulance or
            emergency service). Submitting prepares a structured WhatsApp message
            to {BUSINESS_CONFIG.whatsappDisplay}.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-pure-white shadow-md hover:bg-brand-blue transition-colors disabled:opacity-60 shrink-0"
          >
            <Send className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Request Transportation Quote</span>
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
            className="mt-8 rounded-2xl border border-gold/40 bg-navy p-5 sm:p-6 text-pure-white"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  Enquiry Prepared — Not a Confirmed Booking
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold">
                  Send Your Transportation Request on WhatsApp
                </h3>
                <p className="mt-1 text-sm text-pure-white/75">
                  Our team at {BUSINESS_CONFIG.whatsappDisplay} will confirm
                  vehicle availability and share a customized quotation.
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
                  <span>Open WhatsApp ({BUSINESS_CONFIG.whatsappDisplay})</span>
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

