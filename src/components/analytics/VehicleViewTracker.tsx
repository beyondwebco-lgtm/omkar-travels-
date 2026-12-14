"use client";

import { useEffect } from "react";
import { trackVehicleView } from "@/lib/analytics";

interface VehicleViewTrackerProps {
  vehicleSlug: string;
  vehicleName: string;
  vehicleCategory: string;
  isLuxury?: boolean;
}

export function VehicleViewTracker({
  vehicleSlug,
  vehicleName,
  vehicleCategory,
  isLuxury,
}: VehicleViewTrackerProps) {
  useEffect(() => {
    trackVehicleView({
      vehicleSlug,
      vehicleName,
      vehicleCategory,
      isLuxury,
      source: "vehicle_page",
    });
  }, [vehicleSlug, vehicleName, vehicleCategory, isLuxury]);

  return null;
}
