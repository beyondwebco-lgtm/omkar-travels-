"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  captureAttributionFromUrl,
  initGoogleAdsCallForwarding,
  trackPhoneClick,
  trackWhatsAppClick,
} from "@/lib/analytics";

function AttributionAndRouteTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    captureAttributionFromUrl();
    initGoogleAdsCallForwarding();
  }, [pathname, searchParams]);

  return null;
}

export function AnalyticsProvider() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;

      if (anchor.dataset.analyticsHandled === "true") return;

      const href = anchor.getAttribute("href") ?? "";
      const location =
        anchor.dataset.ctaLocation ??
        (anchor.closest("header")
          ? "header"
          : anchor.closest("footer")
            ? "footer"
            : "page_link");

      if (href.startsWith("tel:")) {
        trackPhoneClick({
          location,
          phoneNumber: href.replace("tel:", ""),
          vehicleName: anchor.dataset.vehicleName,
          vehicleSlug: anchor.dataset.vehicleSlug,
        });
      } else if (href.includes("wa.me/")) {
        trackWhatsAppClick({
          location,
          vehicleName: anchor.dataset.vehicleName,
          vehicleSlug: anchor.dataset.vehicleSlug,
          category: anchor.dataset.vehicleCategory,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  return (
    <Suspense fallback={null}>
      <AttributionAndRouteTracker />
    </Suspense>
  );
}
