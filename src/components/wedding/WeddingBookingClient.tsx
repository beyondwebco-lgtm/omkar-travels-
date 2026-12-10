"use client";

import { useSearchParams } from "next/navigation";
import { WeddingBookingForm } from "./WeddingBookingForm";
import {
  LUXURY_OTHER_VEHICLE_SLUG,
  LUXURY_VEHICLES,
} from "@/config/fleet";
import {
  WEDDING_BOOKING_EVENT_TYPES,
  type WeddingBookingEventType,
} from "@/config/wedding";

export function WeddingBookingClient() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") ?? "";
  const vehicleParam = searchParams.get("vehicle") ?? "";
  const guestParam = searchParams.get("guest") === "Yes" ? "Yes" : "No";

  const matchedType: WeddingBookingEventType =
    WEDDING_BOOKING_EVENT_TYPES.find((t) => t === typeParam) ?? "Wedding";

  const matchedVehicle =
    vehicleParam === LUXURY_OTHER_VEHICLE_SLUG
      ? LUXURY_OTHER_VEHICLE_SLUG
      : LUXURY_VEHICLES.find((v) => v.slug === vehicleParam)?.slug ?? "bentley";

  const formKey = `${matchedType}-${matchedVehicle}-${guestParam}`;

  return (
    <WeddingBookingForm
      key={formKey}
      initialEventType={matchedType}
      initialVehicleSlug={matchedVehicle}
      initialGuestTransport={guestParam}
    />
  );
}

