"use client";

import { ANALYTICS_CONFIG } from "@/config/analytics";

export type ConsentGrant = "granted" | "denied";

export interface ConsentState {
  analytics_storage: ConsentGrant;
  ad_storage: ConsentGrant;
  ad_user_data: ConsentGrant;
  ad_personalization: ConsentGrant;
  updatedAt: string;
}

export interface AttributionData {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_id?: string;
  landing_path?: string;
  captured_at?: string;
}

export const CONSENT_STORAGE_KEY = "omkar_consent_v1";
export const ATTRIBUTION_STORAGE_KEY = "omkar_attribution_v1";
const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

const startedForms = new Set<string>();
const viewedVehicles = new Set<string>();
const confirmedBookings = new Set<string>();
const lastClickTimestamps = new Map<string, number>();
let lastLeadSubmittedAt = 0;
let lastLeadSignature = "";
let memoryAttribution: AttributionData = {};

function createEventId(prefix: string): string {
  const rand =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function getSavedConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (
      (parsed.analytics_storage === "granted" ||
        parsed.analytics_storage === "denied") &&
      (parsed.ad_storage === "granted" || parsed.ad_storage === "denied")
    ) {
      return {
        analytics_storage: parsed.analytics_storage,
        ad_storage: parsed.ad_storage,
        ad_user_data:
          parsed.ad_user_data === "granted" ? "granted" : "denied",
        ad_personalization:
          parsed.ad_personalization === "granted" ? "granted" : "denied",
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function updateGoogleConsent(next: {
  analytics: boolean;
  advertising: boolean;
}): ConsentState {
  const state: ConsentState = {
    analytics_storage: next.analytics ? "granted" : "denied",
    ad_storage: next.advertising ? "granted" : "denied",
    ad_user_data: next.advertising ? "granted" : "denied",
    ad_personalization: next.advertising ? "granted" : "denied",
    updatedAt: new Date().toISOString(),
  };

  if (typeof window === "undefined") return state;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: state.analytics_storage,
      ad_storage: state.ad_storage,
      ad_user_data: state.ad_user_data,
      ad_personalization: state.ad_personalization,
    });
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "consent_update",
    analytics_storage: state.analytics_storage,
    ad_storage: state.ad_storage,
    ad_user_data: state.ad_user_data,
    ad_personalization: state.ad_personalization,
  });

  if (!next.analytics && !next.advertising) {
    clearPersistedAttribution();
  } else {
    persistAttributionIfConsented(memoryAttribution, state);
  }

  if (next.advertising) {
    initGoogleAdsCallForwarding();
  }

  return state;
}

export function clearPersistedAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function persistAttributionIfConsented(
  data: AttributionData,
  consent: ConsentState | null
): void {
  if (typeof window === "undefined" || !consent) return;
  const allowAds = consent.ad_storage === "granted";
  const allowAnalytics = consent.analytics_storage === "granted";

  if (!allowAds && !allowAnalytics) {
    clearPersistedAttribution();
    return;
  }

  const filtered: AttributionData = {};
  if (allowAds) {
    if (data.gclid) filtered.gclid = data.gclid;
    if (data.gbraid) filtered.gbraid = data.gbraid;
    if (data.wbraid) filtered.wbraid = data.wbraid;
  }
  if (allowAnalytics) {
    if (data.utm_source) filtered.utm_source = data.utm_source;
    if (data.utm_medium) filtered.utm_medium = data.utm_medium;
    if (data.utm_campaign) filtered.utm_campaign = data.utm_campaign;
    if (data.utm_term) filtered.utm_term = data.utm_term;
    if (data.utm_content) filtered.utm_content = data.utm_content;
    if (data.utm_id) filtered.utm_id = data.utm_id;
  }

  if (Object.keys(filtered).length === 0) return;

  try {
    const existingRaw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing: AttributionData = existingRaw ? JSON.parse(existingRaw) : {};
    const merged: AttributionData = {
      ...existing,
      ...filtered,
      landing_path: existing.landing_path ?? data.landing_path,
      captured_at: new Date().toISOString(),
    };
    window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors
  }
}

