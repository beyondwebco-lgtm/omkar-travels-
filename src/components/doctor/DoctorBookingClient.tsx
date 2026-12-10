"use client";

import { useSearchParams } from "next/navigation";
import { DoctorBookingForm } from "./DoctorBookingForm";
import {
  DOCTOR_TRANSPORT_FREQUENCIES,
  DOCTOR_TRANSPORT_TYPES,
  type DoctorTransportFrequency,
  type DoctorTransportType,
} from "@/config/doctor";
import { VEHICLES } from "@/config/fleet";

export function DoctorBookingClient() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") ?? "";
  const freqParam = searchParams.get("frequency") ?? "";
  const vehicleParam = searchParams.get("vehicle") ?? "";

  const matchedType: DoctorTransportType =
    DOCTOR_TRANSPORT_TYPES.find((t) => t === typeParam) ??
    "Dedicated Doctor Transportation";

  const matchedFreq: DoctorTransportFrequency =
    DOCTOR_TRANSPORT_FREQUENCIES.find((f) => f === freqParam) ??
    "One-Time Trip";

  const matchedVehicle =
    VEHICLES.find((v) => v.slug === vehicleParam)?.slug ??
    "toyota-innova-crysta-6-plus-1";

  const formKey = `${matchedType}-${matchedFreq}-${matchedVehicle}`;

  return (
    <DoctorBookingForm
      key={formKey}
      initialType={matchedType}
      initialFrequency={matchedFreq}
      initialVehicleSlug={matchedVehicle}
    />
  );
}

