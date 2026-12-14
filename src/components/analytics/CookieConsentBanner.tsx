"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  getSavedConsent,
  updateGoogleConsent,
  type ConsentState,
} from "@/lib/analytics";

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(true);

  useEffect(() => {
    const saved = getSavedConsent();
    if (!saved) {
      const timer = window.setTimeout(() => setVisible(true), 450);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const saved: ConsentState | null = getSavedConsent();
      if (saved) {
        setAnalyticsEnabled(saved.analytics_storage === "granted");
        setAdvertisingEnabled(saved.ad_storage === "granted");
      }
      setShowCustomize(true);
      setVisible(true);
    };
    window.addEventListener("omkar:open-consent", handleOpen);
    return () => window.removeEventListener("omkar:open-consent", handleOpen);
  }, []);

  if (!visible) return null;

  const handleAcceptAll = () => {
    setAnalyticsEnabled(true);
    setAdvertisingEnabled(true);
    updateGoogleConsent({ analytics: true, advertising: true });
    setVisible(false);
    setShowCustomize(false);
  };

  const handleRejectAll = () => {
    setAnalyticsEnabled(false);
    setAdvertisingEnabled(false);
    updateGoogleConsent({ analytics: false, advertising: false });
    setVisible(false);
    setShowCustomize(false);
  };

  const handleSaveCustom = () => {
    updateGoogleConsent({
      analytics: analyticsEnabled,
      advertising: advertisingEnabled,
    });
    setVisible(false);
    setShowCustomize(false);
  };

  return (
    <aside
      role="region"
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-20 left-3 right-3 md:bottom-6 md:left-6 md:right-auto md:max-w-md z-50 rounded-2xl border border-navy/15 bg-pure-white/95 backdrop-blur-lg p-4 sm:p-5 shadow-[0_20px_50px_-15px_rgba(7,20,38,0.35)] text-charcoal"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-navy">
          <ShieldCheck className="h-5 w-5 text-brand-blue shrink-0" aria-hidden="true" />
          <h2 className="font-heading text-sm font-bold">
            Privacy &amp; Cookie Preferences
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss cookie banner"
          className="rounded-lg p-1 text-muted hover:text-navy transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-muted">
        We use cookies to measure website performance and Google Ads campaign
        effectiveness without collecting personal booking details in analytics.{" "}
        <Link
          href="/privacy-policy"
          className="font-semibold text-brand-blue underline underline-offset-2 hover:text-navy"
        >
          Privacy Policy
        </Link>
      </p>

      {showCustomize && (
        <div className="mt-3 space-y-2.5 rounded-xl border border-navy/10 bg-off-white p-3 text-xs">
          <label className="flex items-start justify-between gap-3 cursor-pointer">
            <span>
              <strong className="block text-navy">Analytics (GA4)</strong>
              <span className="text-muted">
                Helps us understand page views and fleet interest.
              </span>
            </span>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="mt-1 h-4 w-4 accent-navy"
            />
          </label>
          <label className="flex items-start justify-between gap-3 cursor-pointer">
            <span>
              <strong className="block text-navy">
                Advertising &amp; Call Attribution
              </strong>
              <span className="text-muted">
                Measures Google Ads call &amp; enquiry conversions.
              </span>
            </span>
            <input
              type="checkbox"
              checked={advertisingEnabled}
              onChange={(e) => setAdvertisingEnabled(e.target.checked)}
              className="mt-1 h-4 w-4 accent-navy"
            />
          </label>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="flex-1 rounded-xl bg-navy px-3.5 py-2 text-xs font-semibold text-pure-white hover:bg-brand-blue transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={handleRejectAll}
          className="rounded-xl border border-navy/15 bg-off-white px-3 py-2 text-xs font-semibold text-navy hover:bg-navy/5 transition-colors"
        >
          Reject Non-Essential
        </button>
        {showCustomize ? (
          <button
            type="button"
            onClick={handleSaveCustom}
            className="w-full rounded-xl bg-gold px-3.5 py-2 text-xs font-semibold text-navy hover:bg-gold-soft transition-colors"
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowCustomize(true)}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-brand-blue hover:text-navy transition-colors"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Customize</span>
          </button>
        )}
      </div>
    </aside>
  );
}
