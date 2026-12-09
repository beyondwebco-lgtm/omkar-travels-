"use client";

import { useSearchParams } from "next/navigation";
import { VEHICLES } from "@/config/fleet";
import { QuickBookingForm } from "./QuickBookingForm";

export function BookNowClient() {
  const searchParams = useSearchParams();
  const vehicleParam = searchParams.get("vehicle") ?? "";
  const destinationParam = searchParams.get("destination") ?? "";

  const matchedVehicle = VEHICLES.find((v) => v.slug === vehicleParam)?.slug;

  return (
    <QuickBookingForm
      key={`${matchedVehicle ?? "default"}-${destinationParam}`}
      initialVehicleSlug={matchedVehicle}
      initialDropLocation={destinationParam}
    />
  );
}
