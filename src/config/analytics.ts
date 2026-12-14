function cleanEnv(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

const rawGaId = cleanEnv(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
const rawGtmId = cleanEnv(process.env.NEXT_PUBLIC_GTM_ID);
const rawAdsId = cleanEnv(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);

export const ANALYTICS_CONFIG = {
  // Verified GA4 Measurement ID for Omkar Travels (Property ID: 8726604610)
  gaMeasurementId:
    rawGaId && /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : "G-5BP3XMH897",
  gtmId: rawGtmId && /^GTM-[A-Z0-9]+$/i.test(rawGtmId) ? rawGtmId : null,
  googleAdsId:
    rawAdsId && /^AW-[0-9]+$/i.test(rawAdsId) ? rawAdsId : null,
  adsLabels: {
    generateLead: cleanEnv(process.env.NEXT_PUBLIC_ADS_LEAD_CONVERSION_LABEL),
    phoneClick: cleanEnv(process.env.NEXT_PUBLIC_ADS_PHONE_CONVERSION_LABEL),
    callForwarding: cleanEnv(process.env.NEXT_PUBLIC_ADS_CALL_EXTENSION_LABEL),
    whatsappClick: cleanEnv(
      process.env.NEXT_PUBLIC_ADS_WHATSAPP_CONVERSION_LABEL
    ),
    bookingConfirmed: cleanEnv(
      process.env.NEXT_PUBLIC_ADS_BOOKING_CONFIRMED_LABEL
    ),
  },
  businessPhoneDisplay: "+91 9550551342",
} as const;
