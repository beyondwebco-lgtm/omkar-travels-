"use client";

import { useSearchParams } from "next/navigation";
import {
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
  VEHICLES,
} from "@/config/fleet";
import { QuickBookingForm } from "./QuickBookingForm";

export function BookNowClient() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get("mode");
  const vehicleParam = searchParams.get("vehicle") ?? "";
  const destinationParam = searchParams.get("destination") ?? "";

  const isLuxuryVehicle =
    LUXURY_VEHICLES.some((v) => v.slug === vehicleParam) ||
    vehicleParam === LUXURY_OTHER_VEHICLE_SLUG;

  const initialMode =
    modeParam === "luxury" || isLuxuryVehicle ? "luxury" : "standard";

  const matchedStandardVehicle = VEHICLES.find(
    (v) => v.slug === vehicleParam && !v.isLuxury
  )?.slug;

  const matchedLuxuryVehicle =
    vehicleParam === LUXURY_OTHER_VEHICLE_SLUG
      ? LUXURY_OTHER_VEHICLE_SLUG
      : LUXURY_VEHICLES.find((v) => v.slug === vehicleParam)?.slug;

  return (
    <QuickBookingForm
      key={`${initialMode}-${vehicleParam}-${destinationParam}`}
      initialMode={initialMode}
      initialVehicleSlug={matchedStandardVehicle}
      initialLuxuryVehicleSlug={matchedLuxuryVehicle}
      initialDropLocation={destinationParam}
    />
  );
}
