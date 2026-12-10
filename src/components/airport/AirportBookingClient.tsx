"use client";

import { useSearchParams } from "next/navigation";
import { AirportTransferForm } from "./AirportTransferForm";
import type { AirportTransferType } from "@/config/airport";
import { VEHICLES } from "@/config/fleet";

export function AirportBookingClient() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const areaParam = searchParams.get("area") ?? "";
  const vehicleParam = searchParams.get("vehicle") ?? "";

  const initialTransferType: AirportTransferType =
    typeParam === "drop"
      ? "Airport Drop"
      : typeParam === "round-trip"
        ? "Round Trip"
        : "Airport Pickup";

  const matchedVehicle = VEHICLES.find((v) => v.slug === vehicleParam);
  const initialVehicleSlug = matchedVehicle
    ? matchedVehicle.slug
    : "toyota-innova-crysta-6-plus-1";

  const formKey = `${initialTransferType}-${areaParam}-${initialVehicleSlug}`;

  return (
    <AirportTransferForm
      key={formKey}
      initialTransferType={initialTransferType}
      initialPickupLocation={areaParam ? `${areaParam}, Hyderabad` : ""}
      initialVehicleSlug={initialVehicleSlug}
    />
  );
}