export function captureAttributionFromUrl(): AttributionData {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const incoming: AttributionData = {};

  const keys = [
    "gclid",
    "gbraid",
    "wbraid",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "utm_id",
  ] as const;

  for (const key of keys) {
    const val = params.get(key)?.trim();
    if (val) {
      incoming[key] = val.slice(0, 200);
    }
  }

  if (Object.keys(incoming).length > 0) {
    incoming.landing_path = window.location.pathname;
    incoming.captured_at = new Date().toISOString();
    memoryAttribution = { ...memoryAttribution, ...incoming };
    persistAttributionIfConsented(memoryAttribution, getSavedConsent());
  }

  return getAttributionContext();
}

export function getAttributionContext(): AttributionData {
  if (typeof window === "undefined") return {};
  const consent = getSavedConsent();
  let stored: AttributionData = {};

  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AttributionData;
      const age = parsed.captured_at
        ? Date.now() - new Date(parsed.captured_at).getTime()
        : 0;
      if (age <= ATTRIBUTION_TTL_MS) {
        stored = parsed;
      } else {
        clearPersistedAttribution();
      }
    }
  } catch {
    // Ignore
  }

  const combined = { ...stored, ...memoryAttribution };
  const result: AttributionData = {};

  if (consent?.analytics_storage === "granted") {
    if (combined.utm_source) result.utm_source = combined.utm_source;
    if (combined.utm_medium) result.utm_medium = combined.utm_medium;
    if (combined.utm_campaign) result.utm_campaign = combined.utm_campaign;
    if (combined.utm_term) result.utm_term = combined.utm_term;
    if (combined.utm_content) result.utm_content = combined.utm_content;
  }

  if (consent?.ad_storage === "granted") {
    if (combined.gclid) result.gclid = combined.gclid;
    if (combined.gbraid) result.gbraid = combined.gbraid;
    if (combined.wbraid) result.wbraid = combined.wbraid;
  }

  return result;
}

export function initGoogleAdsCallForwarding(): void {
  if (typeof window === "undefined") return;
  const { googleAdsId, adsLabels, businessPhoneDisplay } = ANALYTICS_CONFIG;
  if (!googleAdsId || !adsLabels.callForwarding) return;

  const consent = getSavedConsent();
  if (consent?.ad_storage !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("config", `${googleAdsId}/${adsLabels.callForwarding}`, {
      phone_conversion_number: businessPhoneDisplay,
    });
  }
}

function dispatchAnalyticsEvent(
  eventName: string,
  params: Record<string, unknown>,
  adsConversionLabel?: string | null
): void {
  if (typeof window === "undefined") return;

  const attribution = getAttributionContext();
  const payload: Record<string, unknown> = {
    ...attribution,
    ...params,
    page_path: window.location.pathname,
  };

  // Avoid duplicate firing:
  // - When GTM is configured, push to dataLayer (GTM triggers GA4 & Ads tags).
  // - When GTM is not configured, send directly via gtag.js.
  if (ANALYTICS_CONFIG.gtmId) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);

    if (ANALYTICS_CONFIG.googleAdsId && adsConversionLabel) {
      window.gtag("event", "conversion", {
        send_to: `${ANALYTICS_CONFIG.googleAdsId}/${adsConversionLabel}`,
        event_id: payload.event_id,
      });
    }
  }
}

function shouldThrottleClick(key: string, windowMs = 600): boolean {
  const now = Date.now();
  const prev = lastClickTimestamps.get(key) ?? 0;
  if (now - prev < windowMs) return true;
  lastClickTimestamps.set(key, now);
  return false;
}

export function trackPhoneClick(options: {
  location: string;
  phoneNumber?: string;
  vehicleName?: string;
  vehicleSlug?: string;
}): void {
  if (shouldThrottleClick(`phone:${options.location}`)) return;
  dispatchAnalyticsEvent(
    "phone_click",
    {
      event_id: createEventId("phone"),
      cta_location: options.location,
      contact_method: "phone",
      vehicle_name: options.vehicleName,
      vehicle_slug: options.vehicleSlug,
    },
    ANALYTICS_CONFIG.adsLabels.phoneClick
  );
}

