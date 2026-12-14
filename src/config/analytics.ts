function cleanEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

const rawGaId = cleanEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
const rawGtmId = cleanEnv(process.env.NEXT_PUBLIC_GTM_ID);
const rawAdsId = cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);

export const ANALYTICS_CONFIG = {
  // Verified Google Tag / Google Ads ID (Account: 625-196-2091, Campaign: 24629602226)
  googleAdsId:
    rawAdsId && /^AW-[0-9]+$/i.test(rawAdsId) ? rawAdsId : "AW-18629169260",
  // GA4 Measurement ID (Property ID: 8726604610) — set via NEXT_PUBLIC_GA_MEASUREMENT_ID
  gaMeasurementId:
    rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : null,
  gtmId: rawGtmId && /^GTM-[A-Z0-9]+$/i.test(rawGtmId) ? rawGtmId : null,
  adsLabels: {
    generateLead:
      cleanEnv(process.env.NEXT_PUBLIC_ADS_BOOKING_LABEL) ??
      cleanEnv(process.env.NEXT_PUBLIC_ADS_LEAD_CONVERSION_LABEL),
    phoneClick:
      cleanEnv(process.env.NEXT_PUBLIC_ADS_PHONE_LABEL) ??
      cleanEnv(process.env.NEXT_PUBLIC_ADS_PHONE_CONVERSION_LABEL),
    whatsappClick:
      cleanEnv(process.env.NEXT_PUBLIC_ADS_WHATSAPP_LABEL) ??
      cleanEnv(process.env.NEXT_PUBLIC_ADS_WHATSAPP_CONVERSION_LABEL),
    callForwarding: cleanEnv(process.env.NEXT_PUBLIC_ADS_CALL_EXTENSION_LABEL),
    bookingConfirmed: cleanEnv(
      process.env.NEXT_PUBLIC_ADS_BOOKING_CONFIRMED_LABEL
    ),
  },
  businessPhoneDisplay: "+919550551342",
} as const;
