"use client";

import { useSearchParams } from "next/navigation";
import {
  VEHICLE_CATEGORY_FILTERS,
  type VehicleCategorySlug,
} from "@/config/fleet";
import { FleetSection } from "./FleetSection";

export function FleetPageClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const validCategory = VEHICLE_CATEGORY_FILTERS.find(
    (c) => c.id === categoryParam
  )?.id;

  return (
    <FleetSection
      key={validCategory ?? "all"}
      initialCategory={(validCategory as "all" | VehicleCategorySlug) ?? "all"}
      showHeading={false}
    />
  );
}