export function trackWhatsAppClick(options: {
  location: string;
  vehicleName?: string;
  vehicleSlug?: string;
  category?: string;
}): void {
  if (shouldThrottleClick(`wa:${options.location}:${options.vehicleSlug ?? ""}`))
    return;
  dispatchAnalyticsEvent(
    "whatsapp_click",
    {
      event_id: createEventId("wa"),
      cta_location: options.location,
      contact_method: "whatsapp",
      vehicle_name: options.vehicleName,
      vehicle_slug: options.vehicleSlug,
      vehicle_category: options.category,
    },
    ANALYTICS_CONFIG.adsLabels.whatsappClick
  );
}

export function trackBookingFormStart(options: {
  formName: string;
  serviceCategory?: string;
  vehicleSlug?: string;
}): void {
  const key = `${options.formName}:${options.vehicleSlug ?? ""}`;
  if (startedForms.has(key)) return;
  startedForms.add(key);

  dispatchAnalyticsEvent("booking_form_start", {
    event_id: createEventId("form_start"),
    form_name: options.formName,
    service_category: options.serviceCategory,
    vehicle_slug: options.vehicleSlug,
  });
}

export function trackGenerateLead(options: {
  formName: string;
  serviceCategory: string;
  vehicleName?: string;
  vehicleSlug?: string;
  tripType?: string;
  transferType?: string;
}): void {
  const now = Date.now();
  const signature = `${options.formName}|${options.serviceCategory}|${options.vehicleSlug ?? ""}`;
  if (now - lastLeadSubmittedAt < 2500 && signature === lastLeadSignature) {
    return;
  }
  lastLeadSubmittedAt = now;
  lastLeadSignature = signature;

  dispatchAnalyticsEvent(
    "generate_lead",
    {
      event_id: createEventId("lead"),
      form_name: options.formName,
      service_category: options.serviceCategory,
      vehicle_name: options.vehicleName,
      vehicle_slug: options.vehicleSlug,
      trip_type: options.tripType,
      transfer_type: options.transferType,
      lead_channel: "validated_enquiry_form",
    },
    ANALYTICS_CONFIG.adsLabels.generateLead
  );
}

export function trackVehicleView(options: {
  vehicleSlug: string;
  vehicleName: string;
  vehicleCategory: string;
  isLuxury?: boolean;
  source: "vehicle_page" | "quick_view_modal";
}): void {
  const key = `${options.source}:${options.vehicleSlug}`;
  if (viewedVehicles.has(key)) return;
  viewedVehicles.add(key);

  dispatchAnalyticsEvent("vehicle_view", {
    event_id: createEventId("vview"),
    vehicle_slug: options.vehicleSlug,
    vehicle_name: options.vehicleName,
    vehicle_category: options.vehicleCategory,
    is_luxury: Boolean(options.isLuxury),
    view_source: options.source,
  });
}

/**
 * Only invoke when a booking is genuinely confirmed (e.g. verified backend/payment confirmation).
 * Do NOT invoke on WhatsApp redirects or unconfirmed enquiry form submissions.
 */
export function trackBookingConfirmed(options: {
  bookingId: string;
  serviceCategory: string;
  vehicleName?: string;
  vehicleSlug?: string;
  value?: number;
  currency?: string;
}): void {
  if (!options.bookingId || confirmedBookings.has(options.bookingId)) return;
  confirmedBookings.add(options.bookingId);

  dispatchAnalyticsEvent(
    "booking_confirmed",
    {
      event_id: createEventId("confirm"),
      transaction_id: options.bookingId,
      service_category: options.serviceCategory,
      vehicle_name: options.vehicleName,
      vehicle_slug: options.vehicleSlug,
      value: options.value,
      currency: options.currency ?? "INR",
    },
    ANALYTICS_CONFIG.adsLabels.bookingConfirmed
  );
}
