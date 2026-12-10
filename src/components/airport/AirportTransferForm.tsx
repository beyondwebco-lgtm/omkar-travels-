"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Briefcase,
  Calendar,
  Car,
  Check,
  Clock,
  Copy,
  Luggage,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Repeat,
  Send,
  Users,
} from "lucide-react";
import { BUSINESS_CONFIG } from "@/config/business";
import {
  AIRPORT_COVERAGE_LOCATIONS,
  AIRPORT_TRANSFER_TYPES,
  RGIA_AIRPORT_LOCATION,
  type AirportTransferType,
} from "@/config/airport";
import { VEHICLES } from "@/config/fleet";
import {
  buildAirportTransferMessage,
  buildAirportTransferWhatsAppUrl,
  getTodayLocalDateString,
  validateAirportTransferForm,
  type AirportTransferFormInput,
  type ValidationErrors,
} from "@/lib/validation";

interface AirportTransferFormProps {
  initialTransferType?: AirportTransferType;
  initialPickupLocation?: string;
  initialVehicleSlug?: string;
}

const emptySubscribe = () => () => {};

export function AirportTransferForm({
  initialTransferType = "Airport Pickup",
  initialPickupLocation = "",
  initialVehicleSlug = "toyota-innova-crysta-6-plus-1",
}: AirportTransferFormProps) {
  const minDate = useSyncExternalStore(
    emptySubscribe,
    () => getTodayLocalDateString(),
    () => ""
  );

  const defaultPickup =
    initialTransferType === "Airport Pickup"
      ? RGIA_AIRPORT_LOCATION
      : initialPickupLocation || "Kompally, Hyderabad";

  const defaultDrop =
    initialTransferType === "Airport Drop"
      ? RGIA_AIRPORT_LOCATION
      : initialTransferType === "Airport Pickup" && initialPickupLocation
        ? initialPickupLocation
        : "";

  const [form, setForm] = useState<AirportTransferFormInput>({
    customerName: "",
    mobileNumber: "",
    transferType: initialTransferType,
    pickupLocation: defaultPickup,
    dropLocation: defaultDrop,
    travelDate: "",
    pickupTime: "08:00",
    flightNumber: "",
    flightTiming: "",
    passengers: "3",
    luggageCount: "2",
    preferredVehicleSlug: initialVehicleSlug,
    returnDate: "",
    returnTime: "",
    additionalRequirements: "",
  });

  const [errors, setErrors] = useState<
    ValidationErrors<keyof AirportTransferFormInput>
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
    field: keyof AirportTransferFormInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setWhatsappUrl(null);
  };

  const handleTransferTypeChange = (nextType: AirportTransferType) => {
    setForm((prev) => {
      let nextPickup = prev.pickupLocation;
      let nextDrop = prev.dropLocation;

      if (nextType === "Airport Pickup") {
        // Carry user's non-airport location over to Drop if Drop was empty/airport
        if (
          prev.pickupLocation &&
          prev.pickupLocation !== RGIA_AIRPORT_LOCATION &&
          (!prev.dropLocation || prev.dropLocation === RGIA_AIRPORT_LOCATION)
        ) {
          nextDrop = prev.pickupLocation;
        } else if (prev.dropLocation === RGIA_AIRPORT_LOCATION) {
          nextDrop = "";
        }
        nextPickup = RGIA_AIRPORT_LOCATION;
      } else if (nextType === "Airport Drop") {
        // Carry user's non-airport location over to Pickup if Pickup was empty/airport
        if (
          prev.dropLocation &&
          prev.dropLocation !== RGIA_AIRPORT_LOCATION &&
          (!prev.pickupLocation ||
            prev.pickupLocation === RGIA_AIRPORT_LOCATION)
        ) {
          nextPickup = prev.dropLocation;
        } else if (prev.pickupLocation === RGIA_AIRPORT_LOCATION) {
          nextPickup = "Kompally, Hyderabad";
        }
        nextDrop = RGIA_AIRPORT_LOCATION;
      } else if (nextType === "Round Trip") {
        if (!prev.pickupLocation) {
          nextPickup = "Kompally, Hyderabad";
        }
        if (!prev.dropLocation) {
          nextDrop = RGIA_AIRPORT_LOCATION;
        }
      }

      return {
        ...prev,
        transferType: nextType,
        pickupLocation: nextPickup,
        dropLocation: nextDrop,
      };
    });
    setErrors({});
    setWhatsappUrl(null);
  };

  const handleCoverageSelect = (locationName: string) => {
    const formatted = `${locationName}, Hyderabad`;
    setForm((prev) => {
      if (prev.transferType === "Airport Pickup") {
        return {
          ...prev,
          pickupLocation: RGIA_AIRPORT_LOCATION,
          dropLocation: formatted,
        };
      }
      return {
        ...prev,
        pickupLocation: formatted,
        dropLocation: RGIA_AIRPORT_LOCATION,
      };
    });
    setErrors((prev) => ({
      ...prev,
      pickupLocation: undefined,
      dropLocation: undefined,
    }));
    setWhatsappUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = Date.now();
    if (isSubmitting || now - lastSubmittedAt.current < 1200) return;

    setIsSubmitting(true);
    lastSubmittedAt.current = now;

    const result = validateAirportTransferForm(form);
    if (!result.valid || !result.sanitized) {
      setErrors(result.errors);
      setWhatsappUrl(null);
      setIsSubmitting(false);
      return;
    }

    const message = buildAirportTransferMessage(result.sanitized);
    const url = buildAirportTransferWhatsAppUrl(result.sanitized);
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
      id="airport-booking"
      className="rounded-3xl bg-pure-white border border-navy/10 shadow-[0_24px_70px_-20px_rgba(7,20,38,0.18)] p-5 sm:p-8 lg:p-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-navy/10 pb-6 mb-7">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-blue">
            <Plane className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>Rajiv Gandhi International Airport (RGIA) Enquiry</span>
          </span>
          <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-bold text-navy">
            Request Your Airport Transfer Quote
          </h2>
          <p className="mt-1 text-sm text-muted max-w-2xl">
            Select your transfer type below to auto-fill RGIA Shamshabad, add
            flight and luggage details, and send directly to WhatsApp (
            {BUSINESS_CONFIG.whatsappDisplay}).
          </p>
        </div>

        {/* Transfer Type Selector Pills */}
        <div
          role="radiogroup"
          aria-label="Airport transfer type"
          className="inline-flex flex-wrap rounded-2xl bg-off-white p-1.5 border border-navy/10 gap-1"
        >
          {AIRPORT_TRANSFER_TYPES.map((type) => {
            const active = form.transferType === type;
            const Icon =
              type === "Airport Pickup"
                ? PlaneLanding
                : type === "Airport Drop"
                  ? PlaneTakeoff
                  : Repeat;

            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleTransferTypeChange(type)}
                className={`relative inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-navy text-pure-white shadow-sm"
                    : "text-charcoal hover:text-navy"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${active ? "text-gold" : "text-brand-blue"}`}
                  aria-hidden="true"
                />
                <span>{type}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Hyderabad Locality Pre-fill Bar */}
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-2.5">
          Quick Select Hyderabad Area (populates your{" "}
          {form.transferType === "Airport Pickup" ? "drop" : "pickup"} address):
        </p>
        <div className="flex flex-wrap gap-1.5">
          {AIRPORT_COVERAGE_LOCATIONS.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => handleCoverageSelect(loc)}
              className="rounded-full border border-navy/12 bg-off-white px-3 py-1 text-xs font-medium text-navy hover:border-gold hover:bg-gold/15 transition-colors"
            >
              {loc}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Customer Name */}
          <div>
            <label
              htmlFor="airport-name"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Customer Name *
            </label>
            <input
              id="airport-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Enter your full name"
              value={form.customerName}
              onChange={(e) => updateField("customerName", e.target.value)}
              className={`w-full rounded-xl border bg-off-white px-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                errors.customerName ? "border-red-500" : "border-navy/15"
              }`}
            />
            {errors.customerName && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.customerName}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label
              htmlFor="airport-mobile"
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
                id="airport-mobile"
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

          {/* Preferred Vehicle */}
          <div>
            <label
              htmlFor="airport-vehicle"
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
                id="airport-vehicle"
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

          {/* Pickup Location */}
          <div>
            <label
              htmlFor="airport-pickup"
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
                id="airport-pickup"
                type="text"
                maxLength={180}
                placeholder="Enter pickup address or area"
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
              htmlFor="airport-drop"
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
                id="airport-drop"
                type="text"
                maxLength={180}
                placeholder="Enter drop address or area in Hyderabad"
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

          {/* Travel Date */}
          <div>
            <label
              htmlFor="airport-date"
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
                id="airport-date"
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
              htmlFor="airport-time"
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
                id="airport-time"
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

          {/* Flight Number (Optional) */}
          <div>
            <label
              htmlFor="airport-flight-number"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Flight Number (Optional)
            </label>
            <div className="relative">
              <Plane
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="airport-flight-number"
                type="text"
                maxLength={30}
                placeholder="e.g., 6E 512 / AI 542"
                value={form.flightNumber}
                onChange={(e) => updateField("flightNumber", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.flightNumber ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.flightNumber && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.flightNumber}
              </p>
            )}
          </div>

          {/* Flight Arrival or Departure Time */}
          <div>
            <label
              htmlFor="airport-flight-timing"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              {form.transferType === "Airport Drop"
                ? "Flight Departure Time"
                : "Flight Arrival / Departure Time"}
            </label>
            <div className="relative">
              <Clock
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="airport-flight-timing"
                type="time"
                value={form.flightTiming}
                onChange={(e) => updateField("flightTiming", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.flightTiming ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.flightTiming && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.flightTiming}
              </p>
            )}
          </div>

          {/* Number of Passengers */}
          <div>
            <label
              htmlFor="airport-passengers"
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
                id="airport-passengers"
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

          {/* Number of Luggage Bags */}
          <div>
            <label
              htmlFor="airport-luggage"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Number of Luggage Bags *
            </label>
            <div className="relative">
              <Luggage
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <input
                id="airport-luggage"
                type="number"
                min={0}
                max={100}
                value={form.luggageCount}
                onChange={(e) => updateField("luggageCount", e.target.value)}
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.luggageCount ? "border-red-500" : "border-navy/15"
                }`}
              />
            </div>
            {errors.luggageCount && (
              <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.luggageCount}
              </p>
            )}
          </div>

          {/* Return Date & Time when Round Trip */}
          <AnimatePresence>
            {form.transferType === "Round Trip" && (
              <>
                <motion.div
                  key="return-date-field"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <label
                    htmlFor="airport-return-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                  >
                    Return Date *
                  </label>
                  <div className="relative">
                    <Calendar
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="airport-return-date"
                      type="date"
                      min={form.travelDate || minDate}
                      value={form.returnDate}
                      onChange={(e) => updateField("returnDate", e.target.value)}
                      className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-3 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                        errors.returnDate ? "border-red-500" : "border-navy/15"
                      }`}
                    />
                  </div>
                  {errors.returnDate && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.returnDate}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  key="return-time-field"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <label
                    htmlFor="airport-return-time"
                    className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
                  >
                    Return Pickup Time *
                  </label>
                  <div className="relative">
                    <Clock
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="airport-return-time"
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
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Additional Requirements */}
          <div className="md:col-span-2 lg:col-span-3">
            <label
              htmlFor="airport-notes"
              className="block text-xs font-semibold uppercase tracking-wider text-navy/80 mb-1.5"
            >
              Additional Requirements (Optional)
            </label>
            <div className="relative">
              <Briefcase
                className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-muted"
                aria-hidden="true"
              />
              <textarea
                id="airport-notes"
                rows={2}
                maxLength={500}
                placeholder="Mention terminal gate notes, child seat requests, multiple pickup stops, or special requirements"
                value={form.additionalRequirements}
                onChange={(e) =>
                  updateField("additionalRequirements", e.target.value)
                }
                className={`w-full rounded-xl border bg-off-white pl-10 pr-4 py-2.5 text-sm text-charcoal focus:bg-pure-white focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                  errors.additionalRequirements
                    ? "border-red-500"
                    : "border-navy/15"
                }`}
              />
            </div>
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
            Submitting prepares a structured WhatsApp airport transfer enquiry
            addressed to {BUSINESS_CONFIG.whatsappDisplay}. Availability and
            pricing are confirmed directly by the Omkar Travels team.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-md hover:bg-gold-soft transition-colors disabled:opacity-60 shrink-0"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Get Airport Transfer Quote</span>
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
                  Airport Enquiry Prepared — Not a Confirmed Booking
                </p>
                <h3 className="mt-1 font-heading text-lg font-bold">
                  Send Your Airport Transfer Request on WhatsApp
                </h3>
                <p className="mt-1 text-sm text-pure-white/75">
                  Our team at {BUSINESS_CONFIG.whatsappDisplay} will confirm
                  vehicle availability and quotation for your transfer.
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
                  <span>WhatsApp ({BUSINESS_CONFIG.whatsappDisplay})</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.secondaryWhatsappNumber}?text=${encodeURIComponent(
                    previewText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-pure-white hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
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
